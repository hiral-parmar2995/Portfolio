import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Copy,
  Check,
  ExternalLink,
  ArrowDownRight,
  GraduationCap,
} from 'lucide-react';
import {
  EDUCATION,
  PORTFOLIO_WORKS,
  PROFILE,
  type PortfolioWork,
  type WorkCategory,
} from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { SpatialHero3D } from './components/SpatialHero3D';
import { ThreePillars3D } from './components/ThreePillars3D';
import { ProjectCard } from './components/ProjectCard';
import { ProjectDrawer } from './components/ProjectDrawer';
import { SkillsSection3D } from './components/SkillsSection3D';
import { CourseraSection } from './components/CourseraSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';

const FILTER_TABS: Array<'All' | WorkCategory> = [
  'All',
  'Full-Stack & Software',
  'AI & ML',
  'Hackathons & Innovation',
  'Research & Analytics',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'All' | WorkCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioWork | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      const el = document.createElement('textarea');
      el.value = PROFILE.email;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  }, []);

  // Global Cmd/Ctrl + K keyboard shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_WORKS;
    return PORTFOLIO_WORKS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PORTFOLIO_WORKS.length };
    for (const item of PORTFOLIO_WORKS) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#0A0A0B] text-[#F4F4F5]">
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      {/* Copy-Email Toast Notification */}
      {copiedEmail && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-[#10B981]/50 bg-[#101013] px-4 py-2.5 text-xs font-medium text-[#F4F4F5] shadow-xl"
        >
          <Check className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
          <span>Copied {PROFILE.email} to clipboard</span>
        </div>
      )}

      <main>
        {/* Full-Width Interactive 3D Spatial Hero + Three Interactive 3D Pillar Cards */}
        <section className="relative overflow-hidden border-b border-[#1F1F23] py-14 sm:py-20">
          <SpatialHero3D />

          {/* Subtle vignette scrim ensuring crisp WCAG contrast over 3D backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/70 via-[#0A0A0B]/55 to-[#0A0A0B]"
          />

          <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
            {/* Editorial Command Intro */}
            <div className="max-w-3xl">
              <p className="font-mono text-xs text-[#10B981]">
                {PROFILE.location} · {PROFILE.availability}
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.35rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[#F4F4F5] [text-wrap:balance]">
                {PROFILE.name}
              </h1>

              <p className="mt-3 font-display text-lg font-medium text-[#E4E4E7] sm:text-xl">
                {PROFILE.headline}
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
                {PROFILE.tagline} Open to opportunities in{' '}
                <span className="text-[#E4E4E7]">{PROFILE.openRoles.join(', ')}</span>.
              </p>

              {/* Primary Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-4 py-2.5 text-xs font-semibold text-[#052E16] transition-colors hover:bg-[#34D399] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981]"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedEmail ? 'Email Copied' : PROFILE.email}</span>
                </button>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F1F23] bg-[#111114]/90 px-4 py-2.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#2E2E35] hover:bg-[#16161A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981]"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F1F23] bg-[#111114]/90 px-4 py-2.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#2E2E35] hover:bg-[#16161A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                </a>

                <a
                  href="#work"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#10B981] whitespace-nowrap shrink-0"
                >
                  <span>Explore All 15 Works</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Three Interactive 3D Discipline Cards */}
            <div className="mt-12">
              <ThreePillars3D onSelectCategory={(cat) => setActiveCategory(cat)} />
            </div>

            {/* Full-Width 4-Column Summary Strip */}
            <div className="mt-8 grid grid-cols-1 divide-y divide-[#1F1F23] rounded-xl border border-[#1F1F23] bg-[#0D0D10]/95 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              <div className="p-5">
                <p className="font-mono text-xs text-[#A1A1AA]">Current Degree</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#F4F4F5] tabular-nums">
                  8.15 CGPA
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  MSc IT · L.J. University (Exp. 2027)
                </p>
              </div>
              <div className="p-5">
                <p className="font-mono text-xs text-[#A1A1AA]">Portfolio &amp; GitHub</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#F4F4F5] tabular-nums">
                  15 Works · 9 Repos
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Full-Stack, AI/ML, Hackathons &amp; Research
                </p>
              </div>
              <div className="p-5">
                <p className="font-mono text-xs text-[#A1A1AA]">Coursera History</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#F4F4F5] tabular-nums">
                  21 Courses
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  100% Complete (Nov 2026)
                </p>
              </div>
              <div className="p-5">
                <p className="font-mono text-xs text-[#A1A1AA]">Work Availability</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#10B981] tabular-nums">
                  On-Site &amp; Remote
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  In-Office, Hybrid or Remote · 9:30–5:30 IST
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Filterable Projects & Work Showcase */}
        <section id="work" className="py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-xs text-[#10B981]">Selected Engineering &amp; AI</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl">
                  Projects, Hackathons &amp; Research
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
                  Select any 3D card to open its engineering notebook drawer with stack,
                  datasets, reported findings, status, and links.
                </p>
              </div>

              {/* Interactive Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#1F1F23] bg-[#101013] p-1"
              >
                {FILTER_TABS.map((tab) => {
                  const active = activeCategory === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(tab)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[#10B981] ${
                        active
                          ? 'bg-[#10B981]/15 text-[#10B981]'
                          : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                      }`}
                    >
                      {tab} ({categoryCounts[tab] ?? 0})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Project Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(p) => setSelectedProject(p)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* About & Education Section */}
        <section id="education" className="border-t border-[#1F1F23] py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* About Column */}
              <div className="lg:col-span-6">
                <p className="font-mono text-xs text-[#10B981]">Engineering Profile</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl">
                  About Me
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#A1A1AA]">
                  {PROFILE.aboutParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Education Column */}
              <div className="lg:col-span-6">
                <p className="font-mono text-xs text-[#10B981]">Academic Foundation</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl">
                  Education
                </h2>
                <div className="mt-5 space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-xl border border-[#1F1F23] bg-[#101013] p-6"
                    >
                      <div className="flex items-start gap-3">
                        <GraduationCap
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                            {edu.degree}
                          </h3>
                          <p className="mt-1 text-sm text-[#D4D4D8]">
                            {edu.institution} · {edu.location}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[#1F1F23] pt-3.5 font-mono text-xs text-[#A1A1AA] tabular-nums">
                        <span className="text-[#10B981]">CGPA: {edu.cgpa}</span>
                        <span aria-hidden="true">·</span>
                        <span>{edu.timeline}</span>
                      </div>
                      <p className="mt-2 text-xs text-[#A1A1AA]">{edu.focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 3D Skills Matrix & Orbital Stage */}
        <SkillsSection3D />

        {/* Coursera 21 Courses & Certificates Section */}
        <CourseraSection />

        {/* Contact & Footer */}
        <ContactSection onCopyEmail={handleCopyEmail} copied={copiedEmail} />
      </main>

      {/* Slide-Over Project Detail Drawer */}
      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Cmd/Ctrl + K Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onCopyEmail={handleCopyEmail}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        onOpenProject={(proj) => setSelectedProject(proj)}
      />
    </div>
  );
}
