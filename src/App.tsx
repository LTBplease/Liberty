import { useEffect, useState } from 'react';
import { CarsSection } from './components/CarsSection';
import { ContactSection } from './components/ContactSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { LightboxModal, type LightboxPayload } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { PartnersSection } from './components/PartnersSection';
import { ProjectsSection } from './components/ProjectsSection';
import { StorySection } from './components/StorySection';
import {
  CONTENT_BY_LANG,
  type CarProfile,
  type Language,
  type LegalDocument,
  type ProjectStudy,
} from './data/brandData';

const LANGUAGE_STORAGE_KEY = 'destiny_classic_lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'fr') {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'fr';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);
  const [activeLegalDocId, setActiveLegalDocId] = useState<
    LegalDocument['id'] | null
  >(null);

  const content = CONTENT_BY_LANG[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.meta.title;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, content.meta.title]);

  const handleToggleLanguage = () => {
    setLang((prev) => (prev === 'fr' ? 'en' : 'fr'));
  };

  const handleInspectCar = (car: CarProfile) => {
    setLightboxItem({
      title: `${car.name} — ${car.model}`,
      subtitle: `${car.generation} · ${car.character}`,
      image: car.image,
      imageAlt: car.imageAlt,
      description: car.narrative,
    });
  };

  const handleSelectStudy = (study: ProjectStudy) => {
    setLightboxItem({
      title: study.title,
      subtitle: `${study.categoryLabel} · ${study.location} · ${study.year}`,
      image: study.image,
      imageAlt: study.imageAlt,
      description: study.editorialNote,
    });
  };

  return (
    <div className="min-h-screen bg-[#101010] text-[#F3EFE4]">
      <Navbar
        lang={lang}
        content={content}
        onToggleLanguage={handleToggleLanguage}
      />

      <main>
        <HeroSection content={content} />
        <StorySection content={content} />
        <ExpertiseSection content={content} />
        <CarsSection content={content} onInspectCar={handleInspectCar} />
        <ProjectsSection content={content} onSelectStudy={handleSelectStudy} />
        <PartnersSection content={content} />
        <ContactSection lang={lang} content={content} />
      </main>

      <Footer
        content={content}
        onOpenLegal={(docId) => setActiveLegalDocId(docId)}
      />

      <LightboxModal
        item={lightboxItem}
        closeLabel={content.modals.closeLightboxLabel}
        onClose={() => setLightboxItem(null)}
      />

      <LegalModal
        document={activeLegalDocId ? content.modals.legalDocs[activeLegalDocId] : null}
        closeLabel={content.modals.closeButtonLabel}
        onClose={() => setActiveLegalDocId(null)}
      />
    </div>
  );
}
