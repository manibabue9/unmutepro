import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarDays, MessagesSquare, UserRoundCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import LearningJourney from "@/components/LearningJourney";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "7-Week Communication Programme | Unmute Pro",
  description: "Explore Unmute Pro's 7-week, 35-session personalised communication programme for speaking confidence, presentations, interviews and workplace conversations.",
  alternates: { canonical: "/programs/individual" },
};

const outcomes = [
  "Speak more clearly without overthinking every sentence",
  "Handle interviews, presentations and group discussions",
  "Receive practical feedback from an experienced corporate mentor",
  "Leave with a personal plan for continued improvement",
];

export default function IndividualProgrammePage() {
  return (
    <main>
      <Navbar />
      <section className="relative overflow-hidden bg-[#062B5C] px-5 py-14 text-white sm:px-8 sm:py-20 lg:px-12">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#00D97E]/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.12fr_.88fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-extrabold text-[#00D97E]"><UserRoundCheck size={17} /> Personalised for your goals</span>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">7 weeks. 35 guided sessions. One more confident you.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-100 sm:text-xl">A practical individual programme for students, job seekers and early professionals who want confidence for real conversations, not grammar lessons alone.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 font-bold"><CalendarDays size={18} className="text-[#00D97E]" /> 5 sessions a week</span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 font-bold"><MessagesSquare size={18} className="text-[#00D97E]" /> Active speaking practice</span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="#contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00D97E] px-7 py-4 font-extrabold text-[#062B5C] transition hover:-translate-y-1">Book Demo <ArrowRight size={18} /></Link>
              <Link href="/assessment" className="inline-flex items-center justify-center rounded-xl border border-white/25 px-7 py-4 font-extrabold transition hover:bg-white/10">Check my level first</Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[410px] overflow-hidden rounded-[2rem] border-8 border-white/10 shadow-2xl">
            <div className="relative aspect-[4/5]">
              <Image src="/images/mentor-portrait-2026.png" alt="Manibabu, Unmute Pro communication mentor" fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-14 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-7 rounded-[2rem] border border-slate-200 bg-[#F8FBFF] p-7 sm:p-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[.18em] text-[#00A866]">What you work toward</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#062B5C] sm:text-4xl">Confidence you can use beyond the classroom.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {outcomes.map((outcome) => <p key={outcome} className="flex items-start gap-3 rounded-2xl bg-white p-4 font-semibold leading-6 text-slate-700 shadow-sm"><BadgeCheck size={20} className="mt-0.5 shrink-0 text-[#00A866]" />{outcome}</p>)}
          </div>
        </div>
      </section>

      <LearningJourney />
      <Contact />
      <Footer />
    </main>
  );
}
