import { useState } from "react";
import { ArrowDown, ArrowUpRight, Factory, Globe2, Layers3 } from "lucide-react";
import { Reveal, SectionEyebrow } from "../components/Shared";
import { AGENCIES, INK, RED, RED_DARK, SLATE, YELLOW } from "../components/shared-data";

const partnerInfo = {
  Cleanova: {
    specialty: "Filtration & Air",
    description: "Industrial filtration solutions for process, power, marine, and HVAC applications.",
  },
  "F.R.I. Srl": {
    specialty: "Valves & Flow Control",
    description: "Valves engineered for demanding pressure, temperature, and process conditions.",
  },
  "K-FLEX": {
    specialty: "Industrial Materials",
    description: "Insulation solutions for industrial and building-services systems.",
  },
  "Goulds Pumps": {
    specialty: "Pumps & Fluid Handling",
    description: "High-efficiency pump solutions for industrial, commercial, and municipal applications.",
  },
  NMFIRE: {
    specialty: "Pumps & Fluid Handling",
    description: "Certified fire-protection pumps and systems for critical safety applications.",
  },
  NOV: {
    specialty: "Process Technology",
    description: "Mixing and agitation equipment for industrial process applications.",
  },
  "PIPEX Italia": {
    specialty: "Industrial Materials",
    description: "Seamless stainless-steel tubes and pipes for instrumentation and process systems.",
  },
  "PureAIR Filtration": {
    specialty: "Filtration & Air",
    description: "Air and gas-phase filtration for industrial environments.",
  },
  "SPX Cooling Technologies": {
    specialty: "Cooling & HVAC",
    description: "Cooling-tower technology and thermal-management solutions.",
  },
  "SPXFLOW Bran+Luebbe": {
    specialty: "Process Technology",
    description: "Process analyzers and monitoring technology for industrial applications.",
  },
  "SPXFLOW Johnson Pump": {
    specialty: "Pumps & Fluid Handling",
    description: "Industrial pumping solutions for fluid-transfer applications.",
  },
  "Tokyo Hardfacing Inc": {
    specialty: "Industrial Materials",
    description: "Wear-resistant components and hardfacing technology for extrusion equipment.",
  },
  Trosten: {
    specialty: "Cooling & HVAC",
    description: "Air-conditioning and ventilation systems for commercial and industrial facilities.",
  },
};

const specialties = [
  "All partners",
  "Filtration & Air",
  "Pumps & Fluid Handling",
  "Cooling & HVAC",
  "Valves & Flow Control",
  "Process Technology",
  "Industrial Materials",
];

export default function Agencies() {
  const [activeSpecialty, setActiveSpecialty] = useState("All partners");
  const filteredAgencies = AGENCIES.filter((agency) => {
    return activeSpecialty === "All partners" || partnerInfo[agency.name]?.specialty === activeSpecialty;
  });

  return (
    <div className="sti-fade-page">
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-12 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] border border-black/[0.06] bg-white">
            <div className="grid lg:grid-cols-[1.25fr_0.75fr]">
              <div className="relative px-7 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
                <div
                  className="pointer-events-none absolute -left-24 -top-32 h-72 w-72 rounded-full opacity-10 blur-3xl"
                  style={{ background: RED }}
                  aria-hidden="true"
                />
                <div className="relative">
                  <SectionEyebrow>Our agency network</SectionEyebrow>
                  <h1 className="font-display max-w-2xl text-4xl font-800 leading-[1.12] sm:text-5xl lg:text-[58px]" style={{ color: INK }}>
                    Global expertise.
                    <span className="block" style={{ color: RED }}>Delivered locally.</span>
                  </h1>
                  <p className="mt-5 max-w-xl text-[15px] leading-7 sm:text-base" style={{ color: SLATE }}>
                    We connect Saudi industry with specialist manufacturers from around the world—bringing trusted technology and local support together.
                  </p>
                  <a
                    href="#agency-directory"
                    className="mt-7 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-700 text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}
                  >
                    Explore our partners <ArrowDown size={16} />
                  </a>
                </div>
              </div>

              <div className="relative flex min-h-[240px] flex-col justify-between overflow-hidden px-7 py-7 sm:px-10 sm:py-9 lg:min-h-full lg:px-10 lg:py-10" style={{ background: INK }}>
                <div
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
                  style={{ background: RED }}
                  aria-hidden="true"
                />
                <div className="relative flex items-center justify-between">
                  <span className="text-[11px] font-700 uppercase tracking-[0.18em] text-white/55">Technology partners</span>
                  <Globe2 size={19} className="text-white/55" />
                </div>

                <div className="relative mt-10 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 sm:p-5">
                    <Layers3 size={20} style={{ color: YELLOW }} />
                    <p className="mt-6 font-display text-3xl font-800 text-white">{AGENCIES.length.toString().padStart(2, "0")}</p>
                    <p className="mt-1 text-xs leading-5 text-white/55">specialist manufacturers</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 sm:p-5">
                    <Factory size={20} style={{ color: "#FF7889" }} />
                    <p className="mt-6 font-display text-3xl font-800 text-white">{specialties.length - 1}</p>
                    <p className="mt-1 text-xs leading-5 text-white/55">industrial disciplines</p>
                  </div>
                </div>
                <div className="relative mt-5 flex items-center gap-2 text-xs font-600 text-white/55">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: YELLOW }} />
                  International capability. Local commitment.
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="agency-directory" className="max-w-7xl mx-auto px-6 pb-20 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <SectionEyebrow>Selected manufacturers</SectionEyebrow>
              <h2 className="font-display text-2xl font-800 sm:text-3xl" style={{ color: INK }}>
                A specialist for every challenge.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6" style={{ color: SLATE }}>
                Explore the manufacturers represented by Saudi Technic Industries.
              </p>
            </div>
            <p className="text-sm font-600" style={{ color: SLATE }}>
              Showing <span style={{ color: INK }}>{filteredAgencies.length}</span> of {AGENCIES.length} partners
            </p>
          </div>
        </Reveal>

        <div className="sti-scroll-thin -mx-6 mt-7 overflow-x-auto px-6 pb-2 lg:mx-0 lg:px-0">
          <div className="flex w-max gap-2">
            {specialties.map((specialty) => {
              const active = activeSpecialty === specialty;
              const count = specialty === "All partners"
                ? AGENCIES.length
                : AGENCIES.filter((agency) => partnerInfo[agency.name]?.specialty === specialty).length;
              return (
                <button
                  key={specialty}
                  type="button"
                  onClick={() => setActiveSpecialty(specialty)}
                  aria-pressed={active}
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-700 transition-all"
                  style={active
                    ? { background: INK, borderColor: INK, color: "white" }
                    : { background: "white", borderColor: "rgba(24,26,32,0.1)", color: SLATE }}
                >
                  {specialty}
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px]"
                    style={active
                      ? { background: "rgba(255,255,255,0.14)", color: "white" }
                      : { background: "rgba(24,26,32,0.06)", color: SLATE }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAgencies.map((agency, index) => {
            const info = partnerInfo[agency.name];
            return (
              <Reveal key={agency.name} delay={(index % 3) * 70}>
                <article className="group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-[24px] border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-28px_rgba(24,26,32,0.38)]" style={{ borderColor: "rgba(24,26,32,0.08)" }}>
                  <div className="relative flex h-[156px] items-center justify-center overflow-hidden bg-[#FFFBF5] px-8 py-7">
                    <div
                      className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-15"
                      style={{ background: RED }}
                      aria-hidden="true"
                    />
                    <img
                      src={agency.logo}
                      alt={agency.name}
                      className="relative h-[86px] w-full max-w-[240px] object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute right-4 top-4 rounded-full border border-black/[0.06] bg-white/80 px-2.5 py-1 text-[10px] font-700 tracking-wide" style={{ color: RED_DARK }}>
                      {info.specialty}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col border-t border-black/[0.05] p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-700 uppercase tracking-[0.14em]" style={{ color: SLATE }}>
                          Partner {String(AGENCIES.indexOf(agency) + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-1.5 font-display text-lg font-700 leading-snug" style={{ color: INK }}>
                          {agency.name}
                        </h3>
                      </div>
                      {agency.website ? (
                        <a
                          href={agency.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${agency.name} website`}
                          className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/[0.08] text-slate-500 transition-all duration-300 group-hover:border-[#E8384F] group-hover:bg-[#E8384F] group-hover:text-white"
                        >
                          <ArrowUpRight size={16} />
                        </a>
                      ) : (
                        <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/[0.08] text-slate-500">
                        <ArrowUpRight size={16} />
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-[13px] leading-6" style={{ color: SLATE }}>{info.description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
