import { useState, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, Orbit, Terminal } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

export function SkillsSection3D() {
  const [viewMode, setViewMode] = useState<'grid' | 'orbit'>('orbit');
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [cardTilt, setCardTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const total = SKILL_GROUPS.length;

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const handleCardMove = (idx: number, e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setHoveredCard(idx);
    setCardTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 6).toFixed(2)),
    });
  };

  const handleCardLeave = () => {
    setHoveredCard(null);
    setCardTilt({ rx: 0, ry: 0 });
  };

  return (
    <section id="skills" className="border-t border-[var(--border-hairline)] py-20 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs text-[var(--accent)]">Technical Stack</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Skills Matrix
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Explore all 7 engineering domains in an interactive 3D stage or full matrix grid.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Skills view mode"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'orbit'}
              onClick={() => setViewMode('orbit')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'orbit'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
              <span>3D Stage</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'grid'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Full Grid</span>
            </button>
          </div>
        </div>

        {viewMode === 'orbit' ? (
          <div className="mt-10">
            <div
              className="relative mx-auto flex h-[310px] w-full items-center justify-center sm:h-[290px]"
              style={{ perspective: '1200px' }}
            >
              {SKILL_GROUPS.map((group, idx) => {
                let offset = idx - activeIdx;
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                const absOffset = Math.abs(offset);
                const isVisible = absOffset <= 2;
                const translateX = offset * 240;
                const translateZ = -absOffset * 130;
                const rotateY = -offset * 22;
                const scale = offset === 0 ? 1 : Math.max(0.76, 1 - absOffset * 0.12);
                const opacity = offset === 0 ? 1 : absOffset === 1 ? 0.65 : 0.25;

                return (
                  <button
                    key={group.category}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-hidden={!isVisible}
                    tabIndex={isVisible ? 0 : -1}
                    style={{
                      transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity: isVisible ? opacity : 0,
                      zIndex: 10 - absOffset,
                      pointerEvents: isVisible ? 'auto' : 'none',
                    }}
                    className={`absolute w-[90%] max-w-[420px] rounded-xl border p-6 text-left transition-[transform,opacity,border-color,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                      offset === 0
                        ? 'border-[var(--accent)]/60 bg-[var(--bg-surface)] shadow-xl'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-[var(--accent)] tabular-nums">
                        {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                      </span>
                      <Terminal className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
                      {group.category}
                    </h3>

                    <p className="mt-4 font-mono text-xs leading-loose text-[var(--text-secondary)]">
                      {group.items.join('  ·  ')}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5 sm:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {SKILL_GROUPS.map((group, idx) => (
                  <button
                    key={group.category}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeIdx === idx
                        ? 'border-[var(--accent)]/50 bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {group.category}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous skill domain"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next skill domain"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => {
              const isHovered = hoveredCard === idx;
              return (
                <div
                  key={group.category}
                  onMouseMove={(e) => handleCardMove(idx, e)}
                  onMouseLeave={handleCardLeave}
                  style={{
                    transform: isHovered
                      ? `perspective(900px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg) translateZ(6px)`
                      : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
                  }}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[var(--accent)]/55 hover:bg-[var(--bg-elevated)]"
                >
                  <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {group.category}
                  </h3>
                  <p className="mt-3 font-mono text-xs leading-loose text-[var(--text-secondary)]">
                    {group.items.join('  ·  ')}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
