import { WeddingConfig, ScheduleEvent } from '../types/wedding';
import { weddingImages, initialScheduleEvents } from '../data/weddingData';
import { Clock, MapPin, ExternalLink, Sparkles } from 'lucide-react';

interface ScheduleDetailsProps {
  config: WeddingConfig;
}

function LocationQr({ src, label }: { src?: string; label: string }) {
  return (
    <div className="absolute bottom-3 right-3 z-10 rounded-lg bg-white p-1.5 shadow-md">
      <div className="w-20 h-20 overflow-hidden flex items-center justify-center">
        {src ? (
          <img src={src} alt={label} className="w-full h-full object-contain" />
        ) : (
          <span className="text-[10px] uppercase tracking-wider text-rose-300 text-center px-2">
            Location QR
          </span>
        )}
      </div>
      <p className="text-[9px] text-center text-slate-500 leading-tight pb-0.5">Scan for directions</p>
    </div>
  );
}

export function ScheduleDetails({ config }: ScheduleDetailsProps) {
  const events: ScheduleEvent[] = initialScheduleEvents;

  const ceremonyMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${config.ceremonyVenue}, ${config.ceremonyAddress}`
  )}`;
  const receptionMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${config.receptionVenue}, ${config.receptionAddress}`
  )}`;

  return (
    <section id="schedule" className="py-20 md:py-28 bg-[#F8F4F4] scroll-mt-16 border-t border-rose-100">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-script text-2xl md:text-3xl text-rose-800 mb-2">
            The Wedding Day Itinerary
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900 tracking-tight mb-4">
            Schedule & Celebrations
          </h2>
          <div className="w-12 h-px bg-rose-300 mx-auto mb-4" />
          <p className="text-sm md:text-base text-slate-600 font-light">
            We have planned an unforgettable morning of love, mass, laughter, and dancing. Here is what to expect throughout our special day.
          </p>
        </div>

        {/* Schedule Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 border border-rose-100/90 shadow-2xs hover:shadow-xs hover:border-rose-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-rose-800 uppercase">
                    <Clock className="w-3.5 h-3.5" />
                    {event.time}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">0{index + 1}</span>
                </div>

                <h3 className="text-xl font-serif text-slate-900 mb-2">
                  {event.title}
                </h3>

                <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                  <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
                  <span>{event.location}</span>
                </p>

                <p className="text-xs md:text-sm text-slate-600 font-light leading-relaxed">
                  {event.description}
                </p>
              </div>

              {event.dressCodeNote && (
                <div className="mt-4 pt-3 border-t border-rose-50 text-[11px] text-rose-700/90 italic">
                  Note: {event.dressCodeNote}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Two Featured Venue Locations with generated photography */}
        <div id="details" className="grid grid-cols-1 md:grid-cols-2 gap-8 scroll-mt-24">
          {/* Ceremony Venue Card */}
          <div className="bg-white rounded-2xl overflow-hidden border border-rose-100 shadow-2xs group">
            <div className="aspect-[16/10] overflow-hidden relative">
              <img
                src={weddingImages.ceremonyVenue}
                alt="Ceremony Conservatory"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-md text-[11px] font-semibold text-rose-800 tracking-wider uppercase">
                Ceremony Venue
              </div>
              <LocationQr src={config.ceremonyQr} label="QR code for the ceremony location" />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-serif text-slate-900 mb-2">
                {config.ceremonyVenue}
              </h3>
              <p className="text-xs text-slate-600 mb-4 flex items-start gap-1.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{config.ceremonyAddress}</span>
              </p>
              <p className="text-xs text-slate-500 font-light mb-6 leading-relaxed">
                Commonly Known as "Lipa Cathedral", it is a historic Neo-Renaissance Roman Catholic church in Lipa City, Batangas, serving as the seat of the Archdiocese of Lipa.
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-rose-100/70">
                <span className="text-xs text-slate-600 font-medium">Starts promptly at {config.ceremonyTime}</span>
                <a
                  href={ceremonyMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-800 hover:text-rose-950 transition-colors"
                >
                  <span>Google Maps Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Reception Venue Card */}
          <div className="bg-white rounded-2xl overflow-hidden border border-rose-100 shadow-2xs group">
            <div className="aspect-[16/10] overflow-hidden relative">
              <img
                src={weddingImages.receptionDinner}
                alt="Reception Dining Hall"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-3 py-1 rounded-md text-[11px] font-semibold text-rose-800 tracking-wider uppercase">
                Reception Venue
              </div>
              <LocationQr src={config.receptionQr} label="QR code for the reception location" />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-serif text-slate-900 mb-2">
                {config.receptionVenue}
              </h3>
              <p className="text-xs text-slate-600 mb-4 flex items-start gap-1.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{config.receptionAddress}</span>
              </p>
              <p className="text-xs text-slate-500 font-light mb-6 leading-relaxed">
                A family-friendly resort, dining spot, and event venue. It combines pool recreation and overnight rooms with space for celebrations like weddings, birthdays, and reunions.
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-rose-100/70">
                <span className="text-xs text-slate-600 font-medium">Reception begins at {config.receptionTime}</span>
                <a
                  href={receptionMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-800 hover:text-rose-950 transition-colors"
                >
                  <span>Reception directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

 
        <div className="mt-12 bg-white rounded-2xl overflow-hidden border border-rose-100 shadow-2xs grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-[16/10] md:aspect-auto md:min-h-72 bg-rose-50 relative">
            {config.attireImage ? (
              <img
                src={config.attireImage}
                alt="What to wear"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-rose-300">
                <Sparkles className="w-8 h-8" />
                <p className="text-xs uppercase tracking-widest">What to wear</p>
              </div>
            )}
          </div>
          <div className="p-6 md:p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3 text-rose-800">
              <Sparkles className="w-4 h-4" />
              <h3 className="text-sm font-semibold tracking-wide uppercase">What to Wear</h3>
            </div>
            <p className="text-2xl font-serif text-slate-900 mb-3">{config.dressCode}</p>
            {config.attireDescription && (
              <p className="text-sm text-slate-600 font-light leading-relaxed">
                {config.attireDescription}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
