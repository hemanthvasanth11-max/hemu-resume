import React, { useState } from 'react';
import { Mail, Phone, Printer } from 'lucide-react';
import type { ProfileData } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface ResumePageProps {
  profile: ProfileData;
  onPrint: () => void;
}

type ResumeViewMode = 'expanded' | 'a4';

export const ResumePage: React.FC<ResumePageProps> = ({ profile, onPrint }) => {
  const [viewMode, setViewMode] = useState<ResumeViewMode>('expanded');

  const phoneHref = `tel:${profile.phone.replace(/[^\d+]/g, '')}`;

  return (
    <main className="print-container mx-auto max-w-[1160px] px-5 pt-10 pb-8 sm:px-8 sm:pt-12">
      {/* Page Header & Controls (hidden in print) */}
      <div className="no-print">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-neutral-500">
          <span>Curriculum Vitae</span>
          <span aria-hidden="true">·</span>
          <span>Updated {profile.resumeUpdatedYear}</span>
        </p>

        <h1 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-neutral-950">
          Resume
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {/* Interactive View Switcher */}
          <div
            role="group"
            aria-label="Resume display mode"
            className="inline-flex items-center rounded-lg bg-neutral-100 p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('expanded')}
              aria-pressed={viewMode === 'expanded'}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-[13px] font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                viewMode === 'expanded'
                  ? 'bg-white font-semibold text-neutral-950 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              Expanded View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('a4')}
              aria-pressed={viewMode === 'a4'}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-[13px] font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                viewMode === 'a4'
                  ? 'bg-white font-semibold text-neutral-950 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-950'
              }`}
            >
              A4 Sheet Preview
            </button>
          </div>

          <button
            type="button"
            onClick={onPrint}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:bg-blue-800"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print Resume</span>
          </button>
        </div>

        <div className="mt-7 border-t border-neutral-200" />
      </div>

      {/* Resume Document Card */}
      <article
        className={`print-sheet mx-auto mt-8 rounded-xl border border-neutral-200 bg-white transition-all ${
          viewMode === 'a4'
            ? 'max-w-[794px] px-7 py-10 shadow-sm sm:px-12 sm:py-12'
            : 'w-full px-6 py-10 sm:px-12 sm:py-14'
        }`}
      >
        {/* Document Header */}
        <header className="text-center">
          <h2
            className={`font-extrabold tracking-[-0.025em] text-neutral-950 ${
              viewMode === 'a4'
                ? 'text-[28px] sm:text-[32px]'
                : 'text-[30px] sm:text-[38px]'
            }`}
          >
            {profile.fullName}
          </h2>
          <p className="mt-2 text-[15px] text-neutral-600">
            {profile.location}
          </p>

          {/* Contact Links Row */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[14px]">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded px-1 py-0.5 text-neutral-900 transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[32px]"
            >
              <Mail
                className="h-3.5 w-3.5 shrink-0 text-neutral-800"
                aria-hidden="true"
              />
              <span className="font-medium text-blue-600 hover:underline">
                {profile.email}
              </span>
            </a>

            <span
              aria-hidden="true"
              className="hidden text-neutral-300 sm:inline"
            >
              |
            </span>

            <a
              href={phoneHref}
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded px-1 py-0.5 font-medium text-neutral-900 transition-colors hover:bg-neutral-50 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[32px]"
            >
              <Phone
                className="h-3.5 w-3.5 shrink-0 text-neutral-800"
                aria-hidden="true"
              />
              <span className="tabular-nums">{profile.phone}</span>
            </a>

            <span
              aria-hidden="true"
              className="hidden text-neutral-300 sm:inline"
            >
              |
            </span>

            {/* LinkedIn: icon and text wrapped in one anchor */}
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open LinkedIn profile in a new tab"
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded px-1 py-0.5 text-neutral-950 transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[32px]"
            >
              <LinkedInIcon className="h-[15px] w-[15px] shrink-0 text-neutral-950" />
              <span className="font-medium text-blue-600 hover:underline">
                {profile.linkedinLabel}
              </span>
            </a>

            <span
              aria-hidden="true"
              className="hidden text-neutral-300 sm:inline"
            >
              |
            </span>

            {/* GitHub: icon and text wrapped in one anchor */}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub profile in a new tab"
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded px-1 py-0.5 text-neutral-950 transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-[32px]"
            >
              <GitHubIcon className="h-[15px] w-[15px] shrink-0 text-neutral-950" />
              <span className="font-medium text-blue-600 hover:underline">
                {profile.githubLabel}
              </span>
            </a>
          </div>
        </header>

        {/* Primary Horizontal Rule */}
        <hr className="my-7 border-0 border-t border-neutral-900" />

        {/* Career Summary */}
        <section aria-labelledby="career-summary-heading">
          <h3
            id="career-summary-heading"
            className="text-[16px] font-bold tracking-tight text-neutral-950"
          >
            Career Summary
          </h3>
          <p className="mt-3 text-[15px] leading-[1.7] text-neutral-700">
            {profile.careerSummary}
          </p>
        </section>

        <hr className="my-7 border-0 border-t border-neutral-200" />

        {/* Education */}
        <section aria-labelledby="education-heading">
          <h3
            id="education-heading"
            className="text-[16px] font-bold tracking-tight text-neutral-950"
          >
            Education
          </h3>
          <div className="mt-4 space-y-5">
            {profile.education.map((edu, index) => (
              <div
                key={`${edu.degree}-${index}`}
                className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
              >
                <div>
                  <h4 className="text-[15px] font-bold text-neutral-950">
                    {edu.degree}
                  </h4>
                  <p className="mt-0.5 text-[14px] text-neutral-600">
                    {edu.institution}
                  </p>
                </div>
                <div className="shrink-0 font-mono text-[13px] tabular-nums sm:text-right">
                  <p className="font-medium text-neutral-900">{edu.period}</p>
                  {edu.score && (
                    <p className="mt-0.5 text-neutral-600">{edu.score}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="my-7 border-0 border-t border-neutral-200" />

        {/* Projects */}
        <section aria-labelledby="projects-heading">
          <h3
            id="projects-heading"
            className="text-[16px] font-bold tracking-tight text-neutral-950"
          >
            Projects
          </h3>
          <div className="mt-4 space-y-4">
            {profile.projects.map((project, index) => (
              <div key={`${project.title}-${index}`}>
                <h4 className="text-[15px] font-bold text-neutral-950">
                  {project.title}
                </h4>
                <ul className="mt-2 list-disc pl-5 text-[15px] leading-[1.68] text-neutral-700">
                  <li>{project.description}</li>
                </ul>
              </div>
            ))}
          </div>
        </section>

        <hr className="my-7 border-0 border-t border-neutral-200" />

        {/* Technical Skills */}
        <section aria-labelledby="skills-heading">
          <h3
            id="skills-heading"
            className="text-[16px] font-bold tracking-tight text-neutral-950"
          >
            Technical Skills
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[1.65] text-neutral-700">
            <li>
              <strong className="font-bold text-neutral-950">
                Programming Languages :
              </strong>{' '}
              {profile.programmingLanguages}
            </li>
            <li>
              <strong className="font-bold text-neutral-950">
                Core Skills :
              </strong>{' '}
              {profile.coreSkills}
            </li>
            <li>
              <strong className="font-bold text-neutral-950">
                Soft Skills :
              </strong>{' '}
              {profile.softSkills}
            </li>
          </ul>
        </section>

        <hr className="my-7 border-0 border-t border-neutral-200" />

        {/* Certifications */}
        <section aria-labelledby="certifications-heading">
          <h3
            id="certifications-heading"
            className="text-[16px] font-bold tracking-tight text-neutral-950"
          >
            Certifications
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[1.65] text-neutral-700">
            {profile.certifications.map((cert, index) => {
              const colonIndex = cert.indexOf(':');
              if (colonIndex > -1) {
                const label = cert.slice(0, colonIndex + 1);
                const detail = cert.slice(colonIndex + 1).trim();
                return (
                  <li key={`${cert}-${index}`}>
                    <strong className="font-bold text-neutral-950">
                      {label}
                    </strong>{' '}
                    {detail}
                  </li>
                );
              }
              return <li key={`${cert}-${index}`}>{cert}</li>;
            })}
          </ul>
        </section>

        <hr className="my-7 border-0 border-t border-neutral-200" />

        {/* Key Achievements & Leadership */}
        <section aria-labelledby="achievements-heading">
          <h3
            id="achievements-heading"
            className="text-[16px] font-bold tracking-tight text-neutral-950"
          >
            Key Achievements &amp; Leadership
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[1.65] text-neutral-700">
            {profile.achievements.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
};
