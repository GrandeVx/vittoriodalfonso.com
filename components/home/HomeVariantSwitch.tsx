import Link from "next/link";
import type { Locale } from "@/i18n-config";

export default function HomeVariantSwitch({
  lang,
  variant,
}: {
  lang: Locale;
  variant: "classic" | "freelance";
}) {
  const labels =
    lang === "it" ? ["Originale", "Freelance"] : ["Original", "Freelance"];

  return (
    <nav
      aria-label={lang === "it" ? "Versione della home" : "Homepage version"}
      className="border-primary/10 mb-8 inline-flex w-fit rounded-full border bg-surface p-1 text-xs"
    >
      {(["classic", "freelance"] as const).map((option, index) => (
        <Link
          key={option}
          href={option === "classic" ? `/${lang}` : `/${lang}?view=freelance`}
          aria-current={variant === option ? "page" : undefined}
          className={`rounded-full px-3 py-1.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected ${variant === option ? "bg-primary text-background" : "text-muted hover:text-primary"}`}
        >
          {labels[index]}
        </Link>
      ))}
    </nav>
  );
}
