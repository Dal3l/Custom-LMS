// English placement test — a library "course" with one lesson: the test that
// finds a student's level (A1–C1) and their gaps, and points at the lessons of
// our ready-made English courses. Loaded with:
//   node --env-file=.env.local scripts/content/run.mjs english-placement
import type { CourseFile } from "../../scripts/content/load";
import { placementLesson } from "./test";

export const course: CourseFile = {
  id: "357f9bab-4ad4-4924-8cb1-b0b6638c608f",
  title: "English placement test",
  language: "en",
  level: "A1–C1",
  firstModule: 0,
  cover: "cover.png",
  description:
    "A placement test from A1 to C1 in five parts (about 10–12 minutes each): grammar by topic, vocabulary, reading and listening, all checked automatically. The teacher gets a report: the level, where to start in our English A1–C1 courses, and the student's gaps with the exact lessons to take.",
  modules: [{ title: "Placement test", lessons: [placementLesson] }],
};
