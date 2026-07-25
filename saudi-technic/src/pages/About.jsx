import { Wrench, ShieldCheck, Users, Star } from "lucide-react";
import { Reveal, Pill, SectionEyebrow, HeroBackdrop } from "../components/Shared";
import { SECTORS, RED, YELLOW, SLATE, INK } from "../components/shared-data";

export default function About() {
  const values = [
    { icon: Wrench, title: "Innovative Engineering", text: "We design solutions around real process constraints, not off-the-shelf assumptions." },
    { icon: ShieldCheck, title: "Quality Assurance", text: "Every package is tested and documented against international standards." },
    { icon: Users, title: "Superior Customer Service", text: "A single point of contact from enquiry through commissioning and beyond." },
    { icon: Star, title: "Creative Positioning", text: "We match the right product to the right process, not the other way around." },
  ];

  return (
    <div className="sti-fade-page">
      <section className="relative pt-16 pb-20 overflow-hidden">
        <HeroBackdrop />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <Reveal>
            <Pill>Since 1984</Pill>
            <h1 className="font-display font-800 text-4xl lg:text-5xl mt-5">Four decades in filtration, separation and industrial trading</h1>
            <p className="mt-6 text-[17px] leading-relaxed" style={{ color: SLATE }}>
              Founded in 1984, Saudi Technic Industries has grown into a trusted technical partner for the Kingdom's Oil, Gas, Petrochemical, Power and Water sectors — combining engineering rigour with a genuine trading network of global manufacturers.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid md:grid-cols-3 gap-6">
          {[
            { title: "Mission", text: "Deliver reliable filtration, separation and technical services that keep our clients' plants running safely and efficiently." },
            { title: "Vision", text: "To be the Kingdom's most trusted name in industrial filtration, separation and total technical solutions." },
            { title: "Quality Commitment", text: "Rigorous testing, transparent documentation, and long-term accountability on every project we deliver." },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <div className="sti-card p-8 h-full" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
                <span className="inline-block w-10 h-1.5 rounded-full mb-5" style={{ background: i === 1 ? YELLOW : RED }} />
                <h3 className="font-display font-700 text-xl mb-3">{c.title}</h3>
                <p className="text-[14px] leading-relaxed" style={{ color: SLATE }}>{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <Reveal><SectionEyebrow>Core values</SectionEyebrow></Reveal>
          <div className="grid sm:grid-cols-2 gap-6 mt-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="sti-card flex gap-5 p-7" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
                  <div className="sti-icon-wrap w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(232,56,79,0.09)" }}>
                    <v.icon size={20} style={{ color: RED }} />
                  </div>
                  <div>
                    <h4 className="font-display font-700 mb-1.5">{v.title}</h4>
                    <p className="text-[14px] leading-relaxed" style={{ color: SLATE }}>{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: INK }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <Reveal>
            <p className="text-[13px] font-700 tracking-[0.18em] uppercase mb-6 text-center" style={{ color: YELLOW }}>Sectors we serve</p>
          </Reveal>
          <div className="flex flex-wrap justify-center gap-4">
            {SECTORS.map((s, i) => (
              <Reveal key={s.name} delay={i * 70}>
                <div className="flex flex-col items-center gap-3 w-32 py-6 rounded-3xl" style={{ background: "rgba(255,255,255,0.05)" }}>
                  <s.icon size={26} style={{ color: YELLOW }} />
                  <span className="text-white text-[13px] font-600">{s.name}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}