"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navigationLinks = [
  { name: "Home", href: "/#home", section: "home" },
  { name: "Students", href: "/programs/individual" },
  { name: "Colleges", href: "/institutions" },
  { name: "Level Check", href: "/assessment" },
  { name: "Resources", href: "/resources" },
  { name: "Reviews", href: "/#reviews", section: "reviews" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navigationLinks
      .filter((link) => link.section)
      .map((link) => document.getElementById(link.section!))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) setActiveSection(visibleEntry.target.id);
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMenuOpen(false);
    if (pathname !== "/" || !href.startsWith("/#")) return;

    const sectionId = href.slice(2);
    const section = document.getElementById(sectionId);
    if (!section) return;

    event.preventDefault();
    setActiveSection(sectionId);
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${sectionId}`);
  };

  const isCurrent = (href: string, section?: string) => {
    if (pathname === "/" && section) return activeSection === section;
    return href !== "/#home" && pathname === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/#home" onClick={(event) => handleNavigation(event, "/#home")} className="flex shrink-0 items-center rounded-md" aria-label="Unmute Pro home">
          <Image src="/images/logo.png" alt="Unmute Pro" width={145} height={55} priority className="h-auto w-[108px] sm:w-[130px]" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navigationLinks.map((link) => {
            const active = isCurrent(link.href, link.section);
            return (
              <Link key={link.name} href={link.href} onClick={(event) => handleNavigation(event, link.href)} aria-current={active ? "page" : undefined} className={`rounded-full px-3 py-2 text-sm font-semibold transition ${active ? "bg-emerald-100 text-emerald-700" : "text-slate-700 hover:bg-slate-100 hover:text-emerald-600"}`}>
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#contact" onClick={(event) => handleNavigation(event, "/#contact")} className="rounded-full bg-[#00D97E] px-4 py-2.5 text-xs font-extrabold text-[#062B5C] shadow-sm transition hover:bg-[#00C970] sm:text-sm lg:px-5">
            Book Demo
          </Link>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-[#062B5C] transition hover:border-[#00D97E] hover:bg-emerald-50 lg:hidden">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-2xl gap-1 sm:grid-cols-2">
            {navigationLinks.map((link) => {
              const active = isCurrent(link.href, link.section);
              return (
                <Link key={link.name} href={link.href} onClick={(event) => handleNavigation(event, link.href)} aria-current={active ? "page" : undefined} className={`rounded-xl px-4 py-3 text-sm font-bold transition ${active ? "bg-emerald-100 text-emerald-700" : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"}`}>
                  {link.name}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

