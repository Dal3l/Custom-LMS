"use client";

import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  Dumbbell,
  GraduationCap,
  House,
  Languages,
  LifeBuoy,
  Library,
  type LucideIcon,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { SantaHat } from "@/components/new-year/santa-hat";
import { SupportDialog } from "@/components/support/support-dialog";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Link, usePathname } from "@/i18n/navigation";
import type { UserRole } from "@/lib/supabase/database.types";
import { getNavItems, isActive, type NavIcon } from "./nav-items";

const ICONS: Record<NavIcon, LucideIcon> = {
  home: House,
  users: Users,
  student: GraduationCap,
  book: BookOpen,
  library: Library,
  clipboard: ClipboardList,
  calendar: CalendarDays,
  languages: Languages,
  dumbbell: Dumbbell,
};

export function AppSidebar({ role }: { role: UserRole }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const [support, setSupport] = useState(false);

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-3">
        {/* Room above the logo for the holiday hat. */}
        <div className="relative mt-2.5 w-fit">
          <Logo href="/dashboard" />
          <SantaHat />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {getNavItems(role).map((item) => {
                const Icon = ICONS[item.icon];
                const active = isActive(item, pathname);
                return (
                  <SidebarMenuItem key={item.key}>
                    <SidebarMenuButton asChild isActive={active} size="lg" className="rounded-xl font-semibold data-[active=true]:font-extrabold">
                      <Link href={item.href} onClick={() => setOpenMobile(false)}>
                        <Icon aria-hidden="true" />
                        <span>{t(item.key)}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      {/* Teachers can write to the platform; students ask their teacher. */}
      {role === "teacher" && (
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                onClick={() => {
                  setOpenMobile(false);
                  setSupport(true);
                }}
              >
                <LifeBuoy aria-hidden="true" />
                <span>{t("support")}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SupportDialog open={support} onOpenChange={setSupport} />
        </SidebarFooter>
      )}
    </Sidebar>
  );
}
