import { useState } from 'react';
import { Command, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Courses', href: '#courses' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F1F23] bg-[#0A0A0B]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-base font-semibold tracking-tight text-[#F4F4F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981]"
        >
          Hiral Parmar
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Command Palette Trigger) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1F1F23] bg-[#121215] px-3 py-1.5 text-xs font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#10B981]/60 hover:bg-[#16161A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981]"
          >
            <Command className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
            <span>Quick Jump</span>
            <kbd className="hidden sm:inline-block rounded border border-[#27272A] bg-[#0A0A0B] px-1.5 py-0.5 font-mono text-[11px] text-[#A1A1AA]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F1F23] bg-[#121215] text-[#A1A1AA] md:hidden hover:text-[#F4F4F5]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[#1F1F23] bg-[#0A0A0B] px-4 py-3 md:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-[#A1A1AA] hover:bg-[#141417] hover:text-[#F4F4F5]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
