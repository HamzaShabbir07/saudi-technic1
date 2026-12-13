import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, X, Loader2, Printer } from "lucide-react";
import { Reveal, SectionEyebrow } from "../components/Shared";
import { RED, YELLOW_DARK, SLATE, OFFICES } from "../components/shared-data";

function SuccessAlert({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(24,26,32,0.55)" }} onClick={onClose}>
      <div className="relative bg-white rounded-[28px] p-8 max-w-sm w-full text-center shadow-2xl sti-alert-pop" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(24,26,32,0.05)" }}>
          <X size={16} style={{ color: SLATE }} />
        </button>
        <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-5" style={{ background: "rgba(232,56,79,0.1)" }}>
          <CheckCircle2 size={32} style={{ color: RED }} />
        </div>
        <h3 className="font-display font-800 text-xl mb-2">Message sent</h3>
        <p className="text-[14px] leading-relaxed mb-6" style={{ color: SLATE }}>
          Thanks for reaching out — our team will respond within one business day.
        </p>
        <button onClick={onClose} className="sti-btn-primary text-white font-700 px-8 py-3 rounded-full inline-flex items-center gap-2">
          Got it
        </button>
      </div>
    </div>
  );
}

export default function Contact() {
  const [showAlert, setShowAlert] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", inquiryType: "Sales", subject: "", message: "",
  });

  const infos = [
    { icon: Phone, label: "Phone", value: "+966 13 814 0326" },
    { icon: Mail, label: "Email", value: "info@saudi-technic.com" },
    { icon: Clock, label: "Business Hours", value: "Sun – Thu · 8:00 AM – 5:00 PM" },
  ];

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    setError("");
    setSending(true);

    try {
      const res = await fetch("/api/emailsender", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success !== true) {
        throw new Error(data?.error || "Email service did not confirm delivery. Please try again later.");
      }

      setShowAlert(true);
    } catch (err) {
      console.error("Send failed:", err);
      setError(err instanceof Error
        ? err.message
        : "Something went wrong sending your message. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  };

  const closeAlert = () => {
    setShowAlert(false);
    setForm({ name: "", email: "", phone: "", company: "", inquiryType: "Sales", subject: "", message: "" });
  };

  return (
    <div className="sti-fade-page">
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <Reveal>
          <SectionEyebrow>Locations</SectionEyebrow>
          <h2 className="font-display font-800 text-3xl mb-10" style={{ color: RED }}>Our Offices</h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {OFFICES.map((office, i) => (
            <Reveal key={office.city} delay={i * 100}>
              <div className="rounded-[24px] overflow-hidden h-56 mb-5">
                <img src={office.image} alt={office.city} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-display font-800 text-lg mb-3 tracking-wide">
                {office.city.toUpperCase()}
              </h3>
              <div className="flex flex-col gap-2">
                {office.address && (
                  <div className="flex items-start gap-2">
                    <MapPin size={16} style={{ color: SLATE }} className="mt-0.5 flex-shrink-0" />
                    <p className="text-[14px]" style={{ color: SLATE }}>{office.address}</p>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Phone size={16} style={{ color: SLATE }} className="flex-shrink-0" />
                  <p className="text-[14px]">
                    <span className="font-700">Tel.:</span> {office.tel}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Printer size={16} style={{ color: SLATE }} className="flex-shrink-0" />
                  <p className="text-[14px]">
                    <span className="font-700">Fax:</span> {office.fax}
                  </p>
                </div>
                {office.linkedin && (
                  <div className="flex items-center gap-2">
                    <a
                      href={office.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] font-700 hover:underline"
                      style={{ color: RED }}
                    >
                      LinkedIn
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    <section className="pt-16 pb-10 max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <SectionEyebrow>Contact us</SectionEyebrow>
          <h1 className="font-display font-800 text-4xl max-w-2xl">Let's talk about your next project</h1>
        </Reveal>
      </section>
      
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-24 grid lg:grid-cols-5 gap-8">
        <Reveal className="lg:col-span-3">
          <div className="sti-card p-8" style={{ background: "white", border: "1px solid rgba(24,26,32,0.06)" }}>
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
              <input name="name" value={form.name} onChange={handleChange} className="px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Full name" required />
              <input name="email" type="email" value={form.email} onChange={handleChange} className="px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Email address" required />
              <input name="phone" value={form.phone} onChange={handleChange} className="px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Phone number" />
              <input name="company" value={form.company} onChange={handleChange} className="px-4 py-3 rounded-2xl text-[14px]" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Industry / Company" />
              <select name="inquiryType" value={form.inquiryType} onChange={handleChange} className="px-4 py-3 rounded-2xl text-[14px] sm:col-span-2" style={{ border: "1px solid rgba(24,26,32,0.15)", color: SLATE }}>
                <option value="Sales">Inquiry type — Sales</option>
                <option value="Technical Support">Inquiry type — Technical Support</option>
                <option value="General">Inquiry type — General</option>
              </select>
              <input name="subject" value={form.subject} onChange={handleChange} className="px-4 py-3 rounded-2xl text-[14px] sm:col-span-2" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Subject" />
              <textarea name="message" value={form.message} onChange={handleChange} rows={4} className="px-4 py-3 rounded-2xl text-[14px] sm:col-span-2 resize-none" style={{ border: "1px solid rgba(24,26,32,0.15)" }} placeholder="Message" required />

              {error && <p className="sm:col-span-2 text-[13px]" style={{ color: RED }}>{error}</p>}

              <button type="submit" disabled={sending} className="sti-btn-primary sm:col-span-2 text-white font-700 py-4 rounded-full inline-flex items-center justify-center gap-2 disabled:opacity-60">
                {sending ? (<><Loader2 size={16} className="animate-spin" /> Sending...</>) : (<>Send Message <Send size={16} /></>)}
              </button>
            </form>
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
            <iframe title="STI location map" src="https://maps.google.com/maps?q=Dammam%2C%20Saudi%20Arabia&t=&z=11&ie=UTF8&iwloc=&output=embed" className="w-full h-full border-0" loading="lazy" />
          </div>
        </Reveal>
      </section>

      {showAlert && <SuccessAlert onClose={closeAlert} />}
    </div>
  );
}