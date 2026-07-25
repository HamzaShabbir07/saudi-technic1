import { useState } from "react";
import { Briefcase, ChevronDown, ArrowRight, X, UploadCloud, CheckCircle2 } from "lucide-react";
import { Reveal, Pill, HeroBackdrop } from "../components/Shared";
import { JOBS, RED, SLATE } from "../components/shared-data";

export default function Careers() {
  const [openIdx, setOpenIdx] = useState(null);
  const [applyJob, setApplyJob] = useState(null);

  return (
    <div className="sti-fade-page">
      <section className="relative pt-16 pb-16 overflow-hidden">
        <HeroBackdrop />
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
                  <button onClick={() => setApplyJob(j)} className="sti-btn-primary text-white font-700 px-6 py-3 rounded-full mt-4 inline-flex items-center gap-2">
                    Apply Now <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {applyJob && <ApplyModal job={applyJob} onClose={() => setApplyJob(null)} />}
    </div>
  );
}

function ApplyModal({ job, onClose }) {
  const [sent, setSent] = useState(false);

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-6" style={{ background: "rgba(24,26,32,0.55)" }} onClick={onClose}>
      <div className="sti-fade-page w-full max-w-md rounded-[28px] p-8 relative" style={{ background: "white" }} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-5 right-5 p-1.5 rounded-full sti-btn-ghost"><X size={20} /></button>

        {!sent ? (
          <>
            <h3 className="font-display font-700 text-xl mb-1">Apply — {job.title}</h3>
            <p className="text-[13px] mb-5" style={{ color: SLATE }}>{job.loc}</p>

            <div className="space-y-3">
              <input className="w-full px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Full name" />
              <input className="w-full px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Email address" />
              <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-2xl py-8 cursor-pointer" style={{ borderColor: "rgba(232,56,79,0.3)" }}>
                <UploadCloud size={26} style={{ color: RED }} />
                <span className="text-[13px] font-600" style={{ color: SLATE }}>Upload your CV</span>
              </label>
              <button onClick={() => setSent(true)} className="sti-btn-primary w-full text-white font-700 py-3.5 rounded-2xl mt-2">Submit Application</button>
            </div>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4" style={{ background: "rgba(232,56,79,0.1)" }}>
              <CheckCircle2 size={30} style={{ color: RED }} />
            </div>
            <h3 className="font-display font-700 text-lg mb-2">Application submitted</h3>
            <p className="text-[14px]" style={{ color: SLATE }}>Our HR team will review your profile and be in touch.</p>
          </div>
        )}
      </div>
    </div>
  );
}