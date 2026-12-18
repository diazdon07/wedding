import { WeddingConfig } from '../types/wedding';
import { cityFromAddress } from '../utils/place';
import { Heart } from 'lucide-react';

interface FooterProps {
  config: WeddingConfig;
}

export function Footer({ config }: FooterProps) {
  const coupleShortName = `${config.groomName.split(' ')[0]} & ${config.brideName.split(' ')[0]}`;
  const weddingDateObj = new Date(config.weddingDate);
  const formattedWeddingDate = isNaN(weddingDateObj.getTime())
    ? 'September 18, 2027'
    : weddingDateObj.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });

  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Monogram or couple initials */}
        <div className="w-12 h-12 rounded-full border border-rose-300/40 flex items-center justify-center mx-auto mb-6 text-rose-300 font-serif text-lg tracking-widest">
          {config.groomName.charAt(0)}&{config.brideName.charAt(0)}
        </div>

        <h3 className="text-3xl md:text-4xl font-serif text-white tracking-wide mb-3">
          {coupleShortName}
        </h3>

        <p className="text-xs uppercase tracking-widest text-rose-300/80 font-light mb-8">
          {cityFromAddress(config.ceremonyAddress)} · {formattedWeddingDate}
        </p>

        {/* Navigation mirror */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-wider text-slate-400 mb-10 font-medium">
          <a href="#" className="hover:text-rose-300 transition-colors">Home</a>
          <a href="#story" className="hover:text-rose-300 transition-colors">Our Story</a>
          <a href="#schedule" className="hover:text-rose-300 transition-colors">Schedule</a>
          <a href="#gallery" className="hover:text-rose-300 transition-colors">Gallery</a>
          <a href="#guestbook" className="hover:text-rose-300 transition-colors">Guestbook</a>
          <a href="#entourage" className="hover:text-rose-300 transition-colors">Entourage</a>
        </div>

        <div className="w-16 h-px bg-slate-800 mx-auto mb-8" />

        <p className="flex items-center gap-1.5 justify-center text-xs text-slate-500">
          <span>Crafted with love for</span>
          <span className="text-rose-300 font-serif italic text-sm">{coupleShortName}</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
        </p>
      </div>
    </footer>
  );
}
