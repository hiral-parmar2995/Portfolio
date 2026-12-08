import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Copy,
  ExternalLink,
  ArrowRight,
  FolderGit2,
  Hash,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_WORKS,
  PROFILE,
  type PortfolioWork,
  type WorkCategory,
} from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onSelectCategory: (cat: 'All' | WorkCategory) => void;
  onOpenProject: (project: PortfolioWork) => void;
}

interface PaletteCommand {
  id: string;
  group: 'Quick Actions' | 'Filter Work' | 'Projects & Hackathons' | 'Sections';
  label: string;
  hint?: string;
  icon: 'copy' | 'external' | 'hash' | 'project';
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onCopyEmail,
  onSelectCategory,
  onOpenProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<PaletteCommand[]>(() => {
    const jumpTo = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const filterAndScroll = (cat: 'All' | WorkCategory) => {
      onSelectCategory(cat);
      onClose();
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    };

    const base: PaletteCommand[] = [
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: 'copy',
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'open-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: 'github.com/hiral-parmar2995',
        icon: 'external',
        action: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com/in/hiral-parmar-1582453a2',
        icon: 'external',
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'filter-all',
        group: 'Filter Work',
        label: 'Show All Work',
        hint: '15 items',
        icon: 'hash',
        action: () => filterAndScroll('All'),
      },
      {
        id: 'filter-fullstack',
        group: 'Filter Work',
        label: 'Filter: Full-Stack & Software',
        hint: 'MERN, MEAN, React Native, Django, .NET',
        icon: 'hash',
        action: () => filterAndScroll('Full-Stack & Software'),
      },
      {
        id: 'filter-aiml',
        group: 'Filter Work',
        label: 'Filter: AI & ML',
        hint: 'PyTorch, Cybersecurity, NLP',
        icon: 'hash',
        action: () => filterAndScroll('AI & ML'),
      },
      {
        id: 'filter-hackathons',
        group: 'Filter Work',
        label: 'Filter: Hackathons & Innovation',
        hint: 'ProofPath, LedgerLine, SupeRR',
        icon: 'hash',
        action: () => filterAndScroll('Hackathons & Innovation'),
      },
      {
        id: 'filter-research',
        group: 'Filter Work',
        label: 'Filter: Research & Analytics',
        hint: 'CICIDS2017 & Cricket Analytics',
        icon: 'hash',
        action: () => filterAndScroll('Research & Analytics'),
      },
      {
        id: 'sec-education',
        group: 'Sections',
        label: 'Jump to Education & About',
        hint: 'L.J. University MSc IT',
        icon: 'hash',
        action: () => jumpTo('education'),
      },
      {
        id: 'sec-skills',
        group: 'Sections',
        label: 'Jump to Technical Skills Matrix',
        hint: '7 categories',
        icon: 'hash',
        action: () => jumpTo('skills'),
      },
      {
        id: 'sec-courses',
        group: 'Sections',
        label: 'Jump to Coursera Courses & Certificates',
        hint: '21 completed courses',
        icon: 'hash',
        action: () => jumpTo('courses'),
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        label: 'Jump to Contact',
        hint: 'On-Site, Hybrid & Remote · 9:30–5:30 IST',
        icon: 'hash',
        action: () => jumpTo('contact'),
      },
    ];

    const projectCmds: PaletteCommand[] = PORTFOLIO_WORKS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects & Hackathons',
      label: p.title,
      hint: p.category,
      icon: 'project',
      action: () => {
        onOpenProject(p);
        onClose();
      },
    }));

    return [...base, ...projectCmds];
  }, [onClose, onCopyEmail, onOpenProject, onSelectCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        (cmd.hint && cmd.hint.toLowerCase().includes(q)) ||
        cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div onClick={onClose} className="fixed inset-0 bg-black/75" />

      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-[#27272A] bg-[#0D0D10] shadow-2xl">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[#1F1F23] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, project, or section..."
            aria-label="Command search"
            className="w-full bg-transparent text-sm text-[#F4F4F5] placeholder-[#71717A] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#1F1F23] text-[#A1A1AA] hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-[#A1A1AA]">
              No matching commands found.
            </p>
          ) : (
            filtered.map((cmd, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={cmd.action}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? 'bg-[#10B981]/15 text-[#F4F4F5]'
                      : 'text-[#D4D4D8] hover:bg-[#141418]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {cmd.icon === 'copy' ? (
                      <Copy className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                    ) : cmd.icon === 'external' ? (
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-[#10B981]"
                        aria-hidden="true"
                      />
                    ) : cmd.icon === 'project' ? (
                      <FolderGit2
                        className="h-4 w-4 shrink-0 text-[#A1A1AA]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Hash className="h-4 w-4 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
                    )}
                    <span className="truncate font-medium">{cmd.label}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {cmd.hint && (
                      <span className="hidden sm:inline font-mono text-xs text-[#71717A]">
                        {cmd.hint}
                      </span>
                    )}
                    {isSelected && (
                      <ArrowRight className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className="flex items-center justify-between border-t border-[#1F1F23] bg-[#0A0A0B] px-4 py-2 text-[11px] font-mono text-[#71717A]">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
