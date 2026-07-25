import { useState } from "react";
import { ArrowRight, X, CheckCircle2, Filter } from "lucide-react";
import { Reveal, SectionEyebrow } from "../components/Shared";
import { PRODUCTS, RED, RED_DARK, YELLOW, INK, SLATE } from "../components/shared-data";

export default function Products() {
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const cats = ["All", "Filtration", "Separation", "Trading"];
  const shown = filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.tag === filter);

  return (
    <div className="sti-fade-page">
      <section className="pt-16 pb-10 max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <SectionEyebrow>Products</SectionEyebrow>
          <h1 className="font-display font-800 text-4xl max-w-2xl">Filtration, separation & industrial trading equipment</h1>
          <p className="mt-4 text-[15px] max-w-xl" style={{ color: SLATE }}>Browse a snapshot of our catalogue by category, or request a full datasheet for any system.</p>
        </Reveal>

        <div className="flex flex-wrap gap-3 mt-9">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className="px-5 py-2.5 rounded-full text-[13px] font-700 transition-all duration-300"
              style={
                filter === c
                  ? { background: `linear-gradient(135deg, ${RED}, ${RED_DARK})`, color: "white", boxShadow: "0 8px 18px -6px rgba(232,56,79,0.5)" }
                  : { background: "white", color: INK, border: "1px solid rgba(24,26,32,0.1)" }
              }
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 100}>
              <div className="sti-card overflow-hidden h-full flex flex-col" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
                <div className="h-36 relative flex items-center justify-center" style={{ background: `linear-gradient(135deg, rgba(232,56,79,0.1), rgba(255,197,61,0.15))` }}>
                  <Filter size={40} style={{ color: RED }} />
                  <span className="absolute top-3 right-3 text-[11px] font-700 px-3 py-1 rounded-full" style={{ background: YELLOW, color: INK }}>{p.sector}</span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[11px] font-700 uppercase tracking-wide" style={{ color: RED_DARK }}>{p.tag}</span>
                  <h3 className="font-display font-700 text-[15px] mt-1.5 mb-2 leading-snug">{p.name}</h3>
                  <p className="text-[13px] flex-1" style={{ color: SLATE }}>{p.spec}</p>
                  <button onClick={() => setModal(p)} className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-700" style={{ color: RED }}>
                    Request Datasheet / Quote <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {modal && <QuoteModal product={modal} onClose={() => setModal(null)} />}
    </div>
  );
}

function QuoteModal({ product, onClose }) {
  const [sent, setSent] = useState(false);

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-6" style={{ background: "rgba(24,26,32,0.55)" }} onClick={onClose}>
      <div className="sti-fade-page w-full max-w-md rounded-[28px] p-8 relative" style={{ background: "white" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-5 right-5 p-1.5 rounded-full sti-btn-ghost"><X size={20} /></button>

        {!sent ? (
          <>
            <span className="text-[11px] font-700 uppercase tracking-wide" style={{ color: RED_DARK }}>{product.tag}</span>
            <h3 className="font-display font-700 text-xl mt-1 mb-5">{product.name}</h3>
            <div className="space-y-3">
              <input className="w-full px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Full name" />
              <input className="w-full px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Work email" />
              <input className="w-full px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Company" />
              <button onClick={() => setSent(true)} className="sti-btn-primary w-full text-white font-700 py-3.5 rounded-2xl mt-2">Send Request</button>
            </div>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4" style={{ background: "rgba(232,56,79,0.1)" }}>
              <CheckCircle2 size={30} style={{ color: RED }} />
            </div>
            <h3 className="font-display font-700 text-lg mb-2">Request received</h3>
            <p className="text-[14px]" style={{ color: SLATE }}>Our team will send the datasheet and a quote shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}