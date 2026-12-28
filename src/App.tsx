import { useEffect, useState } from 'react';
import { BioDataPage } from './components/BioDataPage';
import { EditProfileDrawer } from './components/EditProfileDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OverviewPage } from './components/OverviewPage';
import { ResumePage } from './components/ResumePage';
import {
  DEFAULT_PROFILE,
  clearProfile,
  loadProfile,
  saveProfile,
  type PageId,
  type ProfileData,
} from './data/profile';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'resume') return 'resume';
  if (hash === 'biodata' || hash === 'bio-data') return 'biodata';
  return 'overview';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [profile, setProfile] = useState<ProfileData>(() => loadProfile());
  const [isEditOpen, setIsEditOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    saveProfile(updated);
  };

  const handleResetProfile = () => {
    clearProfile();
    setProfile(DEFAULT_PROFILE);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-950">
      <Header
        name={profile.shortName}
        activePage={activePage}
        onNavigate={handleNavigate}
        onPrint={handlePrint}
      />

      <div className="flex-1">
        {activePage === 'overview' && (
          <OverviewPage profile={profile} onNavigate={handleNavigate} />
        )}
        {activePage === 'resume' && (
          <ResumePage profile={profile} onPrint={handlePrint} />
        )}
        {activePage === 'biodata' && (
          <BioDataPage profile={profile} onPrint={handlePrint} />
        )}
      </div>

      <Footer
        profile={profile}
        onNavigate={handleNavigate}
        onOpenEdit={() => setIsEditOpen(true)}
      />

      <EditProfileDrawer
        isOpen={isEditOpen}
        profile={profile}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />
    </div>
  );
}
