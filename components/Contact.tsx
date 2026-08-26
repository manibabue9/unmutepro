"use client";

import { FormEvent, useState } from "react";
import { CalendarCheck2, MessageCircle, Phone, Send } from "lucide-react";
import { trackConversion } from "@/lib/analytics";

const phoneNumber = "919392209162";

export default function Contact() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [course, setCourse] = useState("7-Week Individual Confidence Programme");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const cleanName = name.trim();
    const cleanMobile = mobile.replace(/\D/g, "");

    if (cleanName.length < 2) return setFormError("Please enter your full name.");
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) return setFormError("Please enter a valid 10-digit Indian mobile number.");

    const whatsappMessage = [
      "Hello Unmute Pro,",
      "",
      "I would like to book a demo session.",
      "",
      `Name: ${cleanName}`,
      `Mobile: +91 ${cleanMobile}`,
      `Programme: ${course}`,
      `Goal: ${message.trim() || "I would like guidance on choosing the right programme."}`,
      "",
      "Please share the available demo timings and programme details.",
      "Thank you.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    trackConversion("demo_request_submitted", { programme: course, has_goal: Boolean(message.trim()) });
    const newWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!newWindow) window.location.href = whatsappUrl;
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-gradient-to-b from-[#EFF6FF] to-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold uppercase tracking-[0.2em] text-[#00A866]">Contact Us</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#062B5C] sm:text-5xl">Book Demo</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">Tell us your goal. An Unmute Pro mentor will help you choose the right programme and a convenient demo time.</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl bg-[#062B5C] p-7 text-white shadow-2xl sm:p-9">
            <p className="font-bold uppercase tracking-wider text-[#00D97E]">Let&apos;s connect</p>
            <h3 className="mt-3 text-3xl font-bold">Start speaking with confidence.</h3>
            <p className="mt-4 leading-8 text-blue-100">Get practical guidance without pressure. You can speak with us directly or send your details through WhatsApp.</p>

            <div className="mt-8 space-y-4">
              <a href="tel:+919392209162" className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 transition hover:bg-white/15" aria-label="Call our mentor +91 93922 09162">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#00D97E] text-[#062B5C]"><Phone size={22} /></span>
                <span><span className="block text-sm text-blue-200">Call our mentor</span><strong className="mt-1 block">+91 93922 09162</strong></span>
              </a>
              <a href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hello Unmute Pro, I would like to book a demo and know the available timings.")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 transition hover:bg-white/15" aria-label="WhatsApp support Chat with Unmute Pro">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#00D97E] text-[#062B5C]"><MessageCircle size={22} /></span>
                <span><span className="block text-sm text-blue-200">WhatsApp support</span><strong className="mt-1 block">Chat with Unmute Pro</strong></span>
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#00D97E] text-[#062B5C]"><CalendarCheck2 size={22} /></span>
                <span><span className="block text-sm text-blue-200">Demo booking</span><strong className="mt-1 block">Choose a convenient time</strong></span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
            <h3 className="text-2xl font-bold text-[#062B5C]">Request a demo slot</h3>
            <p className="mt-2 leading-7 text-slate-600">Complete the form and WhatsApp will open with your details ready to send.</p>
            <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
              {formError && <div role="alert" aria-live="polite" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{formError}</div>}
              <Field label="Full Name" id="name" value={name} onChange={setName} autoComplete="name" placeholder="Enter your full name" />
              <Field label="Mobile Number" id="mobile" value={mobile} onChange={(value) => setMobile(value.replace(/\D/g, "").slice(0, 10))} type="tel" autoComplete="tel-national" placeholder="10-digit Indian mobile number" />
              <label className="block font-semibold text-[#062B5C]" htmlFor="course">Select Programme
                <select id="course" value={course} onChange={(event) => setCourse(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-4 font-normal text-slate-800 outline-none focus:border-[#00D97E] focus:ring-4 focus:ring-[#00D97E]/15">
                  <option>7-Week Individual Confidence Programme</option><option>Interview and Placement Focus</option><option>Presentation and Workplace Focus</option><option>Not Sure - Need Guidance</option>
                </select>
              </label>
              <label className="block font-semibold text-[#062B5C]" htmlFor="message">Learning Goal
                <textarea id="message" value={message} onChange={(event) => setMessage(event.target.value)} rows={4} maxLength={500} placeholder="Tell us what you want to improve" className="mt-2 w-full resize-none rounded-xl border border-slate-300 px-4 py-4 font-normal text-slate-800 outline-none focus:border-[#00D97E] focus:ring-4 focus:ring-[#00D97E]/15" />
              </label>
              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00D97E] px-6 py-4 font-bold text-[#062B5C] shadow-md transition hover:-translate-y-0.5 hover:bg-[#00C970] hover:shadow-lg">Book My Demo <Send size={18} /></button>
              <p className="text-center text-sm font-medium text-slate-500">No spam. You review the message before sending it.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, value, onChange, type = "text", autoComplete, placeholder }: { label: string; id: string; value: string; onChange: (value: string) => void; type?: string; autoComplete?: string; placeholder: string }) {
  return <label className="block font-semibold text-[#062B5C]" htmlFor={id}>{label}<input id={id} type={type} inputMode={type === "tel" ? "numeric" : undefined} autoComplete={autoComplete} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-4 font-normal text-slate-800 outline-none focus:border-[#00D97E] focus:ring-4 focus:ring-[#00D97E]/15" /></label>;
}

