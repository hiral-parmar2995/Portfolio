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
      ? 'text-[#10B981]'
      : project.statusTone === 'concept'
        ? 'text-amber-400'
        : 'text-[#A1A1AA]';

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
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[#1F1F23] bg-[#101013] p-6 text-left transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#10B981]/45 hover:bg-[#131317] focus-visible:outline-2 focus-visible:outline-[#10B981]"
    >
      {/* Subtle interactive specular light tracking pointer */}
      <div
        aria-hidden="true"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${tilt.gx}% ${tilt.gy}%, rgba(16, 185, 129, 0.08), transparent 65%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
      />

      <div className="relative" style={{ transform: 'translateZ(14px)' }}>
        {/* Quiet 1-line unboxed category kicker */}
        <div className="flex items-center justify-between gap-3 text-xs text-[#A1A1AA]">
          <span className="truncate font-mono">{project.categoryLabel}</span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10B981]"
            aria-hidden="true"
          />
        </div>

        {/* Title */}
        <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight text-[#F4F4F5] group-hover:text-white">
          {project.title}
        </h3>

        {/* Summary */}
        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA] line-clamp-3">
          {project.summary}
        </p>

        {/* Dataset / Scope line when present */}
        {project.datasetOrScope && (
          <p className="mt-3 font-mono text-xs text-[#D4D4D8] tabular-nums">
            Scope: {project.datasetOrScope}
          </p>
        )}
      </div>

      {/* Bottom metadata separated by hairline rule */}
      <div
        className="relative mt-5 border-t border-[#1F1F23] pt-4"
        style={{ transform: 'translateZ(10px)' }}
      >
        <p className="font-mono text-xs leading-relaxed text-[#A1A1AA]">
          {previewTech}
          {extraCount > 0 ? ` · +${extraCount} more` : ''}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className={`inline-flex items-center gap-1.5 font-medium ${statusColorClass}`}>
            <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{project.statusLabel}</span>
          </span>

          {project.links && project.links.length > 0 && (
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#A1A1AA]">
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
