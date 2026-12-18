import { WeddingConfig } from '../types/wedding';
import { weddingImages } from '../data/weddingData';
import { cityFromAddress } from '../utils/place';
import { ArrowDown, MapPin, CalendarDays } from 'lucide-react';

interface HeroProps {
  config: WeddingConfig;
}

export function Hero({ config }: HeroProps) {
  const groomSeconds = Math.max(1.1, config.groomName.length * 0.34);
  const brideSeconds = Math.max(1.1, config.brideName.length * 0.34);
  const ampSeconds = 0.7;
  const ampDelay = groomSeconds * 0.78;
  const brideDelay = ampDelay + ampSeconds * 0.72;

  const weddingDateObj = new Date(config.weddingDate);
  const formattedDate = isNaN(weddingDateObj.getTime())
    ? 'September 18, 2027'
    : weddingDateObj.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Background imagery with measured soft luxury gradient scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={weddingImages.hero}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="hero-photo w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-slate-950/35" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center text-white px-4">
        {/* Calligraphy lead-in */}
        <p className="hero-line font-script text-3xl md:text-5xl text-rose-200 mb-2 drop-shadow-xs">
          You're invited to our wedding
        </p>
        <p className="hero-line text-xs md:text-sm uppercase tracking-[0.28em] text-rose-100/90 font-light mb-5">
          Together with our beloved families
        </p>

        {/* Couple Names, written on like a signature */}
        <h1 className="mb-6 text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[1.15] text-white">
          <span
            className="hero-write block sm:inline"
            style={{ animationDuration: `${groomSeconds}s` }}
          >
            {config.groomName}
          </span>
          <span
            className="hero-write mx-2 inline-block text-[0.62em] sm:mx-4"
            style={{
              animationDuration: `${ampSeconds}s`,
              animationDelay: `${ampDelay}s`,
              ['--ink' as string]: '#fda4af',
            }}
          >
            &
          </span>
          <span
            className="hero-write block sm:inline"
            style={{
              animationDuration: `${brideSeconds}s`,
              animationDelay: `${brideDelay}s`,
            }}
          >
            {config.brideName}
          </span>
        </h1>

        {/* Date & Location unboxed metadata */}
        <div className="hero-line hero-delay-2 flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm md:text-base text-rose-100 font-light tracking-widest uppercase mb-8">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-rose-300" />
            <span>{formattedDate}</span>
          </div>
          <span aria-hidden="true" className="text-rose-300/60 hidden sm:inline">·</span>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-rose-300" />
            <span>{cityFromAddress(config.ceremonyAddress)}</span>
          </div>
        </div>

        <p className="hero-line hero-delay-3 max-w-xl mx-auto text-sm md:text-base text-rose-100/90 font-light italic mb-10 leading-relaxed font-serif" style={{ fontSize: '1.5rem' }}>
          "{config.heroQuote}"
          <br />
          <span className="text-rose-300">{config.heroQuoteAuthor}</span>
        </p>

        {/* Primary CTA and Secondary Link */}
        <div className="hero-line hero-delay-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#schedule"
            className="w-full sm:w-auto px-8 py-3.5 text-xs uppercase tracking-widest font-semibold text-slate-950 bg-white hover:bg-rose-50 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-98 flex items-center justify-center gap-2"
          >
            <span>View Schedule & Details</span>
          </a>

          <a
            href="#gallery"
            className="w-full sm:w-auto px-7 py-3.5 text-xs uppercase tracking-widest font-medium text-white hover:text-rose-200 rounded-full border border-white/30 hover:border-white/70 bg-white/10 backdrop-blur-xs transition-colors flex items-center justify-center gap-2"
          >
            <span>View Gallery</span>
          </a>
        </div>
      </div>

      {/* Down arrow anchor */}
      <a
        href="#story"
        aria-label="Scroll to story"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors animate-bounce"
      >
        <ArrowDown className="w-5 h-5" />
      </a>
    </section>
  );
}
