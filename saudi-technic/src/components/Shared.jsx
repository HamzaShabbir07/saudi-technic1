import { useState, useEffect, useRef, useCallback } from "react";
import { RED, RED_DARK, YELLOW, INK, PAPER, SLATE } from "./shared-data";
import { useReveal } from "./shared-data";
import logo from "../assets/Logo.png"; 
export function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}ms, transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export function Counter({ to, suffix = "", duration = 1600 }) {
  const [ref, visible] = useReveal();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!visible) return;

    let start = null;
    let raf;

    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * to));

      if (progress < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setVal(to);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [visible, to, duration]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');

      .sti-root { font-family: 'Inter', system-ui, sans-serif; background:${PAPER}; color:${INK}; }
      .sti-root h1, .sti-root h2, .sti-root h3, .sti-root h4, .sti-root .font-display { font-family: 'Sora', system-ui, sans-serif; }

      @keyframes stiFloat { 0%,100% { transform: translateY(0) scale(1);} 50% { transform: translateY(-18px) scale(1.04);} }
      @keyframes stiFloat2 { 0%,100% { transform: translateY(0) translateX(0);} 50% { transform: translateY(20px) translateX(-14px);} }
      @keyframes stiSpin { from { transform: rotate(0deg);} to { transform: rotate(360deg);} }
      @keyframes stiMarquee { from { transform: translateX(0);} to { transform: translateX(-50%);} }
      @keyframes stiPulseRing { 0% { box-shadow: 0 0 0 0 rgba(232,56,79,0.35);} 70% { box-shadow: 0 0 0 14px rgba(232,56,79,0);} 100% { box-shadow: 0 0 0 0 rgba(232,56,79,0);} }
      @keyframes stiShimmer { 0% { background-position: -200% 0;} 100% { background-position: 200% 0;} }

      .sti-blob-a { animation: stiFloat 9s ease-in-out infinite; }
      .sti-blob-b { animation: stiFloat2 11s ease-in-out infinite; }
      .sti-spin-slow { animation: stiSpin 26s linear infinite; }
      .sti-marquee-track { animation: stiMarquee 28s linear infinite; }
      .sti-marquee-track:hover { animation-play-state: paused; }

      .sti-hazard { background: repeating-linear-gradient(135deg, ${YELLOW} 0 18px, ${INK} 18px 36px); }

      .sti-card {
        border-radius: 26px;
        transition: transform 0.45s cubic-bezier(.22,1,.36,1), box-shadow 0.45s cubic-bezier(.22,1,.36,1), border-color 0.3s ease;
      }
      .sti-card:hover {
        transform: translateY(-8px) scale(1.015);
        box-shadow: 0 24px 48px -12px rgba(24,26,32,0.18);
      }

      .sti-btn-primary {
        background: linear-gradient(135deg, ${RED} 0%, ${RED_DARK} 100%);
        transition: transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s ease, filter 0.3s ease;
        box-shadow: 0 10px 24px -8px rgba(232,56,79,0.55);
      }
      .sti-btn-primary:hover { transform: translateY(-3px) scale(1.03); filter: brightness(1.06); box-shadow: 0 16px 30px -8px rgba(232,56,79,0.65); }
      .sti-btn-primary:active { transform: translateY(-1px) scale(0.99); }

      .sti-btn-ghost { transition: all 0.3s ease; }
      .sti-btn-ghost:hover { background: rgba(24,26,32,0.06); transform: translateY(-2px); }

      .sti-nav-link { position: relative; }
      .sti-nav-link::after {
        content: ''; position: absolute; left:0; bottom:-6px; height:2px; width:0%;
        background: linear-gradient(90deg, ${RED}, ${YELLOW});
        transition: width 0.3s cubic-bezier(.22,1,.36,1);
        border-radius: 4px;
      }
      .sti-nav-link:hover::after, .sti-nav-link.active::after { width:100%; }

      .sti-icon-wrap { transition: transform 0.45s cubic-bezier(.22,1,.36,1), background 0.3s ease; }
      .sti-card:hover .sti-icon-wrap { transform: rotate(-8deg) scale(1.1); }

      .sti-pulse { animation: stiPulseRing 2.6s infinite; }

      .sti-fade-page { animation: stiFadeIn 0.55s cubic-bezier(.22,1,.36,1); }
      @keyframes stiFadeIn { from { opacity:0; transform: translateY(14px);} to { opacity:1; transform: translateY(0);} }

      .sti-scroll-thin::-webkit-scrollbar { height:6px; width:6px; }
      .sti-scroll-thin::-webkit-scrollbar-thumb { background:${YELLOW}; border-radius:6px; }

      .sti-shine { background: linear-gradient(110deg, transparent 40%, rgba(255,255,255,0.5) 50%, transparent 60%); background-size: 200% 100%; }
      .sti-shine:hover { animation: stiShimmer 1.2s ease; }
    `}</style>
  );
}

export function Logo() {
  return (
    <div className="flex items-center">
      <img
        src={logo}
        alt="Saudi Technic Industries"
        className="h-18 w-auto"
      />
    </div>
  );
}

export function Pill({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-600 ${className}`}
      style={{ background: "rgba(232,56,79,0.08)", color: RED_DARK }}
    >
      {children}
    </span>
  );
}

export function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center gap-2 mb-4">
      <span className="w-8 h-0.75 rounded-full" style={{ background: `linear-gradient(90deg, ${RED}, ${YELLOW})` }} />
      <span className="text-[13px] font-700 tracking-[0.18em] uppercase" style={{ color: RED_DARK }}>{children}</span>
    </div>
  );
}

export function HeroBackdrop() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="sti-blob-a absolute -top-24 -right-24 w-105 h-105 rounded-full blur-3xl opacity-30"
        style={{ background: `radial-gradient(circle, ${RED} 0%, transparent 70%)` }}
      />
      <div
        className="sti-blob-b absolute top-40 -left-32 w-90 h-90 rounded-full blur-3xl opacity-25"
        style={{ background: `radial-gradient(circle, ${YELLOW} 0%, transparent 70%)` }}
      />
      <div className="sti-spin-slow absolute top-10 right-10 w-24 h-24 rounded-full border-4 border-dashed opacity-20" style={{ borderColor: RED }} />
      <div className="absolute bottom-0 left-0 right-0 h-2 sti-hazard opacity-90" />
    </div>
  );
}
export function LogoBox({ name, logo, className = "", style = {} }) {
  return (
    <div className={className} style={style}>
      <img src={logo} alt={name} className="max-h-10 max-w-[75%] object-contain" loading="lazy" />
    </div>
  );
}

// A static (non-marquee) grid version — for reuse on any page: About, Sectors, etc.
export function LogoGrid({ items, className = "" }) {
  return (
    <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 ${className}`}>
      {items.map((c, i) => (
        <div
          key={c.name + i}
          className="h-20 rounded-2xl flex items-center justify-center px-4"
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <img src={c.logo} alt={c.name} className="max-h-10 max-w-[80%] object-contain" loading="lazy" />
        </div>
      ))}
    </div>
  );
}

export function ParallaxScene({ children }) {
  const ref = useRef(null);
  const [m, setM] = useState({ x: 0, y: 0 });

  const onMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 2 - 1;
    const y = ((e.clientY - r.top) / r.height) * 2 - 1;
    setM({ x, y });
  }, []);

  const onLeave = useCallback(() => setM({ x: 0, y: 0 }), []);

  const layer = (factor, invert = false) => ({
    transform: `translate(${m.x * factor * (invert ? -1 : 1)}px, ${m.y * factor * (invert ? -1 : 1)}px)`,
    transition: "transform 0.5s cubic-bezier(.22,1,.36,1)",
  });

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="relative">
      <svg style={layer(8, true)} className="absolute -top-10 -left-10 w-[120%] h-[120%] pointer-events-none" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <path d="M20 90 H180 V220 H360" stroke={SLATE} strokeWidth="10" strokeLinecap="round" opacity="0.14" />
        <path d="M40 340 H220 V180" stroke={RED} strokeWidth="10" strokeLinecap="round" opacity="0.1" />
      </svg>

      <div style={layer(26)} className="absolute -top-6 -left-6 w-16 h-16 sti-spin-slow pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 60 60" fill="none">
          <circle cx="30" cy="30" r="22" stroke={YELLOW} strokeWidth="5" />
          <circle cx="30" cy="30" r="7" fill={RED_DARK} />
          {[0, 60, 120].map((deg) => (
            <line key={deg} x1="30" y1="30" x2="30" y2="4" stroke={YELLOW} strokeWidth="5" strokeLinecap="round" transform={`rotate(${deg} 30 30)`} />
          ))}
        </svg>
      </div>

      <div style={layer(20)} className="absolute -top-4 right-2 w-14 h-14 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 56 56" fill="none">
          <circle cx="28" cy="28" r="24" fill="white" stroke={RED} strokeWidth="3" />
          <line x1="28" y1="28" x2="38" y2="18" stroke={RED_DARK} strokeWidth="3" strokeLinecap="round" />
          <circle cx="28" cy="28" r="3" fill={INK} />
        </svg>
      </div>

      {[
        { top: "8%", left: "-4%", factor: 36, size: 10 },
        { top: "92%", left: "6%", factor: 42, size: 8 },
        { top: "78%", left: "96%", factor: 34, size: 9 },
        { top: "18%", left: "100%", factor: 40, size: 7 },
      ].map((b, i) => (
        <span
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            top: b.top, left: b.left, width: b.size, height: b.size,
            background: i % 2 === 0 ? YELLOW : RED,
            boxShadow: "0 3px 8px rgba(24,26,32,0.25)",
            ...layer(b.factor),
          }}
          aria-hidden="true"
        />
      ))}

      {children}
    </div>
  );
}