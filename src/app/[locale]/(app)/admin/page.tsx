import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminPayments } from "@/components/billing/admin-payments";
import { AdminPromoCodes } from "@/components/billing/admin-promo-codes";
import { AdminTeachers } from "@/components/billing/admin-teachers";
import { listPaymentRequests, listPromoCodes, listTeachersForAdmin } from "@/features/billing/admin-queries";
import { redirect } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { requireProfile } from "@/lib/auth";

export default async function AdminPage({ params }: PageProps<"/[locale]/admin">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const profile = await requireProfile(locale);
  if (!profile.is_admin) return redirect({ href: "/dashboard", locale });
  const t = await getTranslations("admin");
  const [teachers, codes, payments] = await Promise.all([listTeachersForAdmin(), listPromoCodes(), listPaymentRequests()]);
  const who = Object.fromEntries(teachers.map((x) => [x.id, { name: x.name, email: x.email }]));

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-[26px] leading-tight font-black tracking-tight">{t("title")}</h1>
        <p className="text-muted-foreground">{t("subtitle")}</p>
      </div>
      <AdminPayments pending={payments.pending} recent={payments.recent} teachers={who} />
      <AdminTeachers teachers={teachers} />
      <AdminPromoCodes codes={codes} />
    </div>
  );
}
