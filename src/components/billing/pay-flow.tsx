"use client";

import { Clock, ExternalLink, Loader2, QrCode, XCircle } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { PlanCards } from "@/components/billing/plan-cards";
import { CopyButton } from "@/components/classes/copy-button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cancelPaymentRequest, requestPayment } from "@/features/billing/payment-actions";
import { KASPI_PAY_URL, KASPI_QR_SRC, PAYEE_NAME, PAYMENT_PHONE, periodPrice, type PaidPlan, type PeriodMonths } from "@/features/billing/plans";
import { useRouter } from "@/i18n/navigation";

export type MyPaymentRequest = {
  id: string;
  plan: PaidPlan;
  months: number;
  amount: number;
  status: string;
  createdAt: string;
};

/**
 * The plans with "Pay" buttons, the payment window (Kaspi QR, the exact sum,
 * "I've paid") and the state of the teacher's last request.
 */
export function PayFlow({ current, last }: { current: PaidPlan | null; last: MyPaymentRequest | null }) {
  const t = useTranslations("billing");
  const [choice, setChoice] = useState<{ plan: PaidPlan; months: PeriodMonths } | null>(null);
  const pending = last?.status === "pending" ? last : null;

  return (
    <div className="flex flex-col gap-4">
      {pending && <PendingCard request={pending} />}
      {last?.status === "rejected" && (
        <Alert variant="destructive">
          <XCircle aria-hidden="true" />
          <AlertTitle>{t("pay.rejectedTitle")}</AlertTitle>
          <AlertDescription>{t("pay.rejectedText")}</AlertDescription>
        </Alert>
      )}
      <PlanCards current={current} onChoose={(plan, months) => setChoice({ plan, months })} chooseDisabled={Boolean(pending)} />
      {choice && <PayDialog plan={choice.plan} months={choice.months} onClose={() => setChoice(null)} />}
    </div>
  );
}

function PendingCard({ request }: { request: MyPaymentRequest }) {
  const t = useTranslations("billing");
  const format = useFormatter();
  const router = useRouter();
  const [busy, start] = useTransition();
  const tenge = `${format.number(request.amount, { maximumFractionDigits: 0 })} ₸`;
  return (
    <Card className="rounded-2xl border-primary/40 bg-primary/5">
      <CardContent className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
          <div className="flex flex-col gap-1">
            <p className="font-semibold">{t("pay.pendingTitle")}</p>
            <p className="text-sm">
              {t("pay.pendingWhat", {
                plan: t(`plans.${request.plan}`),
                months: t("months", { count: request.months }),
                sum: tenge,
                date: format.dateTime(new Date(request.createdAt), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }),
              })}
            </p>
            <p className="text-sm text-muted-foreground">{t("pay.pendingText")}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="self-start sm:self-center"
          disabled={busy}
          onClick={() => {
            if (!window.confirm(t("pay.cancelConfirm"))) return;
            start(async () => {
              const r = await cancelPaymentRequest(request.id);
              if (r.ok) router.refresh();
              else toast.error(t("pay.errors.generic"));
            });
          }}
        >
          {t("pay.cancel")}
        </Button>
      </CardContent>
    </Card>
  );
}

function PayDialog({ plan, months, onClose }: { plan: PaidPlan; months: PeriodMonths; onClose: () => void }) {
  const t = useTranslations("billing");
  const format = useFormatter();
  const router = useRouter();
  const [name, setName] = useState("");
  const [busy, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const amount = periodPrice(plan, months);
  const tenge = `${format.number(amount, { maximumFractionDigits: 0 })} ₸`;

  function submit() {
    if (!name.trim()) return;
    setError(null);
    start(async () => {
      const r = await requestPayment({ plan, months, payerName: name });
      if (!r.ok) {
        setError(t(`pay.errors.${r.error}`));
        return;
      }
      toast.success(t("pay.sent"));
      onClose();
      router.refresh();
    });
  }

  return (
    <Dialog open onOpenChange={(open) => !open && !busy && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("pay.title", { plan: t(`plans.${plan}`), months: t("months", { count: months }) })}</DialogTitle>
          <DialogDescription>{t("pay.description")}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-2 rounded-xl bg-muted p-4 text-center">
          <span className="text-sm text-muted-foreground">{t("pay.sumLabel")}</span>
          <span className="text-3xl font-bold">{tenge}</span>
          <CopyButton text={String(amount)} label={t("pay.copySum")} variant="outline" />
        </div>

        {KASPI_QR_SRC ? (
          <div className="flex flex-col items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- a fixed picture from /public */}
            <img src={KASPI_QR_SRC} alt={t("pay.qrAlt")} className="size-56 rounded-xl border bg-white p-2" />
            <p className="text-xs text-muted-foreground">{t("pay.payee", { name: PAYEE_NAME })}</p>
            {KASPI_PAY_URL && (
              // On a phone the QR can't be scanned from its own screen: the link opens Kaspi.
              <Button asChild variant="secondary" className="sm:hidden">
                <a href={KASPI_PAY_URL} target="_blank" rel="noopener noreferrer">
                  <ExternalLink aria-hidden="true" />
                  {t("pay.openKaspi")}
                </a>
              </Button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-center">
            <QrCode className="size-8 text-muted-foreground" aria-hidden="true" />
            <p className="text-sm">{t.rich("pay.byPhone", { phone: PAYMENT_PHONE, b: (c) => <b className="whitespace-nowrap">{c}</b> })}</p>
            <CopyButton text={PAYMENT_PHONE.replaceAll(" ", "")} label={t("copyPhone")} variant="outline" />
          </div>
        )}

        <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-sm">
          <li>{KASPI_QR_SRC ? t("pay.step1Qr") : t("pay.step1Phone")}</li>
          <li>{t("pay.step2", { sum: tenge })}</li>
          <li>{t("pay.step3")}</li>
        </ol>

        <form
          id="pay-form"
          className="flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <Label htmlFor="payer-name">{t("pay.nameLabel")}</Label>
          <Input
            id="payer-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("pay.namePlaceholder")}
            maxLength={100}
            autoComplete="name"
            disabled={busy}
          />
          <p className="text-xs text-muted-foreground">{t("pay.nameHint")}</p>
          {error && (
            <p role="alert" className="rounded-lg bg-destructive/10 p-2 text-sm text-destructive">
              {error}
            </p>
          )}
        </form>

        <DialogFooter>
          <Button type="submit" form="pay-form" disabled={busy || !name.trim()}>
            {busy && <Loader2 className="animate-spin" aria-hidden="true" />}
            {t("pay.paid")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
