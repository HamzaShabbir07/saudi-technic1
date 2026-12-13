import { useState } from "react";
import { Briefcase, ChevronDown } from "lucide-react";
import { Reveal, Pill } from "../components/Shared";
import { JOBS, RED, SLATE } from "../components/shared-data";

export default function Careers() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div className="sti-fade-page">
      <section className="relative pt-16 pb-16 overflow-hidden">
        
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <Reveal>
            <Pill><Briefcase size={14} /> Join our team</Pill>
            <h1 className="font-display font-800 text-4xl lg:text-5xl mt-5">Build your career in industrial engineering</h1>
            <p className="mt-6 text-[16px] leading-relaxed max-w-xl mx-auto" style={{ color: SLATE }}>
              We grow our own engineers and sales specialists — join a team that has kept the Kingdom's process plants running for 40 years.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 lg:px-10 pb-24">
        {JOBS.map((j, i) => (
          <Reveal key={j.title} delay={i * 100}>
            <div className="sti-card mb-5" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
              <button className="w-full flex items-center justify-between p-6 text-left" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
                <div>
                  <h3 className="font-display font-700 text-lg">{j.title}</h3>
                  <p className="text-[13px] mt-1" style={{ color: SLATE }}>{j.loc} · {j.type}</p>
                </div>
                <ChevronDown size={20} style={{ transform: openIdx === i ? "rotate(180deg)" : "none", transition: "transform 0.35s ease", color: RED }} />
              </button>

              <div style={{ maxHeight: openIdx === i ? 220 : 0, overflow: "hidden", transition: "max-height 0.4s ease" }}>
                <div className="px-6 pb-6">
                  <p className="text-[14px] leading-relaxed" style={{ color: SLATE }}>{j.desc}</p>
                  <p className="text-[13px] font-700 mt-4" style={{ color: RED }}>
                    Please send your CV to info@saudi-technic.com
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}