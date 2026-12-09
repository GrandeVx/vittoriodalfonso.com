import Image from "next/image";
import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import type { Locale } from "@/i18n-config";

const bookingUrl = "https://cal.com/vittorio-d-alfonso-yqemdp/30min";
const accent = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  display: "swap",
});

const copy = {
  it: {
    hello: "Ciao, sono Vittorio.",
    headline: "Creo progetti digitali con persone curiose.",
    opening: "Scrivo codice ",
    openingAccent: "da quando ero piccolo",
    openingEnd: ", e non ho più smesso.",
    fireFeedLead: "Per un cliente ho costruito ",
    fireFeed:
      ", una piattaforma che toglie ai venditori online il lavoro più pesante: cataloghi, ordini e spedizioni su Amazon e sugli altri marketplace, gestiti da un unico posto.",
    koalaLead: "Ho seguito lo sviluppo della piattaforma di ",
    koala:
      " per le comunità energetiche, e lì ho capito che la parte difficile non era il codice, ma ",
    koalaAccent: "il mercato dell’energia",
    balanceLead:
      "Ho comprato un piccolo supercomputer per far girare l’AI in camera mia. Con un socio sto costruendo ",
    balance: ": non tutto è andato come speravamo, ma ",
    balanceAccent: "ci stiamo ancora provando",
    youtubeLead: "Racconto ",
    youtubeAccent: "tutto",
    youtubeEnd: " quello che imparo su ",
    closing:
      "Oggi, con Metrica, costruisco software per chi vuole qualcuno che parta dal problema.",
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
    opening: "I’ve been writing code ",
    openingAccent: "since I was a kid",
    openingEnd: ", and I never stopped.",
    fireFeedLead: "For a client I built ",
    fireFeed:
      ", a platform that takes the heavy lifting off online sellers: catalogs, orders and shipping across Amazon and other marketplaces, all run from one place.",
    koalaLead: "I led the development of ",
    koala:
      "’s platform for energy communities, and learned that the hard part wasn’t the code. It was ",
    koalaAccent: "the energy market",
    balanceLead:
      "I bought a small supercomputer to run AI in my bedroom. With a partner I’m building ",
    balance: ": not everything has gone the way we hoped, but ",
    balanceAccent: "we’re still trying",
    youtubeLead: "I share ",
    youtubeAccent: "everything",
    youtubeEnd: " I learn on ",
    closing:
      "Today, through Metrica, I build software for people who want someone who starts from the problem.",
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
          {content.opening}
          <em className={`${accent.className} text-[1.13em] text-primary`}>
            {content.openingAccent}
          </em>
          {content.openingEnd}
        </p>
        <p className="mt-5 text-pretty text-lg leading-[1.6] -tracking-wide md:text-[1.35rem]">
          {content.fireFeedLead}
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
        </p>
        <p className="mt-5 text-pretty text-lg leading-[1.6] -tracking-wide md:text-[1.35rem]">
          {content.koalaLead}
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
          <em className={`${accent.className} text-[1.13em] text-primary`}>
            {content.koalaAccent}
          </em>
          .
        </p>
        <p className="mt-5 text-pretty text-lg leading-[1.6] -tracking-wide md:text-[1.35rem]">
          {content.balanceLead}
          <Link
            href={`/${lang}/project/Balance`}
            className="inline-flex items-center gap-1 align-[-0.15em] font-medium leading-none text-primary hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected"
          >
            <Image
              src="/assets/freelance/balance.svg"
              alt=""
              width={24}
              height={24}
              className="size-6 rounded-md"
            />
            Balance
          </Link>
          {content.balance}
          <em className={`${accent.className} text-[1.13em] text-primary`}>
            {content.balanceAccent}
          </em>
          .
        </p>
        <p className="mt-5 text-pretty text-lg leading-[1.6] -tracking-wide md:text-[1.35rem]">
          {content.youtubeLead}
          <em className={`${accent.className} text-[1.13em] text-primary`}>
            {content.youtubeAccent}
          </em>
          {content.youtubeEnd}
          <a
            href="https://www.youtube.com/@vittodal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 align-[-0.15em] font-medium leading-none text-primary hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selected"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-md bg-[#ff0033]">
              <Image
                src="/assets/freelance/youtube.svg"
                alt=""
                width={16}
                height={16}
                className="size-4"
              />
            </span>
            YouTube
          </a>
          .
        </p>
        <p className="mt-8 text-pretty text-lg font-medium leading-[1.6] -tracking-wide text-primary md:text-[1.35rem]">
          {content.closing}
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
