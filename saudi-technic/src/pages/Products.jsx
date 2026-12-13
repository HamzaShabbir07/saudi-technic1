import { useCallback, useEffect, useRef, useState } from "react";
import { Circle, X, ArrowRight } from "lucide-react";
import { Reveal, SectionEyebrow } from "../components/Shared";
import { CATEGORY_PRODUCTS, RED, RED_DARK, YELLOW, INK, SLATE } from "../components/shared-data";
import { getProductDetails } from "../components/product-details";

function getFluidProductOrder(product) {
  const text = `${product.name} ${product.spec}`.toLowerCase();

  if (text.includes("gas") || text.includes("air")) return 0;
  if (text.includes("oil") || text.includes("diesel") || text.includes("fuel")) return 1;
  if (text.includes("liquid") || text.includes("water")) return 2;
  return 3;
}

export default function Products() {
  const [filter, setFilter] = useState("ALL");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const closeModal = useCallback(() => setSelectedProduct(null), []);

  const cats = [
    "ALL",
    "FILTRATION",
    "INSULATION",
    "HVAC & BUILDING SERVICES",
    "PUMPS",
    "MIXERS",
    "COOLING TOWERS",
    "SERVICES",
    "VALVES",
    "TUBES & PIPING",
  ];

  const shown = filter === "ALL"
    ? [...CATEGORY_PRODUCTS].sort((first, second) => getFluidProductOrder(first) - getFluidProductOrder(second))
    : CATEGORY_PRODUCTS.filter((product) => product.category === filter);
  const imageIndexesByProduct = new Map();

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
          {shown.map((p, i) => {
            const details = getProductDetails(p);
            const imageIndex = imageIndexesByProduct.get(p.name) ?? 0;
            imageIndexesByProduct.set(p.name, imageIndex + 1);
            return (
              <Reveal key={`${p.sector}-${p.name}`} delay={(i % 3) * 100}>
                <div className="sti-card overflow-hidden h-full flex flex-col" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
                  <div className="h-36 relative overflow-hidden" style={{ background: `linear-gradient(135deg, rgba(232,56,79,0.1), rgba(255,197,61,0.15))` }}>
                    <img
                      src={p.cardImage ?? details.images[imageIndex % details.images.length]}
                      alt={details.title}
                      className="absolute inset-0 h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute top-3 right-3 text-[11px] font-700 px-3 py-1 rounded-full" style={{ background: YELLOW, color: INK }}>{p.sector}</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-[11px] font-700 uppercase tracking-wide" style={{ color: RED_DARK }}>{p.tag}</span>
                    <h3 className="font-display font-700 text-[15px] mt-1.5 mb-2 leading-snug">{p.name}</h3>
                    <p className="text-[13px] flex-1" style={{ color: SLATE }}>{p.spec}</p>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(p)}
                      className="mt-5 inline-flex w-fit items-center gap-2 text-[13px] font-700 transition-colors hover:underline"
                      style={{ color: RED_DARK }}
                      aria-label={`Read more about ${p.name}`}
                    >
                      Read more <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          details={getProductDetails(selectedProduct)}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

function ProductDetailsModal({ product, details, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const closeButtonRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = modalRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      style={{ background: "rgba(24,26,32,0.72)", backdropFilter: "blur(6px)" }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl md:flex-row"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-105"
        >
          <X size={19} style={{ color: INK }} />
        </button>

        <div className="shrink-0 bg-[#f4f2ef] p-5 md:w-[44%] md:p-7">
          <div className="flex h-56 items-center justify-center overflow-hidden rounded-2xl bg-white md:h-[360px]">
            <img
              src={details.images[activeImage]}
              alt={details.imageNote ? `${details.title} - ${details.imageNote}` : details.title}
              className="h-full w-full object-contain"
            />
          </div>
          {details.images.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {details.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show product image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white"
                  style={{ borderColor: activeImage === index ? RED : "transparent" }}
                >
                  <img src={image} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
          {details.imageNote && (
            <p className="mt-3 text-xs leading-relaxed" style={{ color: SLATE }}>{details.imageNote}</p>
          )}
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 md:p-10">
          <span className="text-[11px] font-700 uppercase tracking-[0.16em]" style={{ color: RED_DARK }}>
            {product.tag} · {product.sector}
          </span>
          <h2 id="product-modal-title" className="mt-2 max-w-xl font-display text-2xl font-800 leading-tight sm:text-3xl">
            {details.title}
          </h2>
          <p className="mt-4 text-sm leading-7" style={{ color: SLATE }}>{details.overview}</p>

          {details.descriptionBullets?.length > 0 && (
            <section className="mt-7">
              <h3 className="font-display text-base font-700">Product description</h3>
              <ul className="mt-3 space-y-2.5">
                {details.descriptionBullets.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6" style={{ color: SLATE }}>
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: RED }} />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {details.range.length > 0 ? (
            <section className="mt-7">
              <h3 className="font-display text-base font-700">Product range</h3>
              <ul className="mt-3 space-y-2.5">
                {details.range.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6" style={{ color: SLATE }}>
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: RED }} />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <section className="mt-7 rounded-2xl p-4" style={{ background: "rgba(232,56,79,0.06)" }}>
              <h3 className="font-display text-sm font-700">Product overview</h3>
              <p className="mt-1.5 text-sm leading-6" style={{ color: SLATE }}>{product.spec}</p>
            </section>
          )}

          {details.applications.length > 0 && (
            <section className="mt-7">
              <h3 className="font-display text-base font-700">Applications</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {details.applications.map((application) => (
                  <span
                    key={application}
                    className="rounded-full px-3 py-1.5 text-xs font-600"
                    style={{ background: "rgba(24,26,32,0.06)", color: SLATE }}
                  >
                    {application}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}