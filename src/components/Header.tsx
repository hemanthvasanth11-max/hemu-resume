import React from 'react';
import { Printer } from 'lucide-react';
import type { PageId } from '../data/profile';

interface HeaderProps {
  name: string;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onPrint: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'resume', label: 'Resume' },
  { id: 'biodata', label: 'Bio-Data' },
];

export const Header: React.FC<HeaderProps> = ({
  name,
  activePage,
  onNavigate,
  onPrint,
}) => {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('overview');
          }}
          className="shrink-0 whitespace-nowrap text-[17px] font-bold tracking-tight text-neutral-950 transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          {name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 sm:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'font-semibold text-neutral-950'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[3px] left-0 h-[2px] rounded-full bg-blue-600"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:bg-blue-800"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Print PDF</span>
        </button>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center justify-center gap-8 border-t border-neutral-100 bg-white px-4 sm:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[40px] shrink-0 items-center whitespace-nowrap text-[14px] transition-colors ${
                isActive
                  ? 'font-semibold text-neutral-950'
                  : 'font-medium text-neutral-600 hover:text-neutral-950'
              }`}
            >
              {item.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-[2px] bg-blue-600"
                />
              )}
            </a>
          );
        })}
      </nav>
    </header>
  );
};
