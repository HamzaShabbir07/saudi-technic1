import { Quote } from "lucide-react";
import { Reveal, SectionEyebrow } from "../components/Shared";
import { CLIENTS, RED_DARK } from "../components/shared-data";

export default function Clients () {
  return (
    <div className="sti-fade-page">
      <section className="pt-16 pb-14 max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <SectionEyebrow>Clients</SectionEyebrow>
          <h1 className="font-display font-800 text-4xl max-w-2xl">Trusted across Saudi Arabia and the Middle East</h1>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24 grid sm:grid-cols-2 gap-6">
        {CLIENTS.map((c, i) => (
          <Reveal key={c.name} delay={(i % 2) * 120}>
            <div className="sti-card p-8 h-full relative overflow-hidden" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
              <Quote size={36} style={{ color: "rgba(232,56,79,0.15)" }} className="absolute top-6 right-6" />
              <span className="text-[11px] font-700 px-3 py-1 rounded-full" style={{ background: "rgba(232,56,79,0.08)", color: RED_DARK }}>{c.sector}</span>
              <p className="font-display text-lg mt-5 leading-relaxed">"{c.quote}"</p>
              <p className="mt-5 font-700 text-[14px]">{c.name}</p>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}