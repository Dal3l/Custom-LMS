import { MessageCircle } from "lucide-react";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { PayFlow, type MyPaymentRequest } from "@/components/billing/pay-flow";
import { PromoForm } from "@/components/billing/promo-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { countMyStudents, getMyTeacherAccess } from "@/features/billing/access";
import { PAYMENT_WHATSAPP, studentLimit } from "@/features/billing/plans";
import type { Locale } from "@/i18n/routing";
import { requireRole } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

/** The last request is shown while it waits, or for a week after it was rejected. */
function worthShowing(r: { status: string; created_at: string; decided_at: string | null }) {
  if (r.status === "pending") return true;
  return r.status === "rejected" && new Date(r.decided_at ?? r.created_at).getTime() > Date.now() - 7 * 86_400_000;
}

export default async function BillingPage({ params }: PageProps<"/[locale]/billing">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const profile = await requireRole(locale, "teacher");
  const t = await getTranslations("billing");
  const format = await getFormatter();
  const supabase = await createClient();
  const [access, students, { data: sub }, { data: lastRequest }] = await Promise.all([
    getMyTeacherAccess(),
    countMyStudents(profile.id),
    supabase.from("subscriptions").select("promo_code").eq("teacher_id", profile.id).maybeSingle(),
    supabase
      .from("payment_requests")
      .select("id, plan, months, amount, status, created_at, decided_at")
      .eq("teacher_id", profile.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);
  if (!access) return null;
  const date = (iso: string) => format.dateTime(new Date(iso), { day: "numeric", month: "long", year: "numeric" });
  const limit = studentLimit(access);
  const last: MyPaymentRequest | null =
    lastRequest && worthShowing(lastRequest)
      ? {
          id: lastRequest.id,
          plan: lastRequest.plan as MyPaymentRequest["plan"],
          months: lastRequest.months,
          amount: lastRequest.amount,
          status: lastRequest.status,
          createdAt: lastRequest.created_at,
        }
      : null;

  let status: string;
  if (access.state === "admin") status = t("statusAdmin");
  else if (access.state === "trial") status = t("statusTrial", { date: date(access.endsAt), count: access.daysLeft });
  else if (access.state === "active") status = t("statusActive", { plan: t(`plans.${access.plan}`), date: date(access.endsAt) });
  else status = t("statusExpired");

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-[26px] leading-tight font-black tracking-tight">{t("title")}</h1>
        <p className="text-muted-foreground">{t("subtitle")}</p>
      </div>

      <Card className="rounded-2xl">
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-semibold">{t("yourAccess")}</h2>
            <Badge variant={access.state === "expired" ? "destructive" : "secondary"}>{t(`state.${access.state}`)}</Badge>
          </div>
          <p>{status}</p>
          {Number.isFinite(limit) && (
            <p className="text-sm text-muted-foreground">{t("studentsUsed", { count: students, limit })}</p>
          )}
          {!sub?.promo_code && access.state !== "admin" && (
            <div className="flex flex-col gap-2 border-t pt-3">
              <p className="text-sm font-semibold">{t("promoTitle")}</p>
              <PromoForm />
            </div>
          )}
          {sub?.promo_code && <p className="text-sm text-muted-foreground">{t("promoUsed", { code: sub.promo_code })}</p>}
        </CardContent>
      </Card>

      <section className="flex flex-col gap-4">
        <h2 className="text-center text-xl font-semibold">{t("plansTitle")}</h2>
        <PayFlow current={access.state === "active" ? access.plan : null} last={last} />
      </section>

      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-sm text-muted-foreground">{t("payNote")}</p>
        <Button asChild variant="outline">
          <a href={PAYMENT_WHATSAPP} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" />
            {t("writeWhatsapp")}
          </a>
        </Button>
      </div>
    </div>
  );
}
