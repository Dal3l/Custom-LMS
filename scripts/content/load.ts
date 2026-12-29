// Loads a course from content/<course>/ into the platform: a library course
// owned by CONTENT_OWNER_ID (a teacher account), hidden until published.
//
//   node --env-file=.env.local scripts/content/run.mjs english-a1             new lessons only
//   node --env-file=.env.local scripts/content/run.mjs english-a1 --only 1.1,1.2 --replace
//   node --env-file=.env.local scripts/content/run.mjs english-a1 --check      only check, load nothing
//   CONTENT_OWNER_ID=<teacher> … --as <new uuid>                                  a copy under another id
//   node --env-file=.env.local scripts/content/run.mjs english-a1 --titles     only (re)name modules and lessons
//   node --env-file=.env.local scripts/content/run.mjs english-a1 --only 2.1 --patch   update lessons in use, keeping the students' work (see patch.ts)
//
// Modules and lessons are numbered on the platform: "Module 2: Stories",
// "1. What were you doing?" (an entry module 0 keeps its plain title).
//
// A lesson already on the platform is left alone (the teacher may have edited
// it in the builder) unless --replace is given.
import { createClient } from "@supabase/supabase-js";
import { getDefinition } from "@/features/exercises/definitions";
import path from "node:path";
import { resolveAssets, type Upload } from "../../content/assets";
import { problems, size, type ContentLesson } from "../../content/kit";
import { alignBlocks, keepIds, remapChoice, type PatchExercise } from "./patch";

export type CourseFile = {
  id: string;
  title: string;
  language: string;
  level: string;
  description: string;
  /** Number of the first module (default 1; 0 when the course starts with an entry test). */
  firstModule?: number;
  /** A cover picture in content/<course>/assets (drawn by render-cover.mjs). */
  cover?: string;
  modules: { title: string; lessons: (ContentLesson & { slug: string })[] }[];
};

/** The module's title on the platform: "Module 3: Plans" (module 0 — an entry test — has no number). */
export function moduleTitle(n: number, title: string): string {
  return n > 0 ? `Module ${n}: ${title}` : title;
}

/** The lesson's title on the platform: "2. Bucket list" (no number in module 0). */
export function lessonTitle(moduleNumber: number, li: number, title: string): string {
  return moduleNumber > 0 ? `${li + 1}. ${title}` : title;
}

const args = process.argv.slice(2);
const name = args.find((a) => !a.startsWith("--"));
const flag = (f: string) => args.includes(f);
const onlyArg = args[args.indexOf("--only") + 1];
const only = args.includes("--only") && onlyArg ? new Set(onlyArg.split(",")) : null;
// --as <course id>: load a copy under another id (e.g. into a test account to look at it).
const asArg = args.includes("--as") ? args[args.indexOf("--as") + 1] : undefined;

async function main() {
  if (!name || !/^[a-z0-9-]+$/.test(name)) throw new Error("Which course? e.g. english-a1");
  const { course: original } = (await import(`../../content/${name}/course.ts`)) as { course: CourseFile };
  const course = asArg ? { ...original, id: asArg, title: `${original.title} (copy)` } : original;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  const owner = process.env.CONTENT_OWNER_ID ?? "00000000-0000-0000-0000-000000000000";

  // 0) Pictures: "asset:" files become storage paths (in the owner's folder).
  const uploads = new Map<string, Upload>();
  const root = path.resolve(`content/${name}`);
  for (const [mi, m] of course.modules.entries()) {
    m.lessons = m.lessons.map((l, li) => {
      const r = resolveAssets(l, { owner, root });
      // --only: just the files of the chosen lessons (the rest are already uploaded).
      const n = `${mi + (course.firstModule ?? 1)}.${li + 1}`;
      if (!only || only.has(n)) r.uploads.forEach((u) => uploads.set(u.storagePath, u));
      return r.lesson;
    });
  }

  // 1) Check everything first: nothing is loaded if one lesson is broken.
  let broken = 0;
  course.modules.forEach((m, mi) =>
    m.lessons.forEach((l, li) => {
      const n = `${mi + (course.firstModule ?? 1)}.${li + 1}`;
      const p = problems(l);
      const s = size(l);
      console.log(`${p.length ? "✗" : "✓"} ${n} ${l.title} — in class ${s.inClass}, homework ${s.homework}`);
      p.forEach((x) => console.log(`    ${x}`));
      broken += p.length;
    }),
  );
  if (broken) throw new Error(`${broken} problem(s): nothing loaded`);
  if (flag("--check")) return;

  if (!url || !secret || !process.env.CONTENT_OWNER_ID) throw new Error("Needs NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SECRET_KEY and CONTENT_OWNER_ID in .env.local");
  const db = createClient(url, secret, { auth: { persistSession: false } });
  const must = <T>(r: { data: T; error: { message: string } | null }, what: string): T => {
    if (r.error) throw new Error(`${what}: ${r.error.message}`);
    return r.data;
  };
  const one = <T>(r: { data: T; error: { message: string } | null }, what: string): NonNullable<T> => {
    const data = must(r, what);
    if (data === null || data === undefined) throw new Error(`${what}: nothing came back`);
    return data;
  };

  /**
   * --patch: the lesson's sections and exercises stay (and with them the students'
   * answers, homework, drawings); changed blocks are updated in place, new ones
   * added. Nothing is deleted: an exercise no longer in content/ stays, at the end.
   */
  async function patchLesson(lessonId: string, l: ContentLesson, n: string) {
    const sections =
      must(await db.from("sections").select("id, title, position, kind").eq("lesson_id", lessonId).order("position"), `${n} sections`) ?? [];
    let added = 0;
    let updated = 0;
    let unchanged = 0;
    for (const [si, s] of l.sections.entries()) {
      // The section: the one in the same place (same kind), else a new one.
      let sec = sections.find((x) => x.position === si && x.kind === s.kind) ?? null;
      if (!sec) {
        sec = one(await db.from("sections").insert({ lesson_id: lessonId, title: s.title, position: si, kind: s.kind }).select("id, title, position, kind").single(), `${n} section`);
      } else if (sec.title !== s.title) {
        must(await db.from("sections").update({ title: s.title }).eq("id", sec.id), `${n} section title`);
      }
      const existing = must(
        await db.from("exercises").select("id, type, title, content, position, exercise_keys(answer_key)").eq("section_id", sec.id).order("position"),
        `${n} exercises`,
      ) as unknown as (PatchExercise & { position: number; exercise_keys: { answer_key: unknown } | null })[];
      const pairs = alignBlocks(s.blocks, existing);
      const used = new Set<number>();
      for (const [bi, b] of s.blocks.entries()) {
        const def = getDefinition(b.type)!;
        const j = pairs[bi];
        if (j === null || j === undefined) {
          const content = def.publicContent && b.key ? def.publicContent(b.content, b.key) : b.content;
          const ex = one(await db.from("exercises").insert({ section_id: sec.id, type: b.type, title: b.title, content, position: bi }).select("id").single(), `${n} new block`);
          if (def.keySchema) must(await db.from("exercise_keys").insert({ exercise_id: ex.id, answer_key: b.key }), `${n} new key`);
          added++;
          continue;
        }
        used.add(j);
        const old = existing[j]!;
        // The old ids where the structure is the same (the answers are keyed by them).
        const matched = keepIds(old.content, b.content, b.key);
        if (matched === null) console.log(`    ! ${n} "${b.title}": new structure, earlier answers may not fit`);
        // Safety net: with the old ids the right answer must still be right
        // (some ids are computed from others, e.g. sort cards); otherwise the new ids stay.
        const stillWorks = (c: { content: unknown; key: unknown }) => {
          if (!def.grading || c.key == null) return true;
          try {
            const solution = def.grading.solution(c.content, c.key);
            return def.grading.check(c.content, c.key, solution).correct === true;
          } catch {
            return false;
          }
        };
        const kept = matched && stillWorks(matched) ? matched : { content: b.content, key: b.key };
        const content = def.publicContent && kept.key ? def.publicContent(kept.content, kept.key) : kept.content;
        const same =
          JSON.stringify(content) === JSON.stringify(old.content) &&
          JSON.stringify(kept.key ?? null) === JSON.stringify(old.exercise_keys?.answer_key ?? null) &&
          old.position === bi;
        if (same) {
          unchanged++;
          continue;
        }
        // A "choose" whose options changed: the students' picks point to the same texts again.
        if (b.type === "gap_select" && JSON.stringify(content) !== JSON.stringify(old.content)) {
          for (const table of ["class_answers", "homework_answers"] as const) {
            const cols = table === "homework_answers" ? "answer, checked_answer, first_answer" : "answer, checked_answer";
            const rows = must(await db.from(table).select(`exercise_id, student_id, ${table === "homework_answers" ? "homework_id" : "class_id"}, ${cols}`).eq("exercise_id", old.id), `${n} ${table}`) as unknown as Record<string, unknown>[];
            for (const r of rows) {
              const patch: Record<string, unknown> = {};
              for (const c of cols.split(", ")) if (r[c]) patch[c] = remapChoice(old.content, content, r[c]);
              const scope = table === "homework_answers" ? { homework_id: r.homework_id } : { class_id: r.class_id };
              must(await db.from(table).update(patch).match({ exercise_id: old.id, student_id: r.student_id, ...scope }), `${n} remap answers`);
            }
          }
        }
        must(await db.from("exercises").update({ title: b.title, content, position: bi }).eq("id", old.id), `${n} update block`);
        if (def.keySchema) must(await db.from("exercise_keys").upsert({ exercise_id: old.id, answer_key: kept.key }), `${n} update key`);
        updated++;
      }
      // Left over (no longer in content/): kept, after the others.
      let after = s.blocks.length;
      for (const [j, e] of existing.entries()) {
        if (used.has(j)) continue;
        console.log(`    ! ${n} "${e.title}" (${e.type}) is not in content/ any more: kept at the end`);
        must(await db.from("exercises").update({ position: after++ }).eq("id", e.id), `${n} keep block`);
      }
    }
    console.log(`↻ ${n} ${l.title}: ${updated} updated, ${added} added, ${unchanged} unchanged`);
  }

  // 2) The course: a library course, hidden until it is published.
  const existing = must(await db.from("courses").select("id, is_published").eq("id", course.id).maybeSingle(), "course");
  must(
    await db.from("courses").upsert({
      id: course.id,
      owner_id: owner,
      title: course.title,
      language: course.language,
      level: course.level,
      description: course.description,
      is_library: true,
      is_published: existing?.is_published ?? false,
    }),
    "save course",
  );

  // The cover: a public picture in the "course-covers" bucket, named by its content.
  if (course.cover && !flag("--titles")) {
    const { readFile } = await import("node:fs/promises");
    const { createHash } = await import("node:crypto");
    const bytes = await readFile(path.resolve(`content/${name}/assets/${course.cover}`));
    const ext = path.extname(course.cover).slice(1).toLowerCase();
    const coverPath = `${owner}/${createHash("sha256").update(bytes).digest("hex").slice(0, 32)}.${ext}`;
    must(
      await db.storage.from("course-covers").upload(coverPath, bytes, { contentType: ext === "png" ? "image/png" : "image/jpeg", upsert: true }),
      "upload cover",
    );
    must(await db.from("courses").update({ cover_path: coverPath }).eq("id", course.id), "save cover");
    console.log("↑ cover");
  }

  // Pictures and audio go up first. The path comes from the file's bytes, so a
  // path that is already there holds the same file: it is not sent again
  // (replacing it could cut off an audio that a class is playing right now).
  const stored = new Set<string>();
  for (const folder of new Set([...uploads.values()].map((u) => u.storagePath.split("/")[0]!))) {
    for (let offset = 0; ; offset += 1000) {
      const { data, error } = await db.storage.from("lesson-media").list(folder, { limit: 1000, offset });
      if (error || !data?.length) break;
      data.forEach((f) => stored.add(`${folder}/${f.name}`));
      if (data.length < 1000) break;
    }
  }
  const fresh = [...uploads.values()].filter((u) => !stored.has(u.storagePath));
  for (const u of flag("--titles") ? [] : fresh) {
    const { readFile } = await import("node:fs/promises");
    must(
      await db.storage.from("lesson-media").upload(u.storagePath, await readFile(u.file), { contentType: u.mime, upsert: true }),
      `upload ${path.basename(u.file)}`,
    );
  }
  if (uploads.size && !flag("--titles")) console.log(`↑ ${fresh.length} new file(s), ${uploads.size - fresh.length} already there`);

  for (const [mi, m] of course.modules.entries()) {
    // 3) Modules and lessons are found by their place in the course.
    const mn = mi + (course.firstModule ?? 1);
    const mTitle = moduleTitle(mn, m.title);
    let mod = must(await db.from("modules").select("id").eq("course_id", course.id).eq("position", mi).maybeSingle(), "module");
    if (!mod) mod = one(await db.from("modules").insert({ course_id: course.id, title: mTitle, position: mi }).select("id").single(), "add module");
    else must(await db.from("modules").update({ title: mTitle }).eq("id", mod.id), "rename module");

    for (const [li, l0] of m.lessons.entries()) {
      const n = `${mn}.${li + 1}`;
      const l = { ...l0, title: lessonTitle(mn, li, l0.title) };
      if (only && !only.has(n)) continue;
      let row = must(await db.from("lessons").select("id").eq("module_id", mod.id).eq("position", li).maybeSingle(), "lesson");
      // --titles: only the names, the lesson itself stays as it is.
      if (flag("--titles")) {
        if (row) must(await db.from("lessons").update({ title: l.title }).eq("id", row.id), "rename lesson");
        continue;
      }
      if (row && flag("--patch")) {
        must(await db.from("lessons").update({ title: l.title }).eq("id", row.id), "rename lesson");
        await patchLesson(row.id, l, n);
        continue;
      }
      if (row) {
        const { count } = await db.from("sections").select("id", { count: "exact", head: true }).eq("lesson_id", row.id);
        if ((count ?? 0) > 0 && !flag("--replace")) {
          console.log(`· ${n} ${l.title}: already there, left as it is (--replace to load again)`);
          continue;
        }
        must(await db.from("lessons").update({ title: l.title }).eq("id", row.id), "rename lesson");
        must(await db.from("sections").delete().eq("lesson_id", row.id), "clear lesson");
      } else {
        row = one(await db.from("lessons").insert({ module_id: mod.id, title: l.title, position: li }).select("id").single(), "add lesson");
      }

      // 4) Sections, blocks, keys — in the lesson's order.
      for (const [si, s] of l.sections.entries()) {
        const sec = one(
          await db.from("sections").insert({ lesson_id: row.id, title: s.title, position: si, kind: s.kind }).select("id").single(),
          `${n} section`,
        );
        for (const [bi, b] of s.blocks.entries()) {
          const def = getDefinition(b.type)!;
          const content = def.publicContent && b.key ? def.publicContent(b.content, b.key) : b.content;
          const ex = one(
            await db.from("exercises").insert({ section_id: sec.id, type: b.type, title: b.title, content, position: bi }).select("id").single(),
            `${n} block ${bi + 1}`,
          );
          if (def.keySchema) must(await db.from("exercise_keys").insert({ exercise_id: ex.id, answer_key: b.key }), `${n} key ${bi + 1}`);
        }
      }
      console.log(`↑ ${n} ${l.title}: loaded`);
    }
  }
  if (flag("--titles")) console.log("↑ titles");
  console.log(`Done: https://linguaroom.vercel.app/ru/courses/${course.id}`);
}

main().catch((e) => {
  console.error(String(e instanceof Error ? e.message : e));
  process.exit(1);
});
