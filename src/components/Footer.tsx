import React from 'react';
import type { PageId, ProfileData } from '../data/profile';

interface FooterProps {
  profile: ProfileData;
  onNavigate: (page: PageId) => void;
  onOpenEdit: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  profile,
  onNavigate,
  onOpenEdit,
}) => {
  return (
    <footer className="no-print mt-16 border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-6 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="space-y-1.5">
          <p className="text-[15px] font-bold tracking-tight text-neutral-950">
            {profile.shortName}
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-neutral-500">
            <span>{profile.location}</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-blue-600 hover:underline"
            >
              {profile.email}
            </a>
            <span aria-hidden="true">·</span>
            <span>© {profile.copyrightYear}</span>
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-[13px] font-medium"
        >
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('overview');
            }}
            className="whitespace-nowrap text-neutral-600 transition-colors hover:text-neutral-950"
          >
            Overview
          </a>
          <a
            href="#resume"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('resume');
            }}
            className="whitespace-nowrap text-neutral-600 transition-colors hover:text-neutral-950"
          >
            Resume
          </a>
          <a
            href="#biodata"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('biodata');
            }}
            className="whitespace-nowrap text-neutral-600 transition-colors hover:text-neutral-950"
          >
            Bio-Data
          </a>
          <button
            type="button"
            onClick={onOpenEdit}
            className="cursor-pointer whitespace-nowrap font-semibold text-blue-600 transition-colors hover:text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Edit Profile
          </button>
        </nav>
      </div>
    </footer>
  );
};
