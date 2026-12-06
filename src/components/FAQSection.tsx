import { useState } from 'react';
import { faqItems } from '../data/weddingData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 md:py-28 bg-[#FAF7F7] border-t border-rose-100">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-script text-2xl md:text-3xl text-rose-800 mb-2">
            Helpful Information
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900 tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-12 h-px bg-rose-300 mx-auto mb-4" />
          <p className="text-sm md:text-base text-slate-600 font-light">
            Everything you need to know regarding travel, dress code, ceremony guidelines, and accommodation.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-rose-100/90 overflow-hidden shadow-2xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-rose-50/30 transition-colors"
                >
                  <span className="font-serif text-lg font-medium text-slate-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-rose-700 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 font-light leading-relaxed border-t border-rose-50 animate-fade-in">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Contact note */}
        {/* <div className="mt-12 text-center p-6 rounded-2xl bg-white border border-rose-100 max-w-lg mx-auto">
          <HelpCircle className="w-6 h-6 text-rose-600 mx-auto mb-2" />
          <h4 className="text-base font-serif text-slate-900 mb-1">Have Another Question?</h4>
          <p className="text-xs text-slate-500 font-light mb-3">
            Feel free to reach out to our wedding coordinator or email us directly at:
          </p>
          <a
            href="mailto:celebration@vancebrooks.com"
            className="text-xs font-semibold text-rose-800 hover:text-rose-950 underline"
          >
            celebration@vancebrooks.com
          </a>
        </div> */}
      </div>
    </section>
  );
}
