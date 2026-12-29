"use client";

import { MoreHorizontal } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import {
  adminAddTrialDays,
  adminExtend,
  adminStopAccess,
  type AdminResult,
} from "@/features/billing/actions";
import type { AdminTeacherRow } from "@/features/billing/admin-queries";
import {
  PERIODS,
  PLAN_IDS,
  PLANS,
  periodPrice,
  type PaidPlan,
  type PeriodMonths,
} from "@/features/billing/plans";

export function AdminTeachers({ teachers }: { teachers: AdminTeacherRow[] }) {
  const t = useTranslations("admin");
  const [paying, setPaying] = useState<AdminTeacherRow | null>(null);
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState<SortKey>("new");
  const shown = sortTeachers(
    teachers.filter((x) =>
      `${x.name} ${x.email}`
        .toLowerCase()
        .includes(filter.trim().toLowerCase()),
    ),
    sort,
  );

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">
          {t("teachers", { count: teachers.length })}
        </h2>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <NativeSelect
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label={t("sort.label")}
            className="w-full sm:w-52"
          >
            {SORT_KEYS.map((k) => (
              <NativeSelectOption key={k} value={k}>
                {t(`sort.${k}`)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <Input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={t("search")}
            aria-label={t("search")}
            className="sm:max-w-64"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {shown.map((teacher) => (
          <TeacherCard
            key={teacher.id}
            teacher={teacher}
            onPay={() => setPaying(teacher)}
          />
        ))}
        {shown.length === 0 && (
          <p className="text-muted-foreground">{t("noTeachers")}</p>
        )}
      </div>
      {paying && (
        <PaymentDialog teacher={paying} onClose={() => setPaying(null)} />
      )}
    </section>
  );
}

const SORT_KEYS = ["new", "active", "idle"] as const;
type SortKey = (typeof SORT_KEYS)[number];

/** new: newest sign-ups first; active: most recently active first; idle: longest silent first. */
function sortTeachers(list: AdminTeacherRow[], sort: SortKey) {
  if (sort === "new") return list;
  const time = (x: AdminTeacherRow) =>
    x.activity.lastActive ? new Date(x.activity.lastActive).getTime() : 0;
  return [...list].sort((a, b) =>
    sort === "active" ? time(b) - time(a) : time(a) - time(b),
  );
}

function TeacherCard({
  teacher,
  onPay,
}: {
  teacher: AdminTeacherRow;
  onPay: () => void;
}) {
  const t = useTranslations("admin");
  const tb = useTranslations("billing");
  const format = useFormatter();
  const [pending, start] = useTransition();
  const date = (iso: string) =>
    format.dateTime(new Date(iso), {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  const { access } = teacher;

  function run(action: () => Promise<AdminResult>, done: string) {
    start(async () => {
      const result = await action();
      if (result.ok) toast.success(done);
      else toast.error(t(`errors.${result.error}`));
    });
  }

  let status: string;
  if (access.state === "admin") status = tb("state.admin");
  else if (access.state === "trial")
    status = t("trialUntil", {
      date: date(access.endsAt),
      count: access.daysLeft,
    });
  else if (access.state === "active")
    status = t("paidUntil", {
      plan: tb(`plans.${access.plan}`),
      date: date(access.endsAt),
    });
  else
    status = t("expiredSince", {
      date: date(teacher.paidUntil ?? teacher.trialEndsAt),
    });

  return (
    <Card className="rounded-2xl py-4">
      <CardContent className="flex flex-col gap-2">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">
                {teacher.name || t("noName")}
              </span>
              <Badge
                variant={
                  access.state === "expired" ? "destructive" : "secondary"
                }
              >
                {tb(`state.${access.state}`)}
              </Badge>
            </div>
            <a
              href={`mailto:${teacher.email}`}
              className="truncate text-sm text-muted-foreground hover:text-foreground hover:underline"
            >
              {teacher.email}
            </a>
            <span className="text-sm">{status}</span>
            <span className="text-sm text-muted-foreground">
              {t("meta", {
                students: teacher.students,
                date: date(teacher.createdAt),
              })}
              {teacher.promoCode
                ? ` · ${t("promo", { code: teacher.promoCode })}`
                : ""}
            </span>
            {teacher.note && (
              <span className="text-xs whitespace-pre-line text-muted-foreground">
                {teacher.note}
              </span>
            )}
          </div>
          {access.state !== "admin" && (
            <div className="flex shrink-0 items-center gap-2">
              <Button onClick={onPay} disabled={pending}>
                {t("recordPayment")}
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t("more")}
                    disabled={pending}
                  >
                    <MoreHorizontal aria-hidden="true" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onSelect={() =>
                      run(
                        () => adminAddTrialDays(teacher.id, 7),
                        t("trialAdded"),
                      )
                    }
                  >
                    {t("addTrial7")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() =>
                      run(
                        () => adminAddTrialDays(teacher.id, 30),
                        t("trialAdded"),
                      )
                    }
                  >
                    {t("addTrial30")}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    onSelect={() => {
                      if (window.confirm(t("stopConfirm")))
                        run(() => adminStopAccess(teacher.id), t("stopped"));
                    }}
                  >
                    {t("stopAccess")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>
        <Activity teacher={teacher} date={date} />
      </CardContent>
    </Card>
  );
}

function PaymentDialog({
  teacher,
  onClose,
}: {
  teacher: AdminTeacherRow;
  onClose: () => void;
}) {
  const t = useTranslations("admin");
  const tb = useTranslations("billing");
  const format = useFormatter();
  const [plan, setPlan] = useState<PaidPlan>(
    teacher.access.state === "active" ? teacher.access.plan : "start",
  );
  const [months, setMonths] = useState<PeriodMonths>(1);
  const [note, setNote] = useState("");
  const [pending, start] = useTransition();
  const price = periodPrice(plan, months);

  function save() {
    start(async () => {
      const result = await adminExtend({
        teacherId: teacher.id,
        plan,
        months,
        note,
      });
      if (result.ok) {
        toast.success(t("paymentSaved"));
        onClose();
      } else toast.error(t(`errors.${result.error}`));
    });
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("recordPayment")}</DialogTitle>
          <DialogDescription>
            {t("recordPaymentFor", { name: teacher.name || teacher.email })}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="pay-plan">{t("plan")}</Label>
            <NativeSelect
              id="pay-plan"
              value={plan}
              onChange={(e) => setPlan(e.target.value as PaidPlan)}
              className="w-full"
            >
              {PLAN_IDS.map((p) => (
                <NativeSelectOption key={p} value={p}>
                  {tb(`plans.${p}`)} ·{" "}
                  {tb("upToStudents", { count: PLANS[p].students })}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="pay-months">{t("period")}</Label>
            <NativeSelect
              id="pay-months"
              value={String(months)}
              onChange={(e) =>
                setMonths(Number(e.target.value) as PeriodMonths)
              }
              className="w-full"
            >
              {PERIODS.map((p) => (
                <NativeSelectOption key={p.months} value={p.months}>
                  {tb("months", { count: p.months })}
                  {p.discount ? ` (−${p.discount}%)` : ""}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
          <p className="text-sm">
            {t("expectedSum", { sum: `${format.number(price)} ₸` })}
          </p>
          <div className="flex flex-col gap-2">
            <Label htmlFor="pay-note">{t("note")}</Label>
            <Input
              id="pay-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={200}
              placeholder={t("notePlaceholder")}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            {t("cancel")}
          </Button>
          <Button onClick={save} disabled={pending}>
            {t("save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const DAY = 24 * 60 * 60 * 1000;

/** How long ago the teacher did something: fresh (≤ 7 days), recent (≤ 30), old, or never. */
/** A lesson is open and the teacher worked with students in the last hour. */
function teachingNow(iso: string | null) {
  return !!iso && Date.now() - new Date(iso).getTime() < 60 * 60 * 1000;
}

function freshness(iso: string | null) {
  if (!iso) return "never" as const;
  const days = (Date.now() - new Date(iso).getTime()) / DAY;
  return days <= 7
    ? ("fresh" as const)
    : days <= 30
      ? ("recent" as const)
      : ("old" as const);
}

const DOT = {
  fresh: "bg-emerald-500",
  recent: "bg-amber-500",
  old: "bg-muted-foreground/40",
  never: "bg-muted-foreground/40",
};

/** What the teacher has done: last activity, numbers, the first step they're stuck on, and details on demand. */
function Activity({
  teacher,
  date,
}: {
  teacher: AdminTeacherRow;
  date: (iso: string) => string;
}) {
  const t = useTranslations("admin.activity");
  const ts = useTranslations("firstSteps.steps");
  const format = useFormatter();
  const [open, setOpen] = useState(false);
  const a = teacher.activity;
  const when = (iso: string | null) =>
    iso
      ? format.dateTime(new Date(iso), {
          day: "numeric",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        })
      : t("never");
  const fresh = freshness(a.lastActive);
  const items = [
    t("classes", { count: a.classes }),
    t("students", { count: a.members }),
    t("lessons", { count: a.lessonsOpened }),
    t("homeworks", { count: a.homeworks }),
    t("ai", { count: a.aiRequests }),
  ];
  const groups: { title: string; rows: [string, string | number][] }[] = [
    {
      title: t("groups.lessons"),
      rows: [
        [t("d.lessonsOpened"), a.lessonsOpened],
        [t("d.lessonsFinished"), a.lessonsFinished],
        [t("d.lessons7"), a.lessons7],
        [t("d.lessons30"), a.lessons30],
        [t("d.lastLesson"), when(a.lastLesson)],
        [t("d.lastTeaching"), when(a.lastTeaching)],
        [t("d.lastSeen"), when(a.lastSeen)],
        [t("d.schedules"), a.schedules],
      ],
    },
    {
      title: t("groups.homework"),
      rows: [
        [t("d.homeworks"), a.homeworks],
        [t("d.homeworks30"), a.homeworks30],
        [t("d.hwAssigned"), a.hwAssigned],
        [t("d.hwSubmitted"), a.hwSubmitted],
        [t("d.hwReviewed"), a.hwReviewed],
        [t("d.lastHomework"), when(a.lastHomework)],
      ],
    },
    {
      title: t("groups.students"),
      rows: [
        [t("d.studentsAll"), teacher.students],
        [t("d.members"), a.members],
        [t("d.studentsActive7"), a.studentsActive7],
        [t("d.studentsNever"), a.studentsNever],
        [t("d.classAnswers"), a.classAnswers],
        [t("d.homeworkAnswers"), a.homeworkAnswers],
        [t("d.wordsAdded"), a.wordsAdded],
        [t("d.wordReviews30"), a.wordReviews30],
      ],
    },
    {
      title: t("groups.materials"),
      rows: [
        [t("d.ownCourses"), a.ownCourses],
        [t("d.ownLessons"), a.ownLessons],
        [t("d.ownExercises"), a.ownExercises],
      ],
    },
    {
      title: t("groups.chatAi"),
      rows: [
        [t("d.chatTeacher"), a.chatTeacher],
        [t("d.chatStudents"), a.chatStudents],
        [t("d.aiAll"), a.aiRequests],
        [t("d.ai30"), a.ai30],
        ...(["generate", "import", "placement"] as const)
          .filter((k) => a.aiByKind[k])
          .map((k): [string, number] => [t(`d.aiKind.${k}`), a.aiByKind[k]]),
      ],
    },
    {
      title: t("groups.payments"),
      rows: [
        [t("d.payments"), a.payments],
        [t("d.paidSum"), `${format.number(a.paidSum)} ₸`],
      ],
    },
  ];

  return (
    <div className="mt-1 flex flex-col gap-1.5 rounded-xl bg-muted/60 p-2.5 text-sm">
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span
          className={`size-2 shrink-0 rounded-full ${DOT[fresh]}`}
          aria-hidden="true"
        />
        <span>
          {a.lastSeen
            ? t("lastSeen", { date: when(a.lastSeen) })
            : t("neverActive")}
        </span>
        <span>
          ·{" "}
          {a.lastTeaching
            ? t("lastTeaching", { date: when(a.lastTeaching) })
            : t("neverTaught")}
        </span>
        <span className="text-muted-foreground">
          ·{" "}
          {a.lastSignIn
            ? t("lastSignIn", { date: date(a.lastSignIn) })
            : t("neverSignedIn")}
        </span>
        {a.liveNow > 0 &&
          (teachingNow(a.lastTeaching) ? (
            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
              {t("liveNow")}
            </Badge>
          ) : (
            <Badge variant="outline">{t("lessonLeftOpen")}</Badge>
          ))}
      </span>
      <span>{items.join(" · ")}</span>
      <span className="flex flex-wrap items-center gap-2">
        {a.nextStep ? (
          <Badge variant="outline">
            {t("stuckOn", { step: ts(`${a.nextStep}.title`) })}
          </Badge>
        ) : (
          <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
            {t("allDone")}
          </Badge>
        )}
        <Button
          variant="link"
          size="sm"
          className="h-auto p-0"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? t("less") : t("more")}
        </Button>
      </span>
      {open && (
        <div className="mt-1 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <div
              key={g.title}
              className="flex flex-col gap-1 rounded-lg bg-background p-2.5"
            >
              <span className="font-medium">{g.title}</span>
              <dl className="flex flex-col gap-0.5">
                {g.rows.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
