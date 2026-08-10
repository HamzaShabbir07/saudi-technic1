import { Reveal, SectionEyebrow } from "../components/Shared";
import { AGENCIES, YELLOW_DARK, SLATE } from "../components/shared-data";

export default function Agencies() {
  return (
    <div className="sti-fade-page">
      <section className="pt-16 pb-14 max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <SectionEyebrow>Agencies</SectionEyebrow>
          <h1 className="font-display font-800 text-4xl max-w-2xl">International manufacturers we represent in Saudi Arabia</h1>
          <p className="mt-4 text-[15px] max-w-xl" style={{ color: SLATE }}>STI is the local technical and trading arm for the following global partners.</p>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {AGENCIES.map((a, i) => (
          <Reveal key={a.name} delay={(i % 3) * 100}>
            <div className="sti-card p-7 h-full" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
              <div className="flex items-center justify-between mb-5">
                <div
                  className="w-100 h-16 rounded-2xl flex items-center justify-center px-2"
                 
                >
                  <img src={a.logo} alt={a.name} className="max-w-full max-h-full object-contain" />
                </div>
                {a.origin && (
                  <span className="text-[11px] font-700 px-3 py-1 rounded-full" style={{ background: "rgba(255,197,61,0.25)", color: YELLOW_DARK }}>{a.origin}</span>
                )}
              </div>
              {/* <h3 className="font-display font-700 text-lg mb-1.5">{a.name}</h3> */}
              {a.cat && <p className="text-[13px]" style={{ color: SLATE }}>{a.cat}</p>}
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}