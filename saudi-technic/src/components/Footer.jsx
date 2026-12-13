import { Logo } from "./Shared";
import { NAV, SECTORS, INK } from "./shared-data";

export default function Footer({ setPage }) {
  return (
    <footer style={{ background: INK }} className="pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <div>
            <Logo className="h-16" />
            <p className="text-[13px] mt-5 leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
              Technical services, trading and total filtration & separation solutions since 1984.
            </p>
          </div>

          <div>
            <p className="text-white font-700 text-[13px] uppercase tracking-wide mb-4">Navigate</p>
            <div className="flex flex-col gap-2.5">
              {NAV.map((n) => (
                <button key={n} onClick={() => setPage(n)} className="text-left text-[13px]" style={{ color: "rgba(255,255,255,0.6)" }}>{n}</button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white font-700 text-[13px] uppercase tracking-wide mb-4">Industries</p>
            <div className="flex flex-col gap-2.5">
              {SECTORS.map((s) => (
                <span key={s.name} className="text-[13px]" style={{ color: "rgba(255,255,255,0.6)" }}>{s.name}</span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white font-700 text-[13px] uppercase tracking-wide mb-4">Contact</p>
            <p className="text-[13px] mb-2" style={{ color: "rgba(255,255,255,0.6)" }}>Dammam, Saudi Arabia</p>
            <p className="text-[13px] mb-2" style={{ color: "rgba(255,255,255,0.6)" }}>info@saudi-technic.com</p>
          </div>
        </div>

        <p className="text-center text-[12px] pt-8" style={{ color: "rgba(255,255,255,0.4)" }}>
          © 2026 SAUDI TECHNIC INDUSTRIES. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}