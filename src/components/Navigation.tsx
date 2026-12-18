import { useEffect, useState } from 'react';
import { WeddingConfig } from '../types/wedding';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { weddingMusic } from '../utils/audio';

interface NavigationProps {
  config: WeddingConfig;
}

const links = [
  { href: '#story', label: 'Our Story' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#details', label: 'Venue' },
  { href: '#guestbook', label: 'Wishes' },
  { href: '#entourage', label: 'Entourage' },
];

export function Navigation({
  config,
}: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [musicError, setMusicError] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    weddingMusic.startOnVisit(config.musicUrl ?? '');
    return weddingMusic.subscribe((playing, error) => {
      setIsAudioPlaying(playing);
      setMusicError(error);
    });
  }, [config.musicUrl]);

  const toggleMusic = () => {
    void weddingMusic.toggle(config.musicUrl ?? '');
  };

  const coupleShortName = `${config.groomName.split(' ')[0]} & ${config.brideName.split(' ')[0]}`;
  const solid = isScrolled || menuOpen;
  const hasMusic = Boolean(config.musicUrl?.trim());

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        solid
          ? 'bg-[#FAF7F7]/95 backdrop-blur-md shadow-xs border-b border-rose-100 py-3 text-slate-800'
          : 'bg-transparent py-4 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-6">
        <a
          href="#content"
          className={`text-2xl md:text-3xl font-serif tracking-wide whitespace-nowrap shrink-0 transition-colors ${
            solid ? 'text-slate-800 hover:text-rose-900' : 'text-white hover:text-rose-100'
          }`}
        >
          {coupleShortName}
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-widest font-medium" aria-label="Page">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap shrink-0 transition-colors ${
                solid ? 'text-slate-600 hover:text-rose-800' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={toggleMusic}
            disabled={!hasMusic}
            data-music-toggle=""
            title={musicError ?? (isAudioPlaying ? 'Pause music' : 'Play music')}
            className={`p-2 rounded-full transition-colors disabled:opacity-40 ${
              solid ? 'text-slate-500 hover:text-rose-700 hover:bg-rose-50' : 'text-white/90 hover:bg-white/15'
            }`}
            aria-label={isAudioPlaying ? 'Pause music' : 'Play music'}
            aria-pressed={isAudioPlaying}
          >
            {isAudioPlaying ? (
              <Volume2 className="w-4 h-4 text-rose-500" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`lg:hidden p-2 rounded-full transition-colors ${
              solid ? 'text-slate-700 hover:bg-rose-50' : 'text-white hover:bg-white/15'
            }`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Page"
          className="lg:hidden mt-3 border-t border-rose-100 bg-[#FAF7F7] px-6 py-3 flex flex-col"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-sm uppercase tracking-widest text-slate-700 border-b border-rose-50 last:border-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
