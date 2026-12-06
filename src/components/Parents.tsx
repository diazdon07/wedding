import { WeddingConfig, WeddingParent } from '../types/wedding';
import { brideParents, groomParents } from '../data/weddingData';

interface ParentsProps {
  config: WeddingConfig;
}

function ParentCard({ parent }: { parent: WeddingParent }) {
  const name = parent.name.trim();
  const initial = (name || parent.role).charAt(0);

  return (
    <div className="bg-white p-6 rounded-2xl border border-rose-100/90 shadow-2xs text-center">
      <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 mx-auto mb-4 flex items-center justify-center font-serif text-xl font-medium text-rose-800">
        {initial}
      </div>
      <h4 className="text-xl font-serif text-slate-900 mb-1">{name || parent.role}</h4>
      {name && (
        <p className="text-xs uppercase tracking-wider text-rose-700 font-semibold">{parent.role}</p>
      )}
    </div>
  );
}

function ParentSide({
  kicker,
  title,
  parents,
}: {
  kicker: string;
  title: string;
  parents: WeddingParent[];
}) {
  return (
    <div>
      <div className="text-center mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">{kicker}</p>
        <h3 className="text-2xl md:text-3xl font-serif text-slate-900">{title}</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {parents.map((parent) => (
          <ParentCard key={parent.role} parent={parent} />
        ))}
      </div>
    </div>
  );
}

export function Parents({ config }: ParentsProps) {
  const bride = config.brideName.split(' ')[0];
  const groom = config.groomName.split(' ')[0];

  return (
    <section id="parents" className="py-20 md:py-28 bg-white border-t border-rose-100 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-script text-2xl md:text-3xl text-rose-800 mb-2">With love and gratitude</p>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900 tracking-tight mb-4">
            Our Parents
          </h2>
          <div className="w-12 h-px bg-rose-300 mx-auto mb-4" />
          <p className="text-sm md:text-base text-slate-600 font-light">
            The families who raised us and bless this day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16">
          <ParentSide kicker="Bride" title={`${bride}'s Parents`} parents={brideParents} />
          <ParentSide kicker="Groom" title={`${groom}'s Parents`} parents={groomParents} />
        </div>
      </div>
    </section>
  );
}
