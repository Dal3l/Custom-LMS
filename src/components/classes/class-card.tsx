import { MessageCircle, Settings2, User, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { ClassListItem } from "@/features/classes/queries";
import { Link } from "@/i18n/navigation";
import { tintFor } from "@/lib/tint";
import { cn } from "@/lib/utils";
import { CallButton } from "./call-button";

export async function ClassCard({ item, isTeacher, unread = 0 }: { item: ClassListItem; isTeacher: boolean; unread?: number }) {
  const t = await getTranslations("classes");
  const tc = await getTranslations("chat");
  const Icon = item.kind === "group" ? Users : User;
  const tint = tintFor(item.id);
  return (
    <Card className={cn("h-full gap-3 rounded-2xl border-t-4 p-4 transition-shadow hover:shadow-md", tint.edge)}>
      {/* Straight into the lesson: the one going on now (a teacher: else the last opened). */}
      <Link
        href={
          (isTeacher ? item.currentLessonId : item.liveLessonId)
            ? `/classes/${item.id}/lessons/${isTeacher ? item.currentLessonId : item.liveLessonId}`
            : `/classes/${item.id}`
        }
        className="flex items-start gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-ring">
        <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl", tint.icon)}>
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="line-clamp-2 font-semibold">{item.name}</h2>
          <p className="text-sm text-muted-foreground">
            {isTeacher ? t("studentsCount", { count: item.studentCount }) : item.teacherName}
          </p>
        </div>
      </Link>
      <div className="mt-auto flex items-center justify-between gap-2">
        <Badge variant="secondary">{t(`kind.${item.kind}`)}</Badge>
        {unread > 0 && (
          <Link
            href={`/classes/${item.id}?tab=chat`}
            className="flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-xs font-medium text-white"
            aria-label={tc("unreadOnCard", { count: unread })}
          >
            <MessageCircle className="size-3.5" aria-hidden="true" />
            {unread}
          </Link>
        )}
        {!isTeacher && item.call_url && <CallButton url={item.call_url} size="sm" />}
        {isTeacher && (
          <Button asChild variant="ghost" size="sm" className="text-muted-foreground">
            <Link href={`/classes/${item.id}`} aria-label={t("infoFor", { name: item.name })}>
              <Settings2 aria-hidden="true" />
              {t("info")}
            </Link>
          </Button>
        )}
      </div>
    </Card>
  );
}
