import { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Search,
  CheckCircle2,
  FileText,
  Link2,
  X,
} from 'lucide-react';
import {
  COURSERA_COURSES,
  CERTIFICATE_RECORDS,
  type CertificateRecord,
  type CourseraCourse,
} from '../data/portfolioData';

export function CourseraSection() {
  const [activeView, setActiveView] = useState<'courses' | 'certificates'>('courses');
  const [searchQuery, setSearchQuery] = useState('');
  const [certFilter, setCertFilter] = useState<'All' | CertificateRecord['category']>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateRecord | null>(null);

  const domains = useMemo(() => {
    const map = new Map<string, CourseraCourse[]>();
    const q = searchQuery.trim().toLowerCase();

    for (const course of COURSERA_COURSES) {
      const matches =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.organization.toLowerCase().includes(q) ||
        course.domain.toLowerCase().includes(q);
      if (!matches) continue;

      const list = map.get(course.domain) ?? [];
      list.push(course);
      map.set(course.domain, list);
    }
    return Array.from(map.entries());
  }, [searchQuery]);

  const [expandedDomains, setExpandedDomains] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const course of COURSERA_COURSES) {
      initial[course.domain] = true;
    }
    return initial;
  });

  const allExpanded = domains.length > 0 && domains.every(([d]) => expandedDomains[d] !== false);

  const toggleDomain = (domain: string) => {
    setExpandedDomains((prev) => ({
      ...prev,
      [domain]: prev[domain] === false ? true : false,
    }));
  };

  const toggleAllDomains = () => {
    const nextState = !allExpanded;
    const updated: Record<string, boolean> = {};
    for (const course of COURSERA_COURSES) {
      updated[course.domain] = nextState;
    }
    setExpandedDomains(updated);
  };

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CERTIFICATE_RECORDS.filter((cert) => {
      const matchesCat = certFilter === 'All' || cert.category === certFilter;
      const matchesQuery =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [certFilter, searchQuery]);

  const totalMatchedCourses = domains.reduce((acc, [, list]) => acc + list.length, 0);

  return (
    <section id="courses" className="border-t border-[var(--border-hairline)] py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-[var(--accent)]">
              Continuous Learning &amp; Verification
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Coursera Courses &amp; Certificates
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
              21 courses reported 100% complete in the November 2026 learning history, paired
              with structured credential verification slots for Coursera, hackathons, and academic
              records.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Courses and Certificates view"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'courses'}
              onClick={() => setActiveView('courses')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'courses'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              Completed Courses (21)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'certificates'}
              onClick={() => setActiveView('certificates')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'certificates'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              Certificates &amp; Verification
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeView === 'courses'
                  ? 'Search 21 courses, organizations, domains...'
                  : 'Filter certificates by title or issuer...'
              }
              aria-label="Search courses or certificates"
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          {activeView === 'courses' ? (
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                Showing {totalMatchedCourses} of 21 courses
              </span>
              <button
                type="button"
                onClick={toggleAllDomains}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
              >
                {allExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', 'Coursera', 'Hackathon', 'Competition', 'Academic'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCertFilter(cat)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      certFilter === cat
                        ? 'border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        {activeView === 'courses' ? (
          <div className="mt-6 space-y-3">
            {domains.length === 0 ? (
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
                No courses matched &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              domains.map(([domain, courses]) => {
                const isOpen = expandedDomains[domain] !== false;
                return (
                  <div
                    key={domain}
                    className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleDomain(domain)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isOpen ? (
                          <ChevronDown
                            className="h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="font-display text-sm font-semibold text-[var(--text-primary)] truncate">
                          {domain}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                        {courses.length} {courses.length === 1 ? 'course' : 'courses'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                        {courses.map((course) => (
                          <div
                            key={course.id}
                            className="flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div className="flex items-baseline gap-3 min-w-0">
                              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                                {String(course.id).padStart(2, '0')}
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[var(--text-primary)]">
                                  {course.title}
                                </p>
                                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                                  {course.organization}
                                </p>
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--status-ok)] shrink-0">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>100% Complete · Nov 2026</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-muted)]">
                    <th className="px-5 py-3.5">Certificate Title</th>
                    <th className="px-5 py-3.5">Issuing Organization</th>
                    <th className="px-5 py-3.5">Type</th>
                    <th className="px-5 py-3.5">Date / Eligibility</th>
                    <th className="px-5 py-3.5">Verification &amp; Document</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {filteredCertificates.map((cert) => (
                    <tr
                      key={cert.id}
                      onClick={() => setSelectedCert(cert)}
                      className="cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
                    >
                      <td className="px-5 py-3.5 font-medium text-[var(--text-primary)]">
                        {cert.title}
                      </td>
                      <td className="px-5 py-3.5 text-[var(--text-secondary)]">{cert.issuer}</td>
                      <td className="px-5 py-3.5 font-mono text-xs text-[var(--text-secondary)]">
                        {cert.category}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                        {cert.issueDate}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                          <Link2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                          <span>{cert.credentialStatus}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredCertificates.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-5 py-8 text-center text-sm text-[var(--text-muted)]">
                        No certificate records matched your filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <div onClick={() => setSelectedCert(null)} className="fixed inset-0 bg-black/60" />
          <div className="relative z-10 w-full max-w-lg rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div>
                <p className="font-mono text-xs text-[var(--accent)]">
                  {selectedCert.category} Verification Record
                </p>
                <h3
                  id="cert-modal-title"
                  className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)]"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate record"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-[var(--border-hairline)] pb-2.5">
                <dt className="text-[var(--text-muted)]">Issuing Organization</dt>
                <dd className="text-right font-medium text-[var(--text-primary)]">
                  {selectedCert.issuer}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[var(--border-hairline)] pb-2.5">
                <dt className="text-[var(--text-muted)]">Completion / Issue Date</dt>
                <dd className="text-right font-mono text-xs text-[var(--text-primary)] tabular-nums">
                  {selectedCert.issueDate}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[var(--border-hairline)] pb-2.5">
                <dt className="text-[var(--text-muted)]">Credential Verification URL</dt>
                <dd className="text-right font-mono text-xs text-[var(--accent)]">
                  {selectedCert.credentialUrl ?? selectedCert.credentialStatus}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--text-muted)]">Certificate PDF / Image</dt>
                <dd className="inline-flex items-center gap-1.5 text-right font-mono text-xs text-[var(--text-muted)]">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{selectedCert.attachmentStatus}</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </section>
  );
}
