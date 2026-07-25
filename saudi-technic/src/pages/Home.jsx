import { useRef } from "react";
import {
  ShieldCheck, ArrowRight, ArrowUpRight, Award, Factory, CheckCircle2,
  Users, Filter
} from "lucide-react";
import Particles from "@tsparticles/react";
import {
  Reveal, Counter, Pill, SectionEyebrow, HeroBackdrop, ParallaxScene
} from "../components/Shared";
import {
  SECTORS, EXPERTISE, CLIENTS, AGENCIES, RED, RED_DARK, YELLOW, INK, SLATE, YELLOW_DARK
} from "../components/shared-data";

// Full tsparticles options for the react wrapper (scoped to canvas)
const particlesOptions = {
  fullScreen: { enable: false },
  detectRetina: true,
  particles: {
    number: { value: 30, density: { enable: false } },
    color: { value: YELLOW },
    links: { enable: true, color: RED, distance: 160, opacity: 0.6, width: 1 },
    collisions: { enable: false },
    size: { value: { min: 2, max: 5 }, random: { enable: true, minimumValue: 2 } },
    move: { enable: true, speed: 0.8, random: true, direction: "none", outModes: { default: "out" } },
    shape: { type: ["circle", "square"] },
    opacity: { value: 1 },
  },
};

export default function Home({ setPage }) {
  const particlesRef = useRef(null);

  return (
    <div className="sti-fade-page">
      <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
        <HeroBackdrop />
        <Particles
          id="tsparticles-home"
          options={particlesOptions}
          className="absolute inset-0 z-0 pointer-events-none w-full h-full"
          init={() => {
            /* optional: register plugins or custom shapes here if needed */
          }}
          loaded={(container) => {
            particlesRef.current = container;
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <Pill><ShieldCheck size={14} /> ISO-aligned quality since 1984</Pill>
            <h1 className="font-display font-800 text-[40px] sm:text-[52px] lg:text-[58px] leading-[1.05] tracking-tight mt-5">
              Empowering{" "}
              <span style={{ background: `linear-gradient(90deg, ${RED}, ${YELLOW_DARK})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Energy
              </span>{" "}
              & Industrial Infrastructure Since 1984
            </h1>
            <p className="mt-6 text-[17px] leading-relaxed max-w-lg" style={{ color: SLATE }}>
              STI delivers technical services, trading solutions and total filtration & separation systems to Saudi Arabia's Oil, Gas, Petrochemical, Power and Water industries.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button onClick={() => setPage("Products")} className="sti-btn-primary text-white font-700 px-7 py-4 rounded-full inline-flex items-center gap-2">
                Explore Products <ArrowRight size={17} />
              </button>
              <button onClick={() => setPage("About Us")} className="sti-btn-ghost font-700 px-7 py-4 rounded-full border-2 inline-flex items-center gap-2" style={{ borderColor: INK }}>
                Our Services
              </button>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <ParallaxScene>
              <div className="relative">
                <div className="sti-card p-8 lg:p-10" style={{ background: INK, borderRadius: 32 }}>
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { icon: Award, val: 40, suf: "+", label: "Years of Excellence" },
                      { icon: Factory, val: 5, suf: "", label: "Core Sectors Served" },
                      { icon: CheckCircle2, val: 500, suf: "+", label: "Completed Projects" },
                      { icon: Users, val: 120, suf: "+", label: "Industrial Partners" },
                    ].map((s, i) => (
                      <div key={i} className="text-white">
                        <s.icon size={22} style={{ color: YELLOW }} />
                        <p className="font-display font-800 text-3xl mt-2">
                          <Counter to={s.val} suffix={s.suf} />
                        </p>
                        <p className="text-[12px] mt-1" style={{ color: "rgba(255,255,255,0.6)" }}>{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="sti-pulse absolute -bottom-6 -left-6 w-20 h-20 rounded-3xl flex items-center justify-center"
                  style={{ background: YELLOW }}
                >
                  <Filter size={30} style={{ color: INK }} />
                </div>
              </div>
            </ParallaxScene>
          </Reveal>
        </div>
      </section>

      <section className="py-8 border-y" style={{ borderColor: "rgba(24,26,32,0.07)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-wrap justify-center gap-4">
          {SECTORS.map((s, i) => (
            <Reveal key={s.name} delay={i * 60}>
              <div className="flex items-center gap-2.5 px-5 py-2.5 rounded-full" style={{ background: "white", border: "1px solid rgba(24,26,32,0.08)" }}>
                <s.icon size={17} style={{ color: RED }} />
                <span className="text-[13px] font-600">{s.name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <SectionEyebrow>Core expertise</SectionEyebrow>
            <h2 className="font-display font-700 text-3xl lg:text-4xl max-w-xl">Total solutions, engineered for demanding process environments</h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-7 mt-12">
            {EXPERTISE.map((e, i) => (
              <Reveal key={e.title} delay={i * 120}>
                <div className="sti-card p-8 h-full" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
                  <div className="sti-icon-wrap w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ background: i === 1 ? YELLOW : `linear-gradient(135deg, ${RED}, ${RED_DARK})` }}>
                    <e.icon size={24} color={i === 1 ? INK : "white"} />
                  </div>
                  <h3 className="font-display font-700 text-lg mb-2.5">{e.title}</h3>
                  <p className="text-[14px] leading-relaxed" style={{ color: SLATE }}>{e.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 overflow-hidden" style={{ background: INK }}>
        <p className="text-center text-[12px] font-700 tracking-[0.2em] uppercase mb-8" style={{ color: YELLOW }}>Trusted by leading names across the region</p>
        <div className="flex sti-marquee-track" style={{ width: "200%" }}>
          {[...CLIENTS, ...AGENCIES.slice(0, 4), ...CLIENTS].map((c, i) => (
            <div key={i} className="shrink-0 w-52 mx-4 h-20 rounded-2xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.06)" }}>
              <span className="text-white font-display font-700 text-[15px] tracking-wide">{c.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-[36px] px-8 py-14 lg:px-16 lg:py-16 text-center" style={{ background: `linear-gradient(120deg, ${RED} 0%, ${RED_DARK} 100%)` }}>
              <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full sti-blob-a opacity-20" style={{ background: YELLOW }} />
              <h2 className="font-display font-800 text-3xl lg:text-4xl text-white relative">Need a filtration solution built for your process?</h2>
              <p className="text-white/80 mt-4 max-w-xl mx-auto relative">Talk to our engineering team about datasheets, sizing and lead times.</p>
              <button onClick={() => setPage("Contact Us")} className="relative mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-full font-700 sti-shine" style={{ background: YELLOW, color: INK }}>
                Contact Us <ArrowUpRight size={17} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}