import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, FolderGit2, Video, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import type { PortfolioWork } from '../data/portfolioData';

interface ProjectCardProps {
  project: PortfolioWork;
  onSelect: (project: PortfolioWork) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 6).toFixed(2)),
      gx: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      gy: Math.round(((e.clientY - rect.top) / rect.height) * 100),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const StatusIcon =
    project.statusTone === 'completed'
      ? CheckCircle2
      : project.statusTone === 'concept'
        ? AlertCircle
        : Clock;

  const statusColorClass =
    project.statusTone === 'completed'
      ? 'text-[var(--status-ok)]'
      : project.statusTone === 'concept'
        ? 'text-[var(--status-warn)]'
        : 'text-[var(--text-muted)]';

  const previewTech = project.technologies.slice(0, 5).join(' · ');
  const extraCount = project.technologies.length - 5;

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(8px)`
          : 'perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transformStyle: 'preserve-3d',
      }}
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-left transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[var(--accent)]/55 hover:bg-[var(--bg-elevated)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
    >
      {/* Subtle interactive specular light tracking pointer */}
      <div
        aria-hidden="true"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${tilt.gx}% ${tilt.gy}%, var(--accent-soft), transparent 65%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
      />

      <div className="relative" style={{ transform: 'translateZ(14px)' }}>
        <div className="flex items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <span className="truncate font-mono">{project.categoryLabel}</span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight text-[var(--text-primary)]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3">
          {project.summary}
        </p>

        {project.datasetOrScope && (
          <p className="mt-3 font-mono text-xs text-[var(--text-primary)] tabular-nums">
            Scope: {project.datasetOrScope}
          </p>
        )}
      </div>

      <div
        className="relative mt-5 border-t border-[var(--border-hairline)] pt-4"
        style={{ transform: 'translateZ(10px)' }}
      >
        <p className="font-mono text-xs leading-relaxed text-[var(--text-muted)]">
          {previewTech}
          {extraCount > 0 ? ` · +${extraCount} more` : ''}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className={`inline-flex items-center gap-1.5 font-medium ${statusColorClass}`}>
            <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{project.statusLabel}</span>
          </span>

          {project.links && project.links.length > 0 && (
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              {project.links.some((l) => l.type === 'github') && (
                <span className="inline-flex items-center gap-1">
                  <FolderGit2 className="h-3 w-3" aria-hidden="true" />
                  Repo
                </span>
              )}
              {project.links.some((l) => l.type === 'video') && (
                <span className="inline-flex items-center gap-1">
                  <Video className="h-3 w-3" aria-hidden="true" />
                  Demo
                </span>
              )}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
