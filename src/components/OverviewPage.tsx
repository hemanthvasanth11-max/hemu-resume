import React, { useState } from 'react';
import { ArrowRight, User } from 'lucide-react';
import type { PageId, ProfileData } from '../data/profile';

interface OverviewPageProps {
  profile: ProfileData;
  onNavigate: (page: PageId) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  profile,
  onNavigate,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <main className="mx-auto max-w-[1160px] px-5 pt-10 pb-8 sm:px-8 sm:pt-12">
      {/* Hero Metadata Kicker */}
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-neutral-500">
        <span>{profile.degreeLine}</span>
        <span aria-hidden="true">·</span>
        <span>{profile.classLabel}</span>
      </p>

      {/* Main Headline */}
      <h1 className="mt-4 max-w-3xl text-balance text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-neutral-950">
        {profile.roleTitle}
      </h1>

      {/* Lead Bio */}
      <p className="mt-5 max-w-[68ch] text-[16px] leading-[1.7] text-neutral-600 sm:text-[17px]">
        {profile.overviewBio}
      </p>

      {/* Hairline Divider & Actions */}
      <div className="mt-8 border-t border-neutral-200 pt-7">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('resume')}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-neutral-950 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            <span>View Resume</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('biodata')}
            className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-lg border border-neutral-200 bg-white px-5 py-2.5 text-[14px] font-semibold text-neutral-900 transition-colors hover:border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            View Bio-Data
          </button>
        </div>
      </div>

      {/* Hero Portrait */}
      <figure className="mt-10 overflow-hidden rounded-xl bg-neutral-100">
        {!imgFailed ? (
          <img
            src={profile.photoUrl}
            alt={`Portrait of ${profile.fullName}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="block max-h-[780px] w-full object-cover object-top"
          />
        ) : (
          <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-neutral-100 to-neutral-200 px-6 text-center text-neutral-500">
            <User className="h-12 w-12 text-neutral-400" aria-hidden="true" />
            <p className="text-[15px] font-semibold text-neutral-700">
              {profile.fullName}
            </p>
            <p className="text-[13px] text-neutral-500">{profile.roleTitle}</p>
          </div>
        )}
      </figure>

      {/* Two-Column Academic Metrics Strip */}
      <section
        aria-label="Academic highlights"
        className="mt-14 border-t border-b border-neutral-200"
      >
        <div className="grid grid-cols-1 divide-y divide-neutral-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="py-8 sm:pr-10">
            <p className="font-mono text-[38px] leading-none font-medium tracking-tight text-neutral-950 tabular-nums sm:text-[42px]">
              {profile.cgpa}
            </p>
            <p className="mt-3 text-[15px] font-semibold text-neutral-950">
              Academic CGPA
            </p>
            <p className="mt-1 text-[13px] text-neutral-500">
              {profile.cgpaCaption}
            </p>
          </div>

          <div className="py-8 sm:pl-10">
            <p className="font-mono text-[38px] leading-none font-medium tracking-tight text-neutral-950 tabular-nums sm:text-[42px]">
              {profile.semester}
            </p>
            <p className="mt-3 text-[15px] font-semibold text-neutral-950">
              Semester
            </p>
            <p className="mt-1 text-[13px] text-neutral-500">
              {profile.semesterCaption}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};
