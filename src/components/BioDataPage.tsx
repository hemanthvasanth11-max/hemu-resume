import React, { useState } from 'react';
import { Printer, User } from 'lucide-react';
import type { ProfileData } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface BioDataPageProps {
  profile: ProfileData;
  onPrint: () => void;
}

export const BioDataPage: React.FC<BioDataPageProps> = ({
  profile,
  onPrint,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const phoneHref = `tel:${profile.phone.replace(/[^\d+]/g, '')}`;

  const personalRows: { label: string; value: React.ReactNode }[] = [
    { label: 'Full Name', value: profile.shortName },
    {
      label: 'Register / Roll Number',
      value: (
        <span className="font-mono text-[14px] tabular-nums">
          {profile.registerNumber}
        </span>
      ),
    },
    { label: 'Date of Birth', value: profile.dateOfBirth },
    {
      label: 'Email Address',
      value: (
        <a
          href={`mailto:${profile.email}`}
          className="text-blue-600 hover:underline"
        >
          {profile.email}
        </a>
      ),
    },
    {
      label: 'Contact Number',
      value: (
        <a
          href={phoneHref}
          className="font-mono text-[14px] text-neutral-900 tabular-nums hover:text-blue-600 hover:underline"
        >
          {profile.phone}
        </a>
      ),
    },
    { label: 'Location', value: profile.location },
  ];

  const academicRows: { label: string; value: string }[] = [
    {
      label: 'Degree & Program',
      value: 'Bachelor of Engineering in Computer Science and Engineering',
    },
    {
      label: 'Institution',
      value: 'PES Institute of Technology and Management, Shimoga',
    },
    { label: 'Academic CGPA', value: `${profile.cgpa} (${profile.cgpaCaption})` },
    { label: 'Current Semester', value: profile.semester },
  ];

  return (
    <main className="print-container mx-auto max-w-[1160px] px-5 pt-10 pb-8 sm:px-8 sm:pt-12">
      {/* Header Row (hidden in print) */}
      <div className="no-print flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-neutral-500">
            <span>Personal Dossier</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Register No. {profile.registerNumber}
            </span>
          </p>
          <h1 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-neutral-950">
            Bio-Data
          </h1>
        </div>

        <button
          type="button"
          onClick={onPrint}
          className="inline-flex min-h-[40px] w-fit cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 active:bg-blue-800"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Print Bio-Data</span>
        </button>
      </div>

      <div className="no-print mt-7 border-t border-neutral-200" />

      {/* Bio-Data Dossier Card */}
      <article className="print-sheet mt-8 rounded-xl border border-neutral-200 bg-white px-6 py-10 sm:px-12 sm:py-12">
        {/* Top Split Header */}
        <header className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Bio-Data Record
            </p>
            <h2 className="mt-2 font-serif text-[32px] leading-[1.15] font-semibold tracking-[-0.015em] text-neutral-950 sm:text-[42px]">
              {profile.shortName}
            </h2>
            <p className="mt-2 text-[16px] text-neutral-700">
              {profile.roleTitle}
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-neutral-500">
              <span>{profile.degreeLine}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[12.5px] tabular-nums">
                {profile.registerNumber}
              </span>
              <span aria-hidden="true">·</span>
              <span>{profile.location}</span>
            </p>
          </div>

          <div className="h-36 w-32 shrink-0 overflow-hidden rounded-lg bg-neutral-100 sm:h-40 sm:w-36">
            {!imgFailed ? (
              <img
                src={profile.photoUrl}
                alt={`Passport portrait of ${profile.fullName}`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-neutral-100 text-neutral-400">
                <User className="h-10 w-10" aria-hidden="true" />
              </div>
            )}
          </div>
        </header>

        <hr className="my-8 border-0 border-t border-neutral-900" />

        {/* 01. Personal Particulars */}
        <section aria-labelledby="personal-particulars-heading">
          <h3
            id="personal-particulars-heading"
            className="text-[16px] font-bold tracking-tight text-neutral-950"
          >
            01. Personal Particulars
          </h3>
          <dl className="mt-4 divide-y divide-neutral-200 border-t border-neutral-200">
            {personalRows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[240px_1fr] sm:gap-6"
              >
                <dt className="text-[14px] font-medium text-neutral-500">
                  {row.label}
                </dt>
                <dd className="text-[14px] font-medium text-neutral-900">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 02. Academic Details */}
        <section
          aria-labelledby="academic-details-heading"
          className="mt-10"
        >
          <h3
            id="academic-details-heading"
            className="text-[16px] font-bold tracking-tight text-neutral-950"
          >
            02. Academic Details
          </h3>
          <dl className="mt-4 divide-y divide-neutral-200 border-t border-neutral-200">
            {academicRows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[240px_1fr] sm:gap-6"
              >
                <dt className="text-[14px] font-medium text-neutral-500">
                  {row.label}
                </dt>
                <dd className="text-[14px] font-medium text-neutral-900">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 03. Educational Qualifications */}
        <section
          aria-labelledby="edu-qualifications-heading"
          className="mt-10"
        >
          <h3
            id="edu-qualifications-heading"
            className="text-[16px] font-bold tracking-tight text-neutral-950"
          >
            03. Educational Qualifications
          </h3>
          <div className="mt-4 overflow-x-auto border-t border-neutral-200">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-neutral-200 text-neutral-500">
                  <th className="py-3 pr-4 font-semibold">Qualification</th>
                  <th className="py-3 pr-4 font-semibold">Institution</th>
                  <th className="py-3 pr-4 font-semibold">Year</th>
                  <th className="py-3 text-right font-semibold">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {profile.education.map((edu, index) => (
                  <tr key={`${edu.degree}-${index}`}>
                    <td className="py-3.5 pr-4 font-medium text-neutral-950">
                      {edu.degree}
                    </td>
                    <td className="py-3.5 pr-4 text-neutral-700">
                      {edu.institution}
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-[13px] whitespace-nowrap text-neutral-700 tabular-nums">
                      {edu.period}
                    </td>
                    <td className="py-3.5 text-right font-mono text-[13px] whitespace-nowrap text-neutral-700 tabular-nums">
                      {edu.score ?? `${profile.cgpa} CGPA`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 04. Online Profiles */}
        <section aria-labelledby="online-profiles-heading" className="mt-10">
          <h3
            id="online-profiles-heading"
            className="text-[16px] font-bold tracking-tight text-neutral-950"
          >
            04. Online Profiles
          </h3>
          <dl className="mt-4 divide-y divide-neutral-200 border-t border-neutral-200">
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[240px_1fr] sm:gap-6">
              <dt className="text-[14px] font-medium text-neutral-500">
                LinkedIn
              </dt>
              <dd className="text-[14px]">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[32px] items-center gap-1.5 font-medium text-neutral-950 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <LinkedInIcon className="h-4 w-4 shrink-0 text-neutral-950" />
                  <span className="text-blue-600 hover:underline">
                    {profile.linkedinLabel}
                  </span>
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[240px_1fr] sm:gap-6">
              <dt className="text-[14px] font-medium text-neutral-500">
                GitHub
              </dt>
              <dd className="text-[14px]">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[32px] items-center gap-1.5 font-medium text-neutral-950 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0 text-neutral-950" />
                  <span className="text-blue-600 hover:underline">
                    {profile.githubLabel}
                  </span>
                </a>
              </dd>
            </div>
          </dl>
        </section>
      </article>
    </main>
  );
};
