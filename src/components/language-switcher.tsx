"use client";

import { Check, Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { saveLocale } from "@/features/profile/actions";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** The interface language now, and a way to change it (remembered in the profile when signed in). */
export function useChooseLocale(signedIn: boolean) {
  const current = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function choose(locale: Locale) {
    if (locale === current) return;
    startTransition(async () => {
      // Remember the choice in the profile so it is used on the next login.
      if (signedIn) await saveLocale(locale);
      router.replace(pathname, { locale });
    });
  }
  return { current, pending, choose };
}

export function LanguageSwitcher({ signedIn = false, className }: { signedIn?: boolean; className?: string }) {
  const t = useTranslations("language");
  const { current, pending, choose } = useChooseLocale(signedIn);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="lg" className={cn("h-10", className)} disabled={pending} aria-label={t("label")}>
          <Languages aria-hidden="true" />
          <span className="max-sm:sr-only in-lesson:sr-only">{t(current)}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{t("label")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {locales.map((locale) => (
          <DropdownMenuItem key={locale} lang={locale} onSelect={() => choose(locale)}>
            <span className="flex-1">{t(locale)}</span>
            {locale === current && <Check aria-hidden="true" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
