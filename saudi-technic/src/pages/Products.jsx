import { useState } from "react";
import { Filter, Circle } from "lucide-react";
import { Reveal, SectionEyebrow } from "../components/Shared";
import { PRODUCTS, RED, RED_DARK, YELLOW, INK, SLATE } from "../components/shared-data";

export default function Products() {
  const [filter, setFilter] = useState("All");

  const cats = [
    "All",
    "Oil & Gas",
    "Power & Energy",
    "Petrochemical & Refinery",
    "Water & Wastewater",
    "Industrial Manufacturing",
    "HVAC & Building Services",
    "Cooling Tower & Thermal Management",
    "Marine & Offshore",
    "Food & Beverage",
    "Renewable & Hydrogen",
    "Pharmaceutical & Biotech",
    "Mining & Minerals",
  ];

  const shown = filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.sector === filter);

  return (
    <div className="sti-fade-page">
      <section className="pt-16 pb-10 max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <SectionEyebrow>Products</SectionEyebrow>
          <h1 className="font-display font-800 text-4xl max-w-2xl">Filtration, separation & industrial trading equipment</h1>
          <p className="mt-4 text-[15px] max-w-xl" style={{ color: SLATE }}>Browse by industry sector.</p>
        </Reveal>

        <div className="flex flex-wrap gap-3 mt-9">
          {cats.map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-700 transition-all duration-300"
                style={
                  active
                    ? { background: `linear-gradient(135deg, ${RED}, ${RED_DARK})`, color: "white", boxShadow: "0 8px 18px -6px rgba(232,56,79,0.5)" }
                    : { background: "white", color: INK, border: "1px solid rgba(24,26,32,0.1)" }
                }
              >
                <Circle size={8} style={{ color: active ? "white" : RED, fill: active ? "white" : "transparent" }} />
                {c}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((p, i) => (
            <Reveal key={`${p.sector}-${p.name}`} delay={(i % 3) * 100}>
              <div className="sti-card overflow-hidden h-full flex flex-col" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
                <div className="h-36 relative flex items-center justify-center" style={{ background: `linear-gradient(135deg, rgba(232,56,79,0.1), rgba(255,197,61,0.15))` }}>
                  <Filter size={40} style={{ color: RED }} />
                  <span className="absolute top-3 right-3 text-[11px] font-700 px-3 py-1 rounded-full" style={{ background: YELLOW, color: INK }}>{p.sector}</span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[11px] font-700 uppercase tracking-wide" style={{ color: RED_DARK }}>{p.tag}</span>
                  <h3 className="font-display font-700 text-[15px] mt-1.5 mb-2 leading-snug">{p.name}</h3>
                  <p className="text-[13px] flex-1" style={{ color: SLATE }}>{p.spec}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}