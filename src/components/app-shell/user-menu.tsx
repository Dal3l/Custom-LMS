"use client";

import { Check, CreditCard, Languages, LogOut, Moon, ShieldCheck, Sun, TreePine, UserRound } from "lucide-react";
import { useChooseLocale } from "@/components/language-switcher";
import { useTheme } from "@/components/theme-toggle";
import { locales } from "@/i18n/routing";
import { isHolidaySeason, useDecor } from "@/components/new-year/decor-store";
import { useLocale, useTranslations } from "next-intl";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut } from "@/features/auth/actions";
import { Link } from "@/i18n/navigation";
import { initials } from "@/lib/initials";
import type { UserRole } from "@/lib/supabase/database.types";

export function UserMenu({
  name,
  role,
  isAdmin = false,
  pendingPayments = 0,
}: {
  name: string;
  role: UserRole;
  isAdmin?: boolean;
  /** Payments waiting for the admin: a red dot on the avatar and a count by "Admin". */
  pendingPayments?: number;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const decor = useDecor();
  const theme = useTheme();
  const language = useChooseLocale(true);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-lg" className="relative size-10 rounded-full" aria-label={t("nav.account")}>
          <Avatar>
            <AvatarFallback className="bg-accent text-accent-foreground">{initials(name)}</AvatarFallback>
          </Avatar>
          {pendingPayments > 0 && (
            <span className="absolute top-0.5 right-0.5 size-2.5 rounded-full bg-destructive ring-2 ring-background" aria-hidden="true" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-52">
        <DropdownMenuLabel className="flex flex-col">
          <span className="truncate">{name}</span>
          <span className="text-xs font-normal text-muted-foreground">{t(`roles.${role}`)}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/profile">
            <UserRound aria-hidden="true" />
            {t("nav.profile")}
          </Link>
        </DropdownMenuItem>
        {role === "teacher" && (
          <DropdownMenuItem asChild>
            <Link href="/billing">
              <CreditCard aria-hidden="true" />
              {t("nav.billing")}
            </Link>
          </DropdownMenuItem>
        )}
        {isAdmin && (
          <DropdownMenuItem asChild>
            <Link href="/admin">
              <ShieldCheck aria-hidden="true" />
              {t("nav.admin")}
              {pendingPayments > 0 && (
                <span className="ml-auto rounded-full bg-destructive px-1.5 text-xs font-semibold text-white">
                  {t("nav.pendingPayments", { count: pendingPayments })}
                </span>
              )}
            </Link>
          </DropdownMenuItem>
        )}
        {/* Phones: the theme and the language live here (no room in the top bar). */}
        <DropdownMenuItem className="sm:hidden" onSelect={(e) => {
          e.preventDefault();
          theme.toggle();
        }}>
          {theme.dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          {theme.dark ? t("theme.toLight") : t("theme.toDark")}
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger className="sm:hidden">
            <Languages aria-hidden="true" />
            {t("language.label")}
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {locales.map((l) => (
              <DropdownMenuItem key={l} lang={l} onSelect={() => language.choose(l)}>
                <span className="flex-1">{t(`language.${l}`)}</span>
                {l === language.current && <Check aria-hidden="true" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        {isHolidaySeason() && (
          <DropdownMenuCheckboxItem checked={!decor.hidden} onCheckedChange={(on) => decor.setHidden(!on)}>
            <TreePine aria-hidden="true" />
            {t("newYear.menu")}
          </DropdownMenuCheckboxItem>
        )}
        <form action={signOut}>
          <input type="hidden" name="locale" value={locale} />
          <DropdownMenuItem asChild>
            <button type="submit" className="w-full">
              <LogOut aria-hidden="true" />
              {t("auth.signOut")}
            </button>
          </DropdownMenuItem>
        </form>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
