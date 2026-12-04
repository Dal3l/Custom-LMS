"use client";

import { Check, X } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useTransition } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { AdminPaymentRequest } from "@/features/billing/admin-queries";
import { adminConfirmPayment, adminRejectPayment, type PaymentResult } from "@/features/billing/payment-actions";
import { useRouter } from "@/i18n/navigation";

type Who = { name: string; email: string };

/** "I've paid" requests: check the payment in Kaspi Pay, then confirm or reject. */
export function AdminPayments({
  pending,
  recent,
  teachers,
}: {
  pending: AdminPaymentRequest[];
  recent: AdminPaymentRequest[];
  teachers: Record<string, Who>;
}) {
  const t = useTranslations("admin.payments");
  const tb = useTranslations("billing");
  const format = useFormatter();
  const when = (iso: string) => format.dateTime(new Date(iso), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const what = (r: AdminPaymentRequest) =>
    `${tb(`plans.${r.plan as "pro"}`)} · ${tb("months", { count: r.months })} · ${format.number(r.amount, { maximumFractionDigits: 0 })} ₸`;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <h2 className="text-xl font-semibold">{t("title")}</h2>
        {pending.length > 0 && <Badge variant="destructive">{pending.length}</Badge>}
      </div>
      {pending.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t("none")}</p>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">{t("hint")}</p>
          {pending.map((r) => (
            <PendingRow key={r.id} request={r} who={teachers[r.teacherId]} what={what(r)} when={when(r.createdAt)} />
          ))}
        </>
      )}
      {recent.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer text-muted-foreground">{t("recent")}</summary>
          <ul className="mt-2 flex flex-col gap-1.5">
            {recent.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-2">
                <Badge variant={r.status === "confirmed" ? "secondary" : "outline"}>{t(`status.${r.status as "confirmed"}`)}</Badge>
                <span>{teachers[r.teacherId]?.name || teachers[r.teacherId]?.email || "—"}</span>
                <span className="text-muted-foreground">
                  {what(r)} · {r.payerName} · {when(r.decidedAt ?? r.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}

function PendingRow({ request, who, what, when }: { request: AdminPaymentRequest; who?: Who; what: string; when: string }) {
  const t = useTranslations("admin.payments");
  const router = useRouter();
  const [busy, start] = useTransition();

  function run(action: (id: string) => Promise<PaymentResult>, done: string) {
    start(async () => {
      const r = await action(request.id);
      if (r.ok) toast.success(done);
      else toast.error(t("error"));
      router.refresh();
    });
  }

  return (
    <Card className="rounded-2xl border-primary/40 py-4">
      <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="font-semibold">{who?.name || who?.email || "—"}</span>
          {who?.email && <span className="truncate text-sm text-muted-foreground">{who.email}</span>}
          <span className="text-lg font-semibold">{what}</span>
          <span className="text-sm">{t("payer", { name: request.payerName })}</span>
          <span className="text-sm text-muted-foreground">{t("sentAt", { date: when })}</span>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button disabled={busy} onClick={() => run(adminConfirmPayment, t("confirmed"))}>
            <Check aria-hidden="true" />
            {t("confirm")}
          </Button>
          <Button
            variant="outline"
            disabled={busy}
            onClick={() => {
              if (window.confirm(t("rejectConfirm"))) run(adminRejectPayment, t("rejected"));
            }}
          >
            <X aria-hidden="true" />
            {t("reject")}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
