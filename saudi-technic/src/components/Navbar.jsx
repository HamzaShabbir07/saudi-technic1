import { useState } from "react";
import { useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Shared";
import { NAV, INK, PAPER, RED_DARK, LINKEDIN_URL } from "./shared-data";

export default function Navbar({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (p) => {
    setPage(p);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
className="sticky top-0 z-50 transition-all duration-300"
style={{
  background: scrolled
    ? "rgba(255,255,255,0.75)"
    : "transparent",
  backdropFilter: scrolled ? "blur(16px)" : "none",
  WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
  borderBottom: scrolled
    ? "1px solid rgba(255,255,255,0.2)"
    : "1px solid transparent",
  boxShadow: scrolled
    ? "0 8px 30px rgba(0,0,0,0.08)"
    : "none",
}}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-24">
        <button onClick={() => go("Home")} aria-label="Go to home">
          <Logo className="h-24" />
        </button>

        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          {NAV.map((n) => (
            <button
              key={n}
              onClick={() => go(n)}
              className={`sti-nav-link text-[13px] lg:text-[14px] font-600 pb-1 whitespace-nowrap ${page === n ? "active" : ""}`}
              style={{ color: page === n ? RED_DARK : INK }}
            >
              {n}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex flex-shrink-0 items-center gap-2">
          <button
            onClick={() => go("Contact Us")}
            className="sti-btn-primary text-white text-[13px] lg:text-[14px] font-700 px-5 lg:px-6 py-3 rounded-full inline-flex items-center gap-2 whitespace-nowrap"
          >
            Request a Quote <ArrowRight size={16} />
          </button>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit us on LinkedIn"
            title="LinkedIn"
            className="p-3 rounded-full hover:bg-black/5"
            style={{ color: INK }}
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#0A66C2] text-[16px] font-700 leading-none text-white">
              in
            </span>
          </a>
        </div>

        <button className="md:hidden p-2 rounded-xl sti-btn-ghost" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className="md:hidden fixed inset-0 z-[90]"
        style={{
          pointerEvents: open ? "auto" : "none",
          background: "rgba(24,26,32,0.55)",
          backdropFilter: open ? "blur(4px)" : "none",
          opacity: open ? 1 : 0,
          transition: "opacity 0.35s ease",
        }}
        onClick={() => setOpen(false)}
      >
        <div
          className="absolute top-0 right-0 h-full w-[82%] max-w-sm flex flex-col"
          style={{
            background: PAPER,
            transform: open ? "translateX(0)" : "translateX(100%)",
            transition: "transform 0.4s cubic-bezier(.22,1,.36,1)",
            boxShadow: "-20px 0 50px -20px rgba(24,26,32,0.35)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-6 h-24 flex-shrink-0" style={{ borderBottom: "1px solid rgba(24,26,32,0.07)" }}>
            <Logo className="h-24" />
            <button className="p-2 rounded-xl sti-btn-ghost" onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={22} />
            </button>
          </div>

          <nav className="flex flex-col px-4 py-6 gap-1 overflow-y-auto">
            {NAV.map((n, i) => (
              <button
                key={n}
                onClick={() => go(n)}
                className="text-left py-4 px-5 rounded-2xl font-600 text-[16px] flex items-center justify-between"
                style={{
                  background: page === n ? "rgba(232,56,79,0.08)" : "transparent",
                  color: page === n ? RED_DARK : INK,
                  opacity: open ? 1 : 0,
                  transform: open ? "translateX(0)" : "translateX(24px)",
                  transition: `opacity 0.4s ease ${open ? i * 45 : 0}ms, transform 0.4s cubic-bezier(.22,1,.36,1) ${open ? i * 45 : 0}ms`,
                }}
              >
                {n}
                <ArrowRight size={15} style={{ opacity: page === n ? 1 : 0.25 }} />
              </button>
            ))}
          </nav>

          <div className="px-6 pb-8 mt-auto">
            <button onClick={() => go("Contact Us")} className="sti-btn-primary w-full text-white font-700 px-6 py-4 rounded-full inline-flex items-center justify-center gap-2">
              Request a Quote <ArrowRight size={16} />
            </button>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit us on LinkedIn"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 py-2 font-600"
              style={{ color: INK }}
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#0A66C2] text-[16px] font-700 leading-none text-white">
                in
              </span>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}