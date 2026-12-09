import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n-config";

const bookingUrl = "https://cal.com/vittorio-d-alfonso-yqemdp/30min";

const copy = {
  it: {
    hello: "Ciao, sono Vittorio.",
    headline: "Creo progetti digitali con persone curiose.",
    intro:
      "Sono Vittorio, sviluppatore full-stack. Sto completando la laurea in Informatica all’Università di Salerno. Con Metrica lavoro da remoto, aperto anche a clienti internazionali, come consulente continuativo o seguendo i progetti dei clienti nel tempo.",
    fireFeed:
      " di Connecteed ho progettato una pipeline ETL che integra le API di Amazon nella piattaforma. Per ",
    koala:
      " ho curato la parte tecnica di una piattaforma B2C per le comunità energetiche rinnovabili. Con un socio designer sviluppo ",
    balance: ", un’app per gestire le spese personali.",
    approach:
      "Prima di scrivere codice cerco di capire come funziona il tuo business: per Koala ho studiato il mercato energetico, non solo l’architettura. Uso l’AI ogni giorno, anche con modelli che faccio girare in locale, per costruire più velocemente. E racconto quello che costruisco su YouTube.",
    bookingLabel: "Lavoriamo insieme",
    bookingTitle: "Parliamone.",
    bookingDescription:
      "30 minuti per capire cosa stai costruendo e se posso aiutarti.",
    bookingField: "Call conoscitiva · 30 min",
    bookingAction: "Raccontami il tuo progetto",
    emailLink: "Preferisci scrivere?",
    social: "Profili social",
  },
  en: {
    hello: "Hey, I’m Vittorio.",
    headline: "I build cool digital projects with curious people.",
    intro:
      "I’m Vittorio, a full-stack developer finishing my Computer Science degree at the University of Salerno. Through Metrica I work fully remote and I’m open to international clients, either as an ongoing consultant or by taking care of a client’s projects over time.",
    fireFeed:
      " I designed an ETL pipeline that brings Amazon’s APIs into the platform. For ",
    koala:
      " I led the technical side of a B2C platform for renewable energy communities. With a designer partner I’m building ",
    balance: ", a personal finance app.",
    approach:
      "Before I write any code, I try to understand how your business actually works. At Koala I studied the energy market, not just the architecture. I use AI every day, including models I run locally, to build faster. And I share what I build on YouTube.",
    bookingLabel: "Let’s work together",
    bookingTitle: "Let’s talk.",
    bookingDescription:
      "30 minutes to understand what you’re building and whether I can help.",
    bookingField: "Intro call · 30 min",
    bookingAction: "Tell me about your project",
    emailLink: "Prefer email?",
    social: "Social profiles",
  },
} as const;

const socialLinks = [
  {
    label: "YouTube",
    handle: "@vittodal",
    href: "https://www.youtube.com/@vittodal",
    icon: "youtube",
    iconClass: "bg-[#ff0033]",
  },
  {
    label: "Instagram",
    handle: "@vittodalfo",
    href: "https://instagram.com/vittodalfo",
    icon: "instagram",
    iconClass: "bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5]",
  },
  {
    label: "X",
    handle: "@vittoIam",
    href: "https://twitter.com/vittoIam",
    icon: "x",
    iconClass: "bg-black",
  },
  {
    label: "GitHub",
    handle: "GrandeVx",
    href: "https://github.com/GrandeVx",
    icon: "github",
    iconClass: "bg-[#24292f]",
  },
];

export default function FreelanceHome({ lang }: { lang: Locale }) {
  const content = copy[lang];
  const emailUrl = `mailto:v.dalfonso@metrica.dev?subject=${encodeURIComponent(lang === "it" ? "Parliamo del tuo progetto" : "Let's talk about your project")}`;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[680px] flex-col items-center px-5 py-28 text-center md:px-8 md:pt-36">
      <header className="w-full">
        <p className="mb-6 text-sm text-muted">{content.hello}</p>
        <h1 className="page-display-title text-balance text-[clamp(2.7rem,5vw,4.5rem)] leading-[1.04]">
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
              aria-label={`${social.label} ${social.handle}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-3 text-sm transition-colors hover:bg-primary hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected"
            >
              <span
                className={`inline-flex size-6 shrink-0 items-center justify-center rounded-full ${social.iconClass}`}
              >
                <Image
                  src={`/assets/freelance/${social.icon}.svg`}
                  alt=""
                  width={15}
                  height={15}
                  className="size-[15px]"
                />
              </span>
              <span className="font-medium">{social.handle}</span>
            </a>
          ))}
        </nav>
      </header>
      <section
        className="mt-16 max-w-[600px] text-muted"
        aria-label={lang === "it" ? "Su di me" : "About me"}
      >
        <p className="text-pretty text-lg leading-[1.6] -tracking-wide md:text-[1.35rem]">
          {content.intro}
        </p>
        <p className="mt-6 text-pretty text-lg leading-[1.6] -tracking-wide md:text-[1.35rem]">
          {lang === "it" ? "Per " : "For Connecteed’s "}
          <a
            href="https://fire-feed.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 align-[-0.15em] font-medium leading-none text-primary hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-md bg-[#082c1d]">
              <Image
                src="/assets/freelance/firefeed.svg"
                alt=""
                width={17}
                height={17}
                className="size-[17px] object-contain"
              />
            </span>
            FireFeed
          </a>
          {content.fireFeed}
          <a
            href="https://koala.it"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 align-[-0.15em] font-medium leading-none text-primary hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-md bg-[#e6f4e7]">
              <Image
                src="/assets/freelance/koala.svg"
                alt=""
                width={20}
                height={20}
                className="size-5 object-contain"
              />
            </span>
            Koala
          </a>
          {content.koala}
          <Link
            href={`/${lang}/project/Balance`}
            className="inline-flex items-center gap-1 align-[-0.15em] font-medium leading-none text-primary hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-md bg-[#0d6dfd]">
              <Image
                src="/assets/freelance/balance.png"
                alt=""
                width={20}
                height={20}
                className="size-5 object-contain"
              />
            </span>
            Balance
          </Link>
          {content.balance}
        </p>
        <p className="mt-6 text-pretty text-lg leading-[1.6] -tracking-wide md:text-[1.35rem]">
          {content.approach}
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
          <div className="mt-7 flex flex-col gap-2 lg:flex-row">
            <span className="flex min-h-[52px] flex-1 items-center rounded-xl bg-background px-4 text-sm text-muted">
              {content.bookingField}
            </span>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-primary px-5 text-sm font-medium text-background transition-colors hover:bg-selected hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected"
            >
              {content.bookingAction}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <a
            href={emailUrl}
            className="mt-5 inline-block text-xs text-muted underline underline-offset-4 hover:text-primary"
          >
            {content.emailLink}
          </a>
        </div>
      </section>
    </div>
  );
}
