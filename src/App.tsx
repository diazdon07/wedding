/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { GalleryPhoto } from './types/wedding';
import {
  defaultWeddingConfig,
  initialGalleryPhotos,
  initialGuestWishes,
} from './data/weddingData';
import { useLiveList } from './utils/storage';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { CountdownTimer } from './components/CountdownTimer';
import { OurStory } from './components/OurStory';
import { ScheduleDetails } from './components/ScheduleDetails';
import { PhotoGallery } from './components/PhotoGallery';
import { Guestbook } from './components/Guestbook';
import { Entourage } from './components/Entourage';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';

function keepHigherLikeCount(saved: GalleryPhoto, sourceItem: GalleryPhoto): GalleryPhoto {
  return { ...sourceItem, likes: Math.max(sourceItem.likes, saved.likes) };
}

export default function App() {
  const config = defaultWeddingConfig;

  useEffect(() => {
    const sections = document.querySelectorAll('main > section:not(:first-child)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('motion-ready');
    if (reduce) {
      sections.forEach((section) => section.classList.add('is-in'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: '0px 0px -48px 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const [photos, setPhotos] = useLiveList(
    initialGalleryPhotos,
    'wedding_template_photos',
    keepHigherLikeCount,
  );

  const handleLikePhoto = (id: string) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAF7F7] text-slate-800">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:text-slate-900 focus:px-4 focus:py-2 focus:rounded-full"
      >
        Skip to content
      </a>
      <Navigation config={config} />

      <main id="content" className="flex-1">
        <Hero config={config} />
        <CountdownTimer config={config} />
        <OurStory config={config} />
        <ScheduleDetails config={config} />
<<<<<<< HEAD
        <Entourage config={config} />
        <PhotoGallery photos={photos} onLikePhoto={handleLikePhoto} />
        {/* <Guestbook config={config} wishes={initialGuestWishes} /> */}
=======
        <Guestbook config={config} wishes={initialGuestWishes} />
        <Entourage config={config} />
        <PhotoGallery photos={photos} onLikePhoto={handleLikePhoto} />
>>>>>>> 886ab78c5a7e3e1c631b98aa93f94d755fcf5c4c
        <FAQSection />
      </main>

      <Footer config={config} />
    </div>
  );
}
