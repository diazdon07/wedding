import { WeddingConfig } from '../types/wedding';
import { weddingImages } from '../data/weddingData';
import { cityFromAddress } from '../utils/place';

interface OurStoryProps {
  config: WeddingConfig;
}

export function OurStory({ config }: OurStoryProps) {
  return (
    <section id="story" className="py-20 md:py-28 bg-[#FAF7F7] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-script text-2xl md:text-3xl text-rose-800 mb-2">
            Every love story is beautiful
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900 tracking-tight mb-4">
            How Two Paths Became One
          </h2>
          <div className="w-12 h-px bg-rose-300 mx-auto mb-4" />
          <p className="text-sm md:text-base text-slate-600 leading-relaxed font-light">
            Our love story began through a mutual friend, who introduced us and played cupid. What started as a simple introduction turned into conversations, friendship, and eventually love. Little did we know that one simple setup would lead us to each other and bring us to where we are today—ready to spend forever together.
          </p>
        </div>

        <div className="max-w-md mx-auto space-y-6">
            <div className="relative group overflow-hidden rounded-2xl shadow-sm border border-rose-100 bg-white p-3">
              <div className="aspect-[3/4] overflow-hidden rounded-xl bg-rose-50">
                <img
                  src={weddingImages.portrait}
                  alt={`${config.groomName} and ${config.brideName}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                />
              </div>
              <div className="pt-3 pb-1 px-2 text-center">
                <p className="font-serif text-lg text-slate-900">
                  {config.groomName} & {config.brideName}
                </p>
                <p className="text-xs text-slate-500 font-light">{cityFromAddress(config.ceremonyAddress)}</p>
              </div>
            </div>

            {/* Proposal Snapshot Callout */}
            {/* <div className="relative overflow-hidden rounded-2xl border border-rose-100/80 bg-white p-4 shadow-2xs">
              <div className="flex items-center gap-4">
                <img
                  src={weddingImages.proposal}
                  alt="The Proposal in Italy"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-lg object-cover shrink-0"
                />
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-rose-700 font-semibold block mb-0.5">
                    October 2025
                  </span>
                  <p className="text-sm font-medium text-slate-900">The Proposal in Positano</p>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                    "Under an archway of bougainvillea with the Tyrrhenian Sea below."
                  </p>
                </div>
              </div>
            </div> */}
        </div>
      </div>
    </section>
  );
}
