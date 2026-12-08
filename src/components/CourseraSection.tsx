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
    <section id="courses" className="border-t border-[#1F1F23] py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs text-[#10B981]">
              Continuous Learning & Verification
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl">
              Coursera Courses & Certificates
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
              21 courses reported 100% complete in the November 2026 learning history, paired
              with structured credential verification slots for Coursera, hackathons, and academic
              records.
            </p>
          </div>

          {/* Segmented View Switcher */}
          <div
            role="tablist"
            aria-label="Courses and Certificates view"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#1F1F23] bg-[#101013] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'courses'}
              onClick={() => setActiveView('courses')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeView === 'courses'
                  ? 'bg-[#10B981]/15 text-[#10B981]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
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
                  ? 'bg-[#10B981]/15 text-[#10B981]'
                  : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              Certificates & Verification
            </button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A1A1AA]"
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
              className="w-full rounded-lg border border-[#1F1F23] bg-[#101013] py-2 pl-9 pr-3 text-sm text-[#F4F4F5] placeholder-[#71717A] focus:border-[#10B981] focus:outline-none"
            />
          </div>

          {activeView === 'courses' ? (
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                Showing {totalMatchedCourses} of 21 courses
              </span>
              <button
                type="button"
                onClick={toggleAllDomains}
                className="rounded-lg border border-[#1F1F23] bg-[#101013] px-3 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#2E2E35] hover:text-white whitespace-nowrap shrink-0"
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
                        ? 'border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]'
                        : 'border-[#1F1F23] bg-[#101013] text-[#A1A1AA] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        {/* Content Body */}
        {activeView === 'courses' ? (
          <div className="mt-6 space-y-3">
            {domains.length === 0 ? (
              <div className="rounded-xl border border-[#1F1F23] bg-[#101013] p-8 text-center text-sm text-[#A1A1AA]">
                No courses matched &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              domains.map(([domain, courses]) => {
                const isOpen = expandedDomains[domain] !== false;
                return (
                  <div
                    key={domain}
                    className="overflow-hidden rounded-xl border border-[#1F1F23] bg-[#101013]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleDomain(domain)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#141418]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-4 w-4 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
                        )}
                        <span className="font-display text-sm font-semibold text-[#F4F4F5] truncate">
                          {domain}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#A1A1AA] tabular-nums shrink-0">
                        {courses.length} {courses.length === 1 ? 'course' : 'courses'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#1F1F23] divide-y divide-[#1F1F23]">
                        {courses.map((course) => (
                          <div
                            key={course.id}
                            className="flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div className="flex items-baseline gap-3 min-w-0">
                              <span className="font-mono text-xs text-[#71717A] tabular-nums shrink-0">
                                {String(course.id).padStart(2, '0')}
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#F4F4F5]">
                                  {course.title}
                                </p>
                                <p className="mt-0.5 text-xs text-[#A1A1AA]">
                                  {course.organization}
                                </p>
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#10B981] shrink-0">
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
          <div className="mt-6 overflow-hidden rounded-xl border border-[#1F1F23] bg-[#101013]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#1F1F23] bg-[#0D0D10] text-xs font-medium text-[#A1A1AA]">
                    <th className="px-5 py-3.5">Certificate Title</th>
                    <th className="px-5 py-3.5">Issuing Organization</th>
                    <th className="px-5 py-3.5">Type</th>
                    <th className="px-5 py-3.5">Date / Eligibility</th>
                    <th className="px-5 py-3.5">Verification & Document</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F1F23]">
                  {filteredCertificates.map((cert) => (
                    <tr
                      key={cert.id}
                      onClick={() => setSelectedCert(cert)}
                      className="cursor-pointer transition-colors hover:bg-[#141418]"
                    >
                      <td className="px-5 py-3.5 font-medium text-[#F4F4F5]">
                        {cert.title}
                      </td>
                      <td className="px-5 py-3.5 text-[#A1A1AA]">{cert.issuer}</td>
                      <td className="px-5 py-3.5 font-mono text-xs text-[#D4D4D8]">
                        {cert.category}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-[#A1A1AA] tabular-nums">
                        {cert.issueDate}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                          <Link2 className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                          <span>{cert.credentialStatus}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredCertificates.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-5 py-8 text-center text-sm text-[#A1A1AA]">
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

      {/* Certificate Verification Slot Inspector Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <div
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 bg-black/75"
          />
          <div className="relative z-10 w-full max-w-lg rounded-xl border border-[#1F1F23] bg-[#0D0D10] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#1F1F23] pb-4">
              <div>
                <p className="font-mono text-xs text-[#10B981]">
                  {selectedCert.category} Verification Record
                </p>
                <h3
                  id="cert-modal-title"
                  className="mt-1 font-display text-lg font-semibold text-[#F4F4F5]"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate record"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#1F1F23] text-[#A1A1AA] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-[#1F1F23] pb-2.5">
                <dt className="text-[#A1A1AA]">Issuing Organization</dt>
                <dd className="text-right font-medium text-[#F4F4F5]">{selectedCert.issuer}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#1F1F23] pb-2.5">
                <dt className="text-[#A1A1AA]">Completion / Issue Date</dt>
                <dd className="text-right font-mono text-xs text-[#F4F4F5] tabular-nums">
                  {selectedCert.issueDate}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#1F1F23] pb-2.5">
                <dt className="text-[#A1A1AA]">Credential Verification URL</dt>
                <dd className="text-right font-mono text-xs text-[#10B981]">
                  {selectedCert.credentialUrl ?? selectedCert.credentialStatus}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#A1A1AA]">Certificate PDF / Image</dt>
                <dd className="inline-flex items-center gap-1.5 text-right font-mono text-xs text-[#A1A1AA]">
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
