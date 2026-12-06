import { useState, useEffect } from 'react';
import { WeddingConfig } from '../types/wedding';
import { Calendar, Download, Sparkles } from 'lucide-react';
import { getGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { cityFromAddress } from '../utils/place';

interface CountdownTimerProps {
  config: WeddingConfig;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export function CountdownTimer({ config }: CountdownTimerProps) {
  const calculateTimeRemaining = (): TimeRemaining => {
    const target = new Date(config.weddingDate).getTime();
    const now = new Date().getTime();
    const difference = target - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds, isPast: false };
  };

  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(calculateTimeRemaining());

  useEffect(() => {
    setTimeLeft(calculateTimeRemaining());
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeRemaining());
    }, 1000);
    return () => clearInterval(interval);
  }, [config.weddingDate]);

  const weddingDateObj = new Date(config.weddingDate);
  const formattedWeddingDate = isNaN(weddingDateObj.getTime())
    ? 'September 18, 2027'
    : weddingDateObj.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-[#FAF7F7] via-[#F6ECEE] to-[#FAF7F7] border-y border-rose-200/50 relative overflow-hidden">
      {/* Subtle background decorative ornament */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#D9B3BD_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <p className="font-script text-2xl md:text-3xl text-rose-800 mb-2">
          Counting down every moment
        </p>
        
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-slate-800 tracking-tight mb-3">
          Until We Say "I Do"
        </h2>

        <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-slate-600 mb-10 tracking-widest uppercase">
          <span>{formattedWeddingDate}</span>
          <span aria-hidden="true">·</span>
          <span>{cityFromAddress(config.ceremonyAddress)}</span>
        </div>

        {timeLeft.isPast ? (
          <div className="p-8 rounded-2xl bg-white/90 border border-rose-200 shadow-sm max-w-lg mx-auto">
            <Sparkles className="w-8 h-8 text-rose-500 mx-auto mb-3" />
            <h3 className="text-2xl font-serif text-slate-900 mb-2">
              The Celebration Has Begun!
            </h3>
            <p className="text-sm text-slate-600">
              Thank you for being part of our story and celebrating with us.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto mb-10">
            {/* Days */}
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-5 md:p-6 border border-rose-200/80 shadow-xs hover:border-rose-300 transition-all">
              <span className="block text-4xl md:text-6xl font-serif text-slate-900 tabular-nums font-semibold mb-1">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="block text-[11px] md:text-xs tracking-widest uppercase text-slate-500 font-medium">
                Days
              </span>
            </div>

            {/* Hours */}
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-5 md:p-6 border border-rose-200/80 shadow-xs hover:border-rose-300 transition-all">
              <span className="block text-4xl md:text-6xl font-serif text-slate-900 tabular-nums font-semibold mb-1">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="block text-[11px] md:text-xs tracking-widest uppercase text-slate-500 font-medium">
                Hours
              </span>
            </div>

            {/* Minutes */}
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-5 md:p-6 border border-rose-200/80 shadow-xs hover:border-rose-300 transition-all">
              <span className="block text-4xl md:text-6xl font-serif text-slate-900 tabular-nums font-semibold mb-1">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="block text-[11px] md:text-xs tracking-widest uppercase text-slate-500 font-medium">
                Minutes
              </span>
            </div>

            {/* Seconds */}
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-5 md:p-6 border border-rose-200/80 shadow-xs hover:border-rose-300 transition-all">
              <span key={timeLeft.seconds} className="tick block text-4xl md:text-6xl font-serif text-rose-700 tabular-nums font-semibold mb-1">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="block text-[11px] md:text-xs tracking-widest uppercase text-slate-500 font-medium">
                Seconds
              </span>
            </div>
          </div>
        )}

        {/* Calendar save actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
          <a
            href={getGoogleCalendarUrl(config)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 font-medium rounded-lg border border-slate-200 shadow-2xs transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-rose-600" />
            <span>Add to Google Calendar</span>
          </a>

          <button
            type="button"
            onClick={() => downloadIcsFile(config)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 font-medium rounded-lg border border-slate-200 shadow-2xs transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-slate-600" />
            <span>Download .ICS Invite</span>
          </button>
        </div>
      </div>
    </section>
  );
}
