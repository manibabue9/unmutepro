import { ArrowRight, BriefcaseBusiness, Cpu, MessagesSquare } from "lucide-react";
import Link from "next/link";

const articles = [
  { icon: MessagesSquare, category: "Communication Readiness", title: "Communication Readiness Is More Than Correct Grammar", description: "See which observable behaviours students need for interviews, presentations and early-career conversations.", href: "/blog/communication-readiness-beyond-grammar" },
  { icon: Cpu, category: "B.Tech Career Communication", title: "How B.Tech Students Can Explain a Project Clearly", description: "Use a five-part framework to explain technical work, decisions, difficulties and impact without unnecessary jargon.", href: "/blog/btech-project-explanation-framework" },
  { icon: BriefcaseBusiness, category: "For Colleges", title: "What Colleges Should Measure Before Communication Training", description: "Build a responsible baseline that identifies gaps, prioritises support and makes post-training comparison fair.", href: "/blog/college-communication-baseline-guide" },
];

export default function BlogPreview() {
  return (
    <section id="resources" className="scroll-mt-24 bg-[#F8FBFF] px-5 py-20 sm:px-8 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-bold uppercase tracking-[0.22em] text-[#007A4A]">Latest Learning Guides</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#062B5C] sm:text-5xl">Practical guidance for campus and career</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">Clear, useful ideas for students, job seekers and college placement teams-without complicated theory.</p>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 font-bold text-[#007A4A] transition hover:text-[#006A46]">View all articles<ArrowRight size={20} aria-hidden="true" /></Link>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {articles.map((article) => {
            const Icon = article.icon;
            return <article key={article.href} className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#00D97E] hover:shadow-xl">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#007A4A] transition group-hover:bg-[#00D97E] group-hover:text-[#062B5C]"><Icon size={29} aria-hidden="true" /></div>
              <p className="mt-7 text-sm font-bold uppercase tracking-wider text-[#007A4A]">{article.category}</p>
              <h3 className="mt-3 text-2xl font-bold leading-9 text-[#062B5C]">{article.title}</h3>
              <p className="mt-4 flex-1 leading-7 text-slate-600">{article.description}</p>
              <Link href={article.href} className="mt-7 inline-flex items-center gap-2 font-bold text-[#062B5C] transition group-hover:text-[#007A4A]">Read guide<ArrowRight size={19} aria-hidden="true" /></Link>
            </article>;
          })}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center sm:flex-row sm:text-left">
          <p className="font-semibold text-[#062B5C]">Prefer a workbook or printable guide? Explore the free English, Telugu and college downloads.</p>
          <Link href="/resources" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#062B5C] px-5 py-3 font-bold !text-white">View downloads<ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  );
}

