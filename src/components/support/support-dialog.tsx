"use client";

import { MessageCircle, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SUPPORT_TELEGRAM, whatsappWithText } from "@/features/support";

/** "Write to us": WhatsApp (with a first line typed) or Telegram. */
export function SupportDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const t = useTranslations("support");
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("text")}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          <Button asChild size="lg" className="bg-[#25d366] text-white hover:bg-[#1ebe5b]">
            <a href={whatsappWithText(t("prefill"))} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              WhatsApp
            </a>
          </Button>
          <Button asChild size="lg" className="bg-[#229ed9] text-white hover:bg-[#1c8cc2]">
            <a href={SUPPORT_TELEGRAM} target="_blank" rel="noopener noreferrer">
              <Send aria-hidden="true" />
              Telegram
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
