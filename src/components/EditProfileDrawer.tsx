import React, { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import type { ProfileData } from '../data/profile';

interface EditProfileDrawerProps {
  isOpen: boolean;
  profile: ProfileData;
  onClose: () => void;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
}

export const EditProfileDrawer: React.FC<EditProfileDrawerProps> = ({
  isOpen,
  profile,
  onClose,
  onSave,
  onReset,
}) => {
  const [draft, setDraft] = useState<ProfileData>(profile);

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = <K extends keyof ProfileData>(
    key: K,
    value: ProfileData[K]
  ) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-neutral-950/30 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <h2
            id="edit-profile-title"
            className="text-[17px] font-bold tracking-tight text-neutral-950"
          >
            Edit Profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit profile panel"
            className="cursor-pointer rounded-md p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
            <p className="text-[13px] text-neutral-500">
              Updates are saved locally in your browser.
            </p>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-[13px] font-semibold text-neutral-800">
                  Display Name
                </label>
                <input
                  type="text"
                  value={draft.shortName}
                  onChange={(e) => updateField('shortName', e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[14px] text-neutral-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[13px] font-semibold text-neutral-800">
                  Full Name (Resume)
                </label>
                <input
                  type="text"
                  value={draft.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[14px] text-neutral-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-[13px] font-semibold text-neutral-800">
                    CGPA
                  </label>
                  <input
                    type="text"
                    value={draft.cgpa}
                    onChange={(e) => updateField('cgpa', e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 font-mono text-[14px] text-neutral-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[13px] font-semibold text-neutral-800">
                    Semester
                  </label>
                  <input
                    type="text"
                    value={draft.semester}
                    onChange={(e) => updateField('semester', e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 font-mono text-[14px] text-neutral-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[13px] font-semibold text-neutral-800">
                  Email
                </label>
                <input
                  type="email"
                  value={draft.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[14px] text-neutral-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[13px] font-semibold text-neutral-800">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={draft.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 font-mono text-[14px] text-neutral-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[13px] font-semibold text-neutral-800">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  value={draft.linkedinUrl}
                  onChange={(e) => updateField('linkedinUrl', e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[14px] text-neutral-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[13px] font-semibold text-neutral-800">
                  GitHub Profile URL
                </label>
                <input
                  type="url"
                  value={draft.githubUrl}
                  onChange={(e) => updateField('githubUrl', e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[14px] text-neutral-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[13px] font-semibold text-neutral-800">
                  Career Summary
                </label>
                <textarea
                  rows={4}
                  value={draft.careerSummary}
                  onChange={(e) => updateField('careerSummary', e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[14px] leading-relaxed text-neutral-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-neutral-200 bg-neutral-50 px-6 py-4">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-medium text-neutral-600 transition-colors hover:bg-neutral-200/70 hover:text-neutral-950"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-lg border border-neutral-300 bg-white px-4 py-2 text-[13px] font-semibold text-neutral-800 transition-colors hover:bg-neutral-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
