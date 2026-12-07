import { BookOpenCheck, ChevronDown, GraduationCap, MonitorPlay, Sparkles } from "lucide-react";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PlanCards } from "@/components/billing/plan-cards";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo } from "@/components/logo";
import { LogoMark } from "@/components/logo-mark";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

// The home page: what the platform does, shown with real screens of it.
// The pictures live in public/landing (screens of a library lesson).

const PINK = "bg-[#ff5c86] text-white shadow-[0_12px_24px_-10px_#ff5c86] hover:bg-[#f2466f]";
const CTA = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-base font-extrabold transition-colors";

const FEATURES = [
  { key: "lesson", Icon: MonitorPlay },
  { key: "student", Icon: BookOpenCheck },
  { key: "words", Icon: GraduationCap },
  { key: "ai", Icon: Sparkles },
] as const;

const LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
const FAQ = ["languages", "own", "students", "trial", "pay", "devices"] as const;

export default async function LandingPage({ params }: PageProps<"/[locale]">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("landing");
  const user = await getUser();
  const start = user ? { href: "/dashboard", label: t("openApp") } : { href: "/signup", label: t("cta") };

  return (
    <div className="force-light flex min-h-svh flex-col overflow-x-clip bg-[#fff8f2] text-[#1f2335]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Logo />
        <nav className="flex items-center gap-1 sm:gap-5">
          <a href="#features" className="hidden text-sm font-bold text-[#4b5068] hover:text-[#1f2335] md:inline">
            {t("navFeatures")}
          </a>
          <a href="#pricing" className="hidden text-sm font-bold text-[#4b5068] hover:text-[#1f2335] md:inline">
            {t("navPricing")}
          </a>
          <a href="#faq" className="hidden text-sm font-bold text-[#4b5068] hover:text-[#1f2335] md:inline">
            {t("navFaq")}
          </a>
          <LanguageSwitcher signedIn={Boolean(user)} />
          {!user && (
            <Link href="/login" className="px-2 text-sm font-bold text-[#4b5068] hover:text-[#1f2335]">
              {t("login")}
            </Link>
          )}
          <Link href={start.href} className={cn(CTA, PINK, "hidden px-5 py-2.5 text-sm sm:inline-flex")}>
            {user ? t("openApp") : t("ctaShort")}
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-[1.12fr_1fr] lg:pt-14 lg:pb-24">
          <div className="flex min-w-0 flex-col items-start gap-6">
            <h1 className="text-[2.6rem] leading-[1.05] font-black tracking-tight text-balance sm:text-6xl">
              {t.rich("heroTitle", {
                em: (chunks) => (
                  <em className="relative whitespace-nowrap text-[#ff5c86] not-italic">
                    {chunks}
                    <svg className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M2 8 C50 2 120 2 198 7" stroke="#ff5c86" strokeWidth="5" fill="none" strokeLinecap="round" />
                    </svg>
                  </em>
                ),
              })}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[#4b5068] sm:text-xl">{t("heroText")}</p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link href={start.href} className={cn(CTA, PINK)}>
                {start.label}
              </Link>
              <a href="#features" className={cn(CTA, "border-2 border-[#1f2335] hover:bg-white")}>
                {t("howItWorks")}
              </a>
            </div>
            <p className="text-sm text-[#4b5068]">{t("noCard")}</p>
            <dl className="mt-2 flex flex-wrap gap-x-8 gap-y-3">
              {(["lessons", "levels", "types"] as const).map((k) => (
                <div key={k} className="flex flex-col-reverse">
                  <dt className="text-sm text-[#4b5068]">{t(`stat.${k}.label`)}</dt>
                  <dd className="text-3xl font-black">{t(`stat.${k}.value`)}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Screens: the teacher's lesson, the student's word trainer, the mascot. */}
          <div className="relative mx-auto w-full max-w-[640px] pt-10 pb-16 lg:pt-8">
            <BrowserFrame className="-rotate-2">
              <Image src="/landing/lesson.webp" alt={t("altLesson")} width={1600} height={1231} priority sizes="(min-width: 1024px) 640px, 100vw" />
            </BrowserFrame>
            <PhoneFrame className="absolute right-0 -bottom-2 w-[34%] rotate-[4deg] sm:-right-4">
              <Image src="/landing/trainer.webp" alt={t("altTrainer")} width={560} height={598} sizes="220px" />
            </PhoneFrame>
            <div className="absolute -top-2 left-0 flex -rotate-3 items-center gap-3 rounded-3xl bg-white py-2.5 pr-5 pl-2.5 text-sm font-extrabold shadow-[0_20px_40px_-18px_rgba(31,35,53,.45)] sm:-left-8 sm:text-base">
              <LogoMark className="size-11" />
              {t("mascotSays")}
            </div>
          </div>
        </section>

        {/* What's inside, in one line */}
        <section className="bg-[#1f2335] px-4 py-5 text-white">
          <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-2 text-base font-extrabold">
            {FEATURES.map(({ key }) => (
              <li key={key} className="before:mr-2 before:text-[#ff8fab] before:content-['✦']">
                {t(`features.${key}.short`)}
              </li>
            ))}
          </ul>
        </section>

        {/* Features, each with a real screen */}
        <section id="features" className="mx-auto flex w-full max-w-6xl scroll-mt-6 flex-col gap-20 px-4 py-20 sm:px-6 sm:py-28">
          <SectionTitle title={t("featuresTitle")} text={t("featuresText")} />
          {FEATURES.map(({ key, Icon }, i) => (
            <article key={key} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={cn("flex flex-col gap-4", i % 2 === 1 && "lg:order-2")}>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-[#ffe3ea] text-[#ff5c86]">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="text-3xl font-black tracking-tight text-balance sm:text-4xl">{t(`features.${key}.title`)}</h3>
                <p className="text-lg leading-relaxed text-[#4b5068]">{t(`features.${key}.text`)}</p>
                <ul className="flex flex-col gap-2">
                  {(["p1", "p2", "p3"] as const).map((p) => (
                    <li key={p} className="flex gap-2 text-base font-semibold">
                      <span className="text-[#ff5c86]" aria-hidden="true">
                        ✓
                      </span>
                      {t(`features.${key}.${p}`)}
                    </li>
                  ))}
                </ul>
              </div>
              <FeatureScreens which={key} alt={t(`features.${key}.title`)} />
            </article>
          ))}
        </section>

        {/* Ready courses */}
        <section className="bg-white px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-10">
            <SectionTitle title={t("coursesTitle")} text={t("coursesText")} />
            <ul className="grid w-full grid-cols-2 gap-4 sm:grid-cols-5">
              {LEVELS.map((level, i) => (
                <li
                  key={level}
                  className={cn(
                    "flex aspect-[4/3] flex-col justify-between rounded-3xl p-5 last:col-span-2 last:aspect-auto last:gap-6 sm:last:col-span-1 sm:last:aspect-[4/3]",
                    ["bg-[#e3f6ec]", "bg-[#e6ecff]", "bg-[#fff1cf]", "bg-[#ffe3ea]", "bg-[#efe6ff]"][i],
                  )}
                >
                  <span className="text-4xl font-black">{level}</span>
                  <span className="text-sm font-bold text-[#4b5068]">{t(`courseLevel.${level}`)}</span>
                </li>
              ))}
            </ul>
            <p className="max-w-2xl text-center text-[#4b5068]">{t("coursesOwn")}</p>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto flex w-full max-w-6xl scroll-mt-6 flex-col gap-8 px-4 py-20 sm:px-6 sm:py-24">
          <SectionTitle title={t("pricingTitle")} text={t("pricingText")} />
          <PlanCards />
          {!user && (
            <div className="flex justify-center">
              <Link href="/signup" className={cn(CTA, PINK)}>
                {t("cta")}
              </Link>
            </div>
          )}
        </section>

        {/* Questions */}
        <section id="faq" className="mx-auto flex w-full max-w-3xl scroll-mt-6 flex-col gap-8 px-4 pb-20 sm:px-6 sm:pb-24">
          <SectionTitle title={t("faqTitle")} />
          <div className="flex flex-col gap-3">
            {FAQ.map((q) => (
              <details key={q} className="group rounded-2xl bg-white p-5 shadow-sm open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                  {t(`faq.${q}.q`)}
                  <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-[#4b5068]">{t(`faq.${q}.a`)}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Last call */}
        <section className="px-4 pb-20 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 rounded-[2rem] bg-[#1f2335] px-6 py-14 text-center text-white sm:py-16">
            <LogoMark className="size-16" />
            <h2 className="max-w-2xl text-3xl font-black tracking-tight text-balance sm:text-5xl">{t("finalTitle")}</h2>
            <p className="max-w-xl text-lg text-[#c9cbe6]">{t("finalText")}</p>
            <Link href={start.href} className={cn(CTA, PINK)}>
              {start.label}
            </Link>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 pb-8 text-sm text-[#4b5068] sm:px-6">
        <Logo />
        <span>{t("footer", { year: new Date().getFullYear() })}</span>
      </footer>
    </div>
  );
}

function SectionTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <h2 className="text-3xl font-black tracking-tight text-balance sm:text-5xl">{title}</h2>
      {text && <p className="max-w-2xl text-lg text-[#4b5068] text-balance">{text}</p>}
    </div>
  );
}

function BrowserFrame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-30px_rgba(31,35,53,.45),0_0_0_1px_rgba(31,35,53,.08)] [&_img]:block [&_img]:h-auto [&_img]:w-full",
        className,
      )}
    >
      <div className="flex h-7 items-center gap-1.5 bg-[#eef0f6] px-3" aria-hidden="true">
        <i className="size-2.5 rounded-full bg-[#d5d8e3]" />
        <i className="size-2.5 rounded-full bg-[#d5d8e3]" />
        <i className="size-2.5 rounded-full bg-[#d5d8e3]" />
      </div>
      {children}
    </div>
  );
}

function PhoneFrame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[2rem] bg-[#1f2335] p-1.5 shadow-[0_40px_80px_-30px_rgba(31,35,53,.55)] [&_img]:block [&_img]:h-auto [&_img]:w-full [&_img]:rounded-[1.6rem]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** The screens next to each feature. */
function FeatureScreens({ which, alt }: { which: (typeof FEATURES)[number]["key"]; alt: string }) {
  if (which === "lesson")
    return (
      <BrowserFrame>
        <Image src="/landing/lesson.webp" alt={alt} width={1600} height={1231} sizes="(min-width: 1024px) 560px, 100vw" />
      </BrowserFrame>
    );
  if (which === "student")
    return (
      <div className="mx-auto w-[min(300px,80%)]">
        <PhoneFrame>
          <Image src="/landing/student-lesson.webp" alt={alt} width={560} height={953} sizes="300px" />
        </PhoneFrame>
      </div>
    );
  if (which === "words")
    return (
      <div className="mx-auto flex w-full max-w-[520px] items-start justify-center gap-5">
        <PhoneFrame className="w-1/2">
          <Image src="/landing/dictionary.webp" alt={alt} width={480} height={1095} sizes="260px" />
        </PhoneFrame>
        <PhoneFrame className="mt-16 w-1/2">
          <Image src="/landing/trainer.webp" alt="" width={560} height={598} sizes="260px" />
        </PhoneFrame>
      </div>
    );
  return (
    <div className="mx-auto w-full max-w-[460px] overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(31,35,53,.45),0_0_0_1px_rgba(31,35,53,.08)] [&_img]:block [&_img]:h-auto [&_img]:w-full">
      <Image src="/landing/ai.webp" alt={alt} width={900} height={1338} sizes="460px" />
    </div>
  );
}
