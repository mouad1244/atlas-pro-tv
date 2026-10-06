import Image from "next/image";
import { Reveal } from "./reveal";

const ANDROID_APPS = [
  {
    name: "Atlas Pro 9X",
    code: "5184356",
    href: "https://oub64vu7p5kxllyr.public.blob.vercel-storage.com/ATLASPRO-9X.apk",
    icon: "/assets/apps/atlas-pro-9x.webp",
    recommended: true,
  },
  {
    name: "Atlas Pro IBO",
    code: "5737282",
    href: "https://oub64vu7p5kxllyr.public.blob.vercel-storage.com/ATLASPRO-IBO.apk",
    icon: "/assets/apps/atlas-pro-ibo.png",
    recommended: false,
  },
  {
    name: "Atlas Pro APK V4",
    code: "2274149",
    href: "https://oub64vu7p5kxllyr.public.blob.vercel-storage.com/ATLASPRO-V4.apk",
    icon: "/assets/logo-ontv.png",
    recommended: false,
    brandedIcon: true,
  },
] as const;

const DESKTOP_APPS = [
  {
    name: "Atlas Pro Windows",
    href: "https://oub64vu7p5kxllyr.public.blob.vercel-storage.com/ATLASPRO-Windows.exe",
  },
  {
    name: "Atlas Pro MacOS",
    href: "https://oub64vu7p5kxllyr.public.blob.vercel-storage.com/ATLAS-PRO-Mac-OS.dmg",
  },
  {
    name: "Atlas Pro Linux",
    href: "https://oub64vu7p5kxllyr.public.blob.vercel-storage.com/ATLAS-PRO-Linux.deb",
  },
] as const;

const SMART_TV_APPS = [
  {
    name: "HOT PLAYER",
    icon: "/assets/apps/hot-player.png",
  },
  {
    name: "Ibo Pro Player",
    icon: "/assets/apps/ibo-pro-player.png",
  },
] as const;

function DownloadIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AppDownloads() {
  return (
    <section id="applications" className="relative overflow-hidden bg-ink-soft py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-50" />
      <div className="container-page relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[13px] font-semibold text-primary-light">
            Applications officielles
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-[2.4rem]">
            Application officielle Atlas Pro :{" "}
            <span className="text-gradient">APK Android</span> pour TV et appareils Android
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/55 sm:text-[16px]">
            Téléchargez la version adaptée à votre appareil. Chaque application est disponible en téléchargement direct.
          </p>
        </Reveal>

        <Reveal className="mt-12 grid gap-5 md:grid-cols-3" delay={100}>
          {ANDROID_APPS.map((app) => (
            <article
              key={app.name}
              className={`card-glass group relative flex min-h-[27rem] flex-col items-center rounded-3xl p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_60px_-32px_rgba(47,111,237,0.8)] sm:p-7 ${
                app.recommended ? "border-primary/35 bg-primary/[0.07]" : ""
              }`}
            >
              {app.recommended ? (
                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-amber/25 bg-amber/10 px-3 py-1 text-[11px] font-semibold text-amber">
                  <span aria-hidden="true">★</span> Recommandé
                </span>
              ) : null}

              <div
                className={`mt-9 flex h-36 w-36 shrink-0 items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_20px_45px_-22px_rgba(47,111,237,0.75)] transition duration-300 group-hover:scale-[1.03] sm:h-40 sm:w-40 ${
                  "brandedIcon" in app && app.brandedIcon
                    ? "bg-gradient-to-br from-[#7b14e8] via-[#6816d6] to-[#42128f] p-4"
                    : "bg-black/35"
                }`}
              >
                <Image
                  src={app.icon}
                  alt={`Icône ${app.name}`}
                  width={512}
                  height={512}
                  unoptimized
                  className={
                    "brandedIcon" in app && app.brandedIcon
                      ? "h-auto w-full object-contain"
                      : "h-full w-full object-cover"
                  }
                />
              </div>

              <h3 className="mt-6 text-lg font-semibold text-white">{app.name}</h3>
              <p className="mt-2 text-[13px] text-white/50">Code Downloader</p>
              <code className="mt-2 rounded-lg border border-white/10 bg-black/20 px-4 py-2 font-mono text-lg font-bold tracking-[0.14em] text-white">
                {app.code}
              </code>

              <a
                href={app.href}
                download
                className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-violet px-5 py-3.5 text-[13.5px] font-semibold text-white shadow-[0_15px_35px_-18px_rgba(111,164,255,0.9)] transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.99]"
              >
                <DownloadIcon className="h-4 w-4" />
                Télécharger {app.name} APK
              </a>
            </article>
          ))}
        </Reveal>

        <p className="mt-7 text-center text-[12.5px] text-white/35">
          Compatible avec Android TV, Smart TV Android, TV Box, Fire TV et appareils Android.
        </p>

        <Reveal className="mx-auto mt-24 max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-[2.4rem]">
            Application Atlas Pro : compatible <span className="text-gradient">PC et Mac</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/55 sm:text-[16px]">
            Installez Atlas Pro directement sur votre ordinateur avec la version adaptée à votre système.
          </p>
        </Reveal>

        <Reveal className="mt-12 grid gap-5 md:grid-cols-3" delay={100}>
          {DESKTOP_APPS.map((app) => (
            <article
              key={app.name}
              className="card-glass group flex min-h-[23rem] flex-col items-center rounded-3xl p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_60px_-32px_rgba(47,111,237,0.8)] sm:p-7"
            >
              <div className="mt-3 flex h-40 w-40 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white/15 bg-gradient-to-br from-[#172554] via-[#111b35] to-[#070b14] p-5 shadow-[0_20px_45px_-22px_rgba(47,111,237,0.75)] transition duration-300 group-hover:scale-[1.03]">
                <Image
                  src="/assets/logo-ontv.png"
                  alt={`Logo ${app.name}`}
                  width={512}
                  height={512}
                  unoptimized
                  className="h-auto w-full object-contain"
                />
              </div>

              <h3 className="mt-6 text-lg font-semibold text-white">{app.name}</h3>
              <a
                href={app.href}
                download
                className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-violet px-5 py-3.5 text-[13.5px] font-semibold text-white shadow-[0_15px_35px_-18px_rgba(111,164,255,0.9)] transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.99]"
              >
                <DownloadIcon className="h-4 w-4" />
                Télécharger {app.name}
              </a>
            </article>
          ))}
        </Reveal>

        <Reveal className="mx-auto mt-24 max-w-4xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-[2.4rem]">
            Application compatible Smart TV : <span className="text-gradient">Samsung, LG et Android TV</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/55 sm:text-[16px]">
            Retrouvez ces applications directement dans le store de votre Smart TV.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2" delay={100}>
          {SMART_TV_APPS.map((app) => (
            <article
              key={app.name}
              className="card-glass group flex min-h-[21rem] flex-col items-center justify-center rounded-3xl p-7 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_60px_-32px_rgba(47,111,237,0.8)]"
            >
              <div className="flex h-40 w-40 shrink-0 items-center justify-center overflow-hidden rounded-[2rem] border border-white/80 bg-white p-3 shadow-[0_20px_45px_-22px_rgba(47,111,237,0.75)] transition duration-300 group-hover:scale-[1.03] sm:h-44 sm:w-44">
                <Image
                  src={app.icon}
                  alt={`Logo ${app.name}`}
                  width={512}
                  height={512}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-white">{app.name}</h3>
              <p className="mt-2 text-[13px] text-white/45">Disponible sur le store de votre Smart TV</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
