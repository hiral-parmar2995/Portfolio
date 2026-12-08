import { useEffect } from 'react';
import { X, ExternalLink, FolderGit2, Video, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { PortfolioWork } from '../data/portfolioData';

interface ProjectDrawerProps {
  project: PortfolioWork | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75"
          />

          {/* Slide-over engineering notebook panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[#1F1F23] bg-[#0B0B0D] text-[#F4F4F5] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#1F1F23] px-6 py-5">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#A1A1AA]">
                  {project.category} · {project.categoryLabel}
                </p>
                <h2
                  id="drawer-project-title"
                  className="mt-1.5 font-display text-xl font-semibold leading-snug text-[#F4F4F5]"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1F1F23] bg-[#121215] text-[#A1A1AA] transition-colors hover:border-[#2E2E35] hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-[#10B981]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {/* Status & Timeline Row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#1F1F23] pb-5 text-sm">
                <div className="flex items-center gap-2">
                  {project.statusTone === 'completed' ? (
                    <CheckCircle2 className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  ) : project.statusTone === 'concept' ? (
                    <AlertCircle className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  ) : (
                    <Clock className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                  )}
                  <span
                    className={
                      project.statusTone === 'completed'
                        ? 'font-medium text-[#10B981]'
                        : project.statusTone === 'concept'
                          ? 'font-medium text-amber-400'
                          : 'font-medium text-[#D4D4D8]'
                    }
                  >
                    {project.statusLabel}
                  </span>
                </div>

                {project.dateOrContext && (
                  <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                    {project.dateOrContext}
                  </span>
                )}
              </div>

              {/* Overview */}
              <section>
                <h3 className="text-xs font-medium tracking-wide text-[#A1A1AA]">
                  Overview
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E4E4E7]">
                  {project.description}
                </p>
              </section>

              {/* Dataset / Scope */}
              {project.datasetOrScope && (
                <section className="rounded-lg border border-[#1F1F23] bg-[#111114] p-4">
                  <h3 className="text-xs font-medium text-[#A1A1AA]">Dataset & Analysis Scope</h3>
                  <p className="mt-1 font-mono text-sm text-[#F4F4F5] tabular-nums">
                    {project.datasetOrScope}
                  </p>
                </section>
              )}

              {/* Technical Areas / Components */}
              <section>
                <h3 className="text-xs font-medium text-[#A1A1AA]">
                  Technical Areas & Components
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D8]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#10B981]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Quantitative Findings (if applicable, e.g., SupeRR Selector) */}
              {project.findings && project.findings.length > 0 && (
                <section className="rounded-lg border border-[#1F1F23] bg-[#111114] p-4">
                  <h3 className="text-xs font-medium text-[#10B981]">
                    Reported Findings
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {project.findings.map((finding) => (
                      <li
                        key={finding}
                        className="text-sm leading-relaxed text-[#D4D4D8] tabular-nums"
                      >
                        {finding}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Stack */}
              <section>
                <h3 className="text-xs font-medium text-[#A1A1AA]">Technologies & Methods</h3>
                <p className="mt-2.5 font-mono text-xs leading-loose text-[#D4D4D8]">
                  {project.technologies.join('  /  ')}
                </p>
              </section>

              {/* Verification / Scope Note */}
              {project.note && (
                <section className="rounded-lg border border-[#27272A] bg-[#121215] p-4 text-xs leading-relaxed text-[#A1A1AA]">
                  <strong className="font-medium text-[#E4E4E7]">Note: </strong>
                  {project.note}
                </section>
              )}
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1F23] bg-[#0A0A0B] px-6 py-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.links && project.links.length > 0 ? (
                  project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#10B981]/50 bg-[#10B981]/10 px-4 py-2 text-xs font-medium text-[#10B981] transition-colors hover:bg-[#10B981]/20 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981]"
                    >
                      {link.type === 'github' ? (
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : link.type === 'video' ? (
                        <Video className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{link.label}</span>
                    </a>
                  ))
                ) : (
                  <span className="font-mono text-xs text-[#A1A1AA]">
                    External repository link not attached
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[#1F1F23] bg-[#121215] px-4 py-2 text-xs font-medium text-[#D4D4D8] transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                Close (Esc)
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
