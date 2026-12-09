import TopBar from "@/layouts/TopBar";
import { Locale } from "i18n-config";
import { getDictionary } from "@/get-dictionary";
import PortfolioIntroduction from "@/components/home/PortfolioIntroduction";
import FreelanceHome from "@/components/home/FreelanceHome";
import HomeVariantSwitch from "@/components/home/HomeVariantSwitch";

export default async function Home({
  params,
  searchParams,
}: {
  params: Promise<{ lang: Locale }>;
  searchParams: Promise<{ view?: string }>;
}) {
  const { lang } = await params;
  const { view } = await searchParams;
  const dictionary = await getDictionary(lang);

  if (view === "freelance") {
    return (
      <main className="min-h-dvh bg-background text-primary">
        <TopBar />
        <FreelanceHome lang={lang} />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-16 first-line:text-foreground md:gap-0 xl:flex-row xl:items-start">
      <section className="w-[92%] md:h-[4%] md:w-[90%] lg:w-[95%] xl:h-full xl:w-[50%]">
        <TopBar />
      </section>
      <div className="flex h-full w-[92%] flex-col gap-3 pb-16 pt-20 selection:bg-orange-400/30 selection:text-selected md:w-[90%] md:pr-[15%] md:pt-16 lg:pl-[23%] lg:pr-[15%] xl:px-[12%]">
        <HomeVariantSwitch lang={lang} variant="classic" />
        <PortfolioIntroduction
          lang={lang}
          copy={dictionary.home}
          labels={{
            work: dictionary.menu.work,
            projects: dictionary.menu.projects,
            journey: dictionary.menu.journey,
            about: dictionary.menu.about,
          }}
        />
      </div>
    </main>
  );
}
