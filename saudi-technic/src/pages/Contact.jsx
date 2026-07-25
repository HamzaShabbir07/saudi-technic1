import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { Reveal, SectionEyebrow } from "../components/Shared";
import { RED, YELLOW_DARK, SLATE } from "../components/shared-data";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const infos = [
    { icon: MapPin, label: "Address", value: "Second Industrial City, Dammam, Saudi Arabia" },
    { icon: Phone, label: "Phone", value: "+966 13 XXX XXXX" },
    { icon: Mail, label: "Email", value: "info@sti-saudi.com" },
    { icon: Clock, label: "Business Hours", value: "Sun – Thu · 8:00 AM – 5:00 PM" },
  ];

  return (
    <div className="sti-fade-page">
      <section className="pt-16 pb-10 max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <SectionEyebrow>Contact us</SectionEyebrow>
          <h1 className="font-display font-800 text-4xl max-w-2xl">Let's talk about your next project</h1>
        </Reveal>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24 grid lg:grid-cols-5 gap-8">
        <Reveal className="lg:col-span-3">
          <div className="sti-card p-8" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
            {!sent ? (
              <div className="grid sm:grid-cols-2 gap-4">
                <input className="px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Full name" />
                <input className="px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Email address" />
                <input className="px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Phone number" />
                <input className="px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Industry / Company" />
                <select className="px-4 py-3 rounded-2xl text-[14px] sm:col-span-2" style={{ border: "1px solid rgba(24,26,32,0.15)", color: SLATE }}>
                  <option>Inquiry type — Sales</option>
                  <option>Inquiry type — Technical Support</option>
                  <option>Inquiry type — General</option>
                </select>
                <input className="px-4 py-3 rounded-2xl text-[14px] sm:col-span-2" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Subject" />
                <textarea rows={4} className="px-4 py-3 rounded-2xl text-[14px] sm:col-span-2 resize-none" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Message" />
                <button onClick={() => setSent(true)} className="sti-btn-primary sm:col-span-2 text-white font-700 py-4 rounded-full inline-flex items-center justify-center gap-2">
                  Send Message <Send size={16} />
                </button>
              </div>
            ) : (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4" style={{ background: "rgba(232,56,79,0.1)" }}>
                  <CheckCircle2 size={30} style={{ color: RED }} />
                </div>
                <h3 className="font-display font-700 text-lg mb-2">Message sent</h3>
                <p className="text-[14px]" style={{ color: SLATE }}>Thanks for reaching out — our team will respond within one business day.</p>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-2 flex flex-col gap-4">
          {infos.map((info) => (
            <div key={info.label} className="sti-card flex gap-4 p-5" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
              <div className="sti-icon-wrap w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,197,61,0.25)" }}>
                <info.icon size={18} style={{ color: YELLOW_DARK }} />
              </div>
              <div>
                <p className="text-[12px] font-700 uppercase tracking-wide" style={{ color: SLATE }}>{info.label}</p>
                <p className="text-[14px] font-600 mt-0.5">{info.value}</p>
              </div>
            </div>
          ))}

          <div className="rounded-[24px] overflow-hidden h-48">
            <iframe
              title="STI location map"
              src="https://maps.google.com/maps?q=Dammam%2C%20Saudi%20Arabia&t=&z=11&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </Reveal>
      </section>
    </div>
  );
}