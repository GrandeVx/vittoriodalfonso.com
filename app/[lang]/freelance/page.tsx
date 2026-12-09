import type { Metadata } from "next";
import FreelanceHome from "@/components/home/FreelanceHome";
import TopBar from "@/layouts/TopBar";
import type { Locale } from "@/i18n-config";

export const metadata: Metadata = {
  title: "Freelance Developer | Vittorio D'Alfonso",
  description:
    "Vittorio D'Alfonso develops digital products and collaborates with clients on web projects.",
};

export default async function FreelancePage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;

  return (
    <main className="min-h-dvh bg-background text-primary">
      <TopBar />
      <FreelanceHome lang={lang} />
    </main>
  );
}
