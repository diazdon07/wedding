import { GuestWish, WeddingConfig } from '../types/wedding';
import { Heart } from 'lucide-react';

interface GuestbookProps {
  config: WeddingConfig;
  wishes: GuestWish[];
}

export function Guestbook({ config, wishes }: GuestbookProps) {
  const couple = `${config.groomName.split(' ')[0]} & ${config.brideName.split(' ')[0]}`;

  return (
    <section id="guestbook" className="py-20 md:py-28 bg-[#F8F4F4] scroll-mt-16 border-t border-rose-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-script text-2xl md:text-3xl text-rose-800 mb-2">
            Words of Love & Wisdom
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900 tracking-tight mb-4">
            Guestbook & Wishes
          </h2>
          <div className="w-12 h-px bg-rose-300 mx-auto mb-4" />
          <p className="text-sm md:text-base text-slate-600 font-light">
            Notes and blessings for {couple} as they begin this journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="bg-white p-6 rounded-2xl border border-rose-100/90 shadow-2xs hover:border-rose-200 transition-all relative"
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <div>
                  <h4 className="text-base font-serif font-semibold text-slate-900">
                    {wish.author}
                  </h4>
                  <span className="text-[11px] text-rose-700 font-medium tracking-wider uppercase">
                    {wish.relation}
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-light">{wish.date}</span>
              </div>

              <p className="text-sm text-slate-700 font-light leading-relaxed italic font-serif">
                "{wish.message}"
              </p>

              <div className="mt-3 flex items-center justify-end">
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
