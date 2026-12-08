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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-5">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {project.category} · {project.categoryLabel}
                </p>
                <h2
                  id="drawer-project-title"
                  className="mt-1.5 font-display text-xl font-semibold leading-snug text-[var(--text-primary)]"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border-hairline)] pb-5 text-sm">
                <div className="flex items-center gap-2">
                  {project.statusTone === 'completed' ? (
                    <CheckCircle2 className="h-4 w-4 text-[var(--status-ok)]" aria-hidden="true" />
                  ) : project.statusTone === 'concept' ? (
                    <AlertCircle className="h-4 w-4 text-[var(--status-warn)]" aria-hidden="true" />
                  ) : (
                    <Clock className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  )}
                  <span
                    className={
                      project.statusTone === 'completed'
                        ? 'font-medium text-[var(--status-ok)]'
                        : project.statusTone === 'concept'
                          ? 'font-medium text-[var(--status-warn)]'
                          : 'font-medium text-[var(--text-secondary)]'
                    }
                  >
                    {project.statusLabel}
                  </span>
                </div>

                {project.dateOrContext && (
                  <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                    {project.dateOrContext}
                  </span>
                )}
              </div>

              <section>
                <h3 className="text-xs font-medium tracking-wide text-[var(--text-muted)]">
                  Overview
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.description}
                </p>
              </section>

              {project.datasetOrScope && (
                <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                  <h3 className="text-xs font-medium text-[var(--text-muted)]">
                    Dataset &amp; Analysis Scope
                  </h3>
                  <p className="mt-1 font-mono text-sm text-[var(--text-primary)] tabular-nums">
                    {project.datasetOrScope}
                  </p>
                </section>
              )}

              <section>
                <h3 className="text-xs font-medium text-[var(--text-muted)]">
                  Technical Areas &amp; Components
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {project.findings && project.findings.length > 0 && (
                <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                  <h3 className="text-xs font-medium text-[var(--accent)]">
                    Reported Findings
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {project.findings.map((finding) => (
                      <li
                        key={finding}
                        className="text-sm leading-relaxed text-[var(--text-secondary)] tabular-nums"
                      >
                        {finding}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <h3 className="text-xs font-medium text-[var(--text-muted)]">
                  Technologies &amp; Methods
                </h3>
                <p className="mt-2.5 font-mono text-xs leading-loose text-[var(--text-secondary)]">
                  {project.technologies.join('  /  ')}
                </p>
              </section>

              {project.note && (
                <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed text-[var(--text-muted)]">
                  <strong className="font-medium text-[var(--text-primary)]">Note: </strong>
                  {project.note}
                </section>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.links && project.links.length > 0 ? (
                  project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent)]/45 bg-[var(--accent-soft)] px-4 py-2 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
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
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    External repository link not attached
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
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
