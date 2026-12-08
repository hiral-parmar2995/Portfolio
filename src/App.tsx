import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Copy,
  Check,
  ExternalLink,
  ArrowDownRight,
  GraduationCap,
  Sun,
  Moon,
} from 'lucide-react';
import {
  EDUCATION,
  PORTFOLIO_WORKS,
  PROFILE,
  type PortfolioWork,
  type WorkCategory,
} from './data/portfolioData';
import {
  COLOR_PALETTES,
  type ColorPaletteId,
  type ThemeMode,
} from './theme/themeConfig';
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

const STORAGE_THEME_KEY = 'hiral_portfolio_theme_mode';
const STORAGE_PALETTE_KEY = 'hiral_portfolio_palette';

export default function App() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage access issues
    }
    return 'dark';
  });

  const [paletteId, setPaletteId] = useState<ColorPaletteId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PALETTE_KEY);
      if (saved === 'slate-blue' || saved === 'ivory-champagne' || saved === 'sage-cream') {
        return saved;
      }
    } catch {
      // ignore storage access issues
    }
    return 'slate-blue';
  });

  const [activeCategory, setActiveCategory] = useState<'All' | WorkCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioWork | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync .dark class & data-palette attribute onto <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', themeMode === 'dark');
    root.setAttribute('data-palette', paletteId);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, themeMode);
      localStorage.setItem(STORAGE_PALETTE_KEY, paletteId);
    } catch {
      // ignore
    }
  }, [themeMode, paletteId]);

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
    <div
      id="top"
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200"
    >
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      {/* Copy-Email Toast Notification */}
      {copiedEmail && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-[var(--accent)]/50 bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] shadow-xl"
        >
          <Check className="h-4 w-4 text-[var(--status-ok)]" aria-hidden="true" />
          <span>Copied {PROFILE.email} to clipboard</span>
        </div>
      )}

      <main>
        {/* Full-Width Interactive 3D Spatial Hero + Theme/Color Controls + 3 Interactive 3D Cards */}
        <section className="relative overflow-hidden border-b border-[var(--border-hairline)] py-12 sm:py-16">
          <SpatialHero3D themeMode={themeMode} paletteId={paletteId} />

          {/* Subtle gradient scrim preserving text contrast over 3D field */}
          <div
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(to bottom, var(--bg-scrim), var(--bg-scrim) 45%, var(--bg-canvas) 100%)',
            }}
            className="pointer-events-none absolute inset-0"
          />

          <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
            {/* Hero Workspace Bar: Theme Mode Toggle & Color Direction Switcher */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
              <p className="font-mono text-xs text-[var(--accent)]">
                {PROFILE.location} · {PROFILE.availability}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                {/* Light / Dark Mode Switch */}
                <div
                  role="group"
                  aria-label="Color mode"
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setThemeMode('light')}
                    aria-pressed={themeMode === 'light'}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      themeMode === 'light'
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setThemeMode('dark')}
                    aria-pressed={themeMode === 'dark'}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      themeMode === 'dark'
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Dark</span>
                  </button>
                </div>

                {/* Soft Color Direction Switcher */}
                <div
                  role="group"
                  aria-label="Color palette"
                  className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
                >
                  {COLOR_PALETTES.map((pal) => {
                    const active = paletteId === pal.id;
                    const swatch = themeMode === 'dark' ? pal.swatchDark : pal.swatchLight;
                    return (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => setPaletteId(pal.id)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: swatch }}
                          className="h-2.5 w-2.5 rounded-sm shrink-0"
                        />
                        <span>{pal.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Editorial Command Intro */}
            <div className="max-w-3xl">
              <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[var(--text-primary)] [text-wrap:balance]">
                {PROFILE.name}
              </h1>

              <p className="mt-3 font-display text-lg font-medium text-[var(--text-secondary)] sm:text-xl">
                {PROFILE.headline}
              </p>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
                {PROFILE.tagline} Open to opportunities in{' '}
                <span className="text-[var(--text-primary)]">
                  {PROFILE.openRoles.join(', ')}
                </span>
                .
              </p>

              {/* Primary Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                </a>

                <a
                  href="#work"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] whitespace-nowrap shrink-0"
                >
                  <span>Explore All 15 Works</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Three Interactive 3D Discipline Cards */}
            <div className="mt-12">
              <ThreePillars3D
                onSelectCategory={(cat) => setActiveCategory(cat)}
                themeMode={themeMode}
                paletteId={paletteId}
              />
            </div>

            {/* Full-Width 4-Column Summary Strip */}
            <div className="mt-8 grid grid-cols-1 divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              <div className="p-5">
                <p className="font-mono text-xs text-[var(--text-muted)]">Current Degree</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[var(--text-primary)] tabular-nums">
                  8.15 CGPA
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  MSc IT · L.J. University (Exp. 2027)
                </p>
              </div>
              <div className="p-5">
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  Portfolio &amp; GitHub
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[var(--text-primary)] tabular-nums">
                  15 Works · 9 Repos
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Full-Stack, AI/ML, Hackathons &amp; Research
                </p>
              </div>
              <div className="p-5">
                <p className="font-mono text-xs text-[var(--text-muted)]">Coursera History</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[var(--text-primary)] tabular-nums">
                  21 Courses
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  100% Complete (Nov 2026)
                </p>
              </div>
              <div className="p-5">
                <p className="font-mono text-xs text-[var(--text-muted)]">Work Availability</p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[var(--accent)] tabular-nums">
                  On-Site &amp; Remote
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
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
                <p className="font-mono text-xs text-[var(--accent)]">
                  Selected Engineering &amp; AI
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Projects, Hackathons &amp; Research
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
                  Select any 3D card to open its engineering notebook drawer with stack,
                  datasets, reported findings, status, and links.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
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
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab} ({categoryCounts[tab] ?? 0})
                    </button>
                  );
                })}
              </div>
            </div>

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
        <section id="education" className="border-t border-[var(--border-hairline)] py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs text-[var(--accent)]">Engineering Profile</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  About Me
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {PROFILE.aboutParagraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="font-mono text-xs text-[var(--accent)]">Academic Foundation</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  Education
                </h2>
                <div className="mt-5 space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
                    >
                      <div className="flex items-start gap-3">
                        <GraduationCap
                          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                            {edu.degree}
                          </h3>
                          <p className="mt-1 text-sm text-[var(--text-secondary)]">
                            {edu.institution} · {edu.location}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[var(--border-hairline)] pt-3.5 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                        <span className="text-[var(--accent)]">CGPA: {edu.cgpa}</span>
                        <span aria-hidden="true">·</span>
                        <span>{edu.timeline}</span>
                      </div>
                      <p className="mt-2 text-xs text-[var(--text-muted)]">{edu.focus}</p>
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

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onCopyEmail={handleCopyEmail}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        onOpenProject={(proj) => setSelectedProject(proj)}
        themeMode={themeMode}
        onToggleThemeMode={() =>
          setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
        onSelectPalette={(pal) => setPaletteId(pal)}
      />
    </div>
  );
}
