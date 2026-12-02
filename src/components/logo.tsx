import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LogoMark } from "./logo-mark";

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  const t = useTranslations("common");
  const name = t("appName");
  // "LinguaRoom": the second word in the brand colour.
  const split = name.indexOf("Room");
  return (
    <Link href={href} className={cn("flex items-center gap-2 text-lg font-semibold", className)}>
      <LogoMark />
      {split > 0 ? (
        <span>
          {name.slice(0, split)}
          <span className="text-primary">{name.slice(split)}</span>
        </span>
      ) : (
        name
      )}
    </Link>
  );
}
