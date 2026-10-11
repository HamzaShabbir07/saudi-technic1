import { ArrowDownRight, Building2, Globe2 } from "lucide-react";
import { Reveal, SectionEyebrow } from "../components/Shared";
import { CLIENTS, INK, RED, RED_DARK, SLATE, YELLOW } from "../components/shared-data";

export default function Clients() {
  return (
    <div className="sti-fade-page">
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-12">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[32px] px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14"
            style={{ background: INK }}
          >
            <div
              className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full opacity-25 blur-3xl"
              style={{ background: RED }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-48 right-44 h-72 w-72 rounded-full opacity-10 blur-3xl"
              style={{ background: YELLOW }}
              aria-hidden="true"
            />

            <div className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-600 text-white/80">
                  <span className="h-2 w-2 rounded-full" style={{ background: YELLOW }} />
                  Trusted across Saudi Arabia
                </div>
                <h1 className="font-display max-w-xl text-4xl font-800 leading-tight text-white sm:text-5xl">
                  Partnerships built on performance.
                </h1>
                <p className="mt-5 max-w-xl text-[15px] leading-7 text-white/65 sm:text-base">
                  Proud to support leading organizations across energy, industry, utilities, and infrastructure.
                </p>
                <a
                  href="#client-list"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-700 text-white transition-colors hover:text-[#FFC53D]"
                >
                  Meet our clients <ArrowDownRight size={17} />
                </a>
              </div>

              <div className="flex items-center gap-4 self-end rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 sm:px-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: "rgba(232,56,79,0.18)" }}>
                  <Building2 size={23} style={{ color: "#FF7889" }} />
                </div>
                <div>
                  <p className="font-display text-2xl font-800 text-white">{CLIENTS.length}</p>
                  <p className="mt-0.5 text-xs font-600 text-white/55">organizations we serve</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="client-list" className="max-w-7xl mx-auto px-6 lg:px-10 pb-20">
        <Reveal>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Our clients</SectionEyebrow>
              <h2 className="font-display text-2xl font-800 sm:text-3xl" style={{ color: INK }}>
                Trusted names. Shared progress.
              </h2>
            </div>
            <p className="inline-flex items-center gap-2 text-sm" style={{ color: SLATE }}>
              <Globe2 size={16} style={{ color: RED }} />
              Across the Kingdom and beyond
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {CLIENTS.map((client, index) => (
            <Reveal key={client.name} delay={(index % 4) * 60}>
              <article
                className="group relative flex h-full min-h-[164px] flex-col justify-between overflow-hidden rounded-2xl border bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-22px_rgba(24,26,32,0.28)] sm:min-h-[184px] sm:rounded-3xl sm:p-5"
                style={{ borderColor: "rgba(24,26,32,0.08)" }}
              >
                <span
                  className="absolute left-5 right-5 top-0 h-[3px] origin-left scale-x-0 rounded-b-full transition-transform duration-300 group-hover:scale-x-100"
                  style={{ background: `linear-gradient(90deg, ${RED}, ${YELLOW})` }}
                  aria-hidden="true"
                />
                <div className="flex min-h-[98px] items-center justify-center rounded-xl bg-[#FFFBF5] px-3 py-4 sm:min-h-[112px] sm:rounded-2xl sm:px-5">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="h-[68px] w-full max-w-[220px] object-contain transition-transform duration-300 group-hover:scale-[1.04] sm:h-[82px]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-1 pt-4">
                  <h3 className="text-[12px] font-700 leading-snug sm:text-sm" style={{ color: INK }}>
                    {client.name}
                  </h3>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full opacity-50 transition-opacity group-hover:opacity-100" style={{ background: RED }} aria-hidden="true" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-black/[0.06] bg-white/70 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="font-display text-base font-700 sm:text-lg" style={{ color: INK }}>
              Focused on long-term partnerships and dependable support.
            </p>
            <span className="inline-flex items-center gap-2 text-xs font-700 uppercase tracking-[0.12em]" style={{ color: RED_DARK }}>
              Saudi Technic Industries
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: YELLOW }} />
            </span>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
