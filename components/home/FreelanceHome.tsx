import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n-config";
import HomeVariantSwitch from "./HomeVariantSwitch";

const bookingUrl = process.env.NEXT_PUBLIC_CAL_URL;

const copy = {
  it: {
    hello: "Ciao, sono Vittorio.",
    headline: "Creo progetti digitali con persone curiose.",
    story:
      "Sono uno sviluppatore creativo autodidatta. Lavoro con chi vuole trasformare un’idea in un prodotto web: dal primo confronto a un’interfaccia funzionante, con attenzione sia all’esperienza sia al codice. Tra i lavori per i clienti coltivo progetti personali e studio l’intelligenza artificiale. Mi piace collaborare con persone che hanno domande difficili, idee chiare o anche solo un’intuizione da mettere alla prova.",
    workLead: "Alcuni progetti a cui ho lavorato:",
    workLink: "Vedi tutti i lavori",
    bookingLabel: "Lavoriamo insieme",
    bookingTitle: "Facciamo due chiacchiere.",
    bookingDescription:
      "Raccontami la tua idea e vediamo se posso aiutarti a realizzarla.",
    bookingField: "Una prima conversazione, senza impegno",
    bookingAction: "Scegli un orario",
    emailAction: "Scrivimi per fissare una call",
    emailLink: "Preferisci scrivere?",
    social: "Profili social",
  },
  en: {
    hello: "Hey, I’m Vittorio.",
    headline: "I build cool digital projects with curious people.",
    story:
      "I’m a self-taught creative developer. I work with people who want to turn an idea into a web product: from the first conversation to a working interface, with care for both the experience and the code. Between client work, I build personal projects and study artificial intelligence. I enjoy working with people who have hard questions, clear ideas, or just a hunch worth exploring.",
    workLead: "A few things I’ve worked on:",
    workLink: "See all work",
    bookingLabel: "Let’s work together",
    bookingTitle: "Let’s talk.",
    bookingDescription:
      "Tell me what you have in mind and we’ll see if I can help bring it to life.",
    bookingField: "A first conversation, no commitment",
    bookingAction: "Pick a time",
    emailAction: "Email me to set up a call",
    emailLink: "Prefer email?",
    social: "Social profiles",
  },
} as const;

const socialLinks = [
  {
    label: "Instagram",
    handle: "@vittodalfo",
    href: "https://instagram.com/vittodalfo",
  },
  { label: "X", handle: "@vittoIam", href: "https://twitter.com/vittoIam" },
  { label: "GitHub", handle: "GrandeVx", href: "https://github.com/GrandeVx" },
];

export default function FreelanceHome({ lang }: { lang: Locale }) {
  const content = copy[lang];
  const emailUrl = `mailto:v.dalfonso@metrica.dev?subject=${encodeURIComponent(lang === "it" ? "Parliamo del tuo progetto" : "Let's talk about your project")}`;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[760px] flex-col items-center px-5 pb-28 pt-24 text-center md:px-8 md:pt-28">
      <HomeVariantSwitch lang={lang} variant="freelance" />
      <header className="mt-8 w-full">
        <p className="mb-6 text-sm text-muted">{content.hello}</p>
        <h1 className="page-display-title text-balance text-[clamp(2.7rem,6.3vw,5.25rem)] leading-[1.04]">
          {content.headline}
        </h1>
        <nav
          className="mt-8 flex flex-wrap justify-center gap-2"
          aria-label={content.social}
        >
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-4 text-sm transition-colors hover:bg-primary hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected"
            >
              <span className="font-medium">{social.label}</span>
              <span className="opacity-65">{social.handle}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </header>
      <section
        className="mt-20 max-w-[620px]"
        aria-label={lang === "it" ? "Su di me" : "About me"}
      >
        <p className="text-pretty text-lg leading-[1.6] -tracking-wide md:text-[1.35rem]">
          {content.story}
        </p>
        <p className="mt-6 text-sm leading-7 text-muted">
          {content.workLead}{" "}
          <Link
            href={`/${lang}/work/Connecteed`}
            className="decoration-primary/30 text-primary underline underline-offset-4 hover:text-selected"
          >
            Connecteed
          </Link>
          {", "}
          <Link
            href={`/${lang}/work/Luxr`}
            className="decoration-primary/30 text-primary underline underline-offset-4 hover:text-selected"
          >
            Luxr
          </Link>
          {" · "}
          <Link
            href={`/${lang}/work`}
            className="decoration-primary/30 text-primary underline underline-offset-4 hover:text-selected"
          >
            {content.workLink} ↗
          </Link>
        </p>
      </section>
      <section
        className="mt-20 w-full max-w-[520px] overflow-hidden rounded-3xl bg-surface text-left"
        aria-labelledby="booking-title"
      >
        <div className="border-primary/10 flex items-center gap-4 border-b px-6 py-5">
          <Image
            src="/assets/about/main2.webp"
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-medium">Vittorio D&apos;Alfonso</p>
            <p className="text-xs text-muted">Creative developer</p>
          </div>
          <span className="ml-auto text-xs text-muted" aria-hidden="true">
            ↗
          </span>
        </div>
        <div className="p-6 md:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
            {content.bookingLabel}
          </p>
          <h2
            id="booking-title"
            className="page-display-title mt-3 text-4xl leading-tight md:text-5xl"
          >
            {content.bookingTitle}
          </h2>
          <p className="mt-3 max-w-[400px] text-sm leading-6 text-muted">
            {content.bookingDescription}
          </p>
          <div className="lg:flex-row mt-7 flex flex-col gap-2">
            <span className="flex min-h-[52px] flex-1 items-center rounded-xl bg-background px-4 text-sm text-muted">
              {content.bookingField}
            </span>
            <a
              href={bookingUrl || emailUrl}
              target={bookingUrl ? "_blank" : undefined}
              rel={bookingUrl ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-primary px-5 text-sm font-medium text-background transition-colors hover:bg-selected hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected"
            >
              {bookingUrl ? content.bookingAction : content.emailAction}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          {bookingUrl && (
            <a
              href={emailUrl}
              className="mt-5 inline-block text-xs text-muted underline underline-offset-4 hover:text-primary"
            >
              {content.emailLink}
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
