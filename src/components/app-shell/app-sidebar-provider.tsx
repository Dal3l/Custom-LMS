"use client";

import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { usePathname } from "@/i18n/navigation";

/** A class lesson (/classes/…/lessons/…) or a lesson shown as the student sees it (library lesson, "Preview as student"). */
const LESSON = /^\/(classes\/[^/]+\/lessons\/[^/]+|library\/[^/]+\/lessons\/[^/]+|courses\/[^/]+\/lessons\/[^/]+\/preview)/;

/**
 * The app's menu on the left. In a lesson it starts folded away, so nothing
 * distracts from the tasks; the ☰ button in the top bar opens it.
 * Elsewhere it is open as usual.
 */
export function AppSidebarProvider({ children }: { children: React.ReactNode }) {
  const inLesson = LESSON.test(usePathname());
  const [open, setOpen] = useState(true);
  const [lessonOpen, setLessonOpen] = useState(false);
  return (
    <SidebarProvider open={inLesson ? lessonOpen : open} onOpenChange={inLesson ? setLessonOpen : setOpen}>
      {children}
    </SidebarProvider>
  );
}
