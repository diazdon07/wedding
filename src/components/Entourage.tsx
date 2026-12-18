import { WeddingConfig, WeddingParent, WeddingPartyMember } from '../types/wedding';
import { brideParents, groomParents, principalSponsors } from '../data/weddingData';
import { entouragePairs, flowerGirls, juniorEntourage, weddingPartyMembers } from '../data/weddingData';

interface EntourageProps {
  config: WeddingConfig;
}

const surnameParticles = new Set(['de', 'dela', 'del', 'san', 'santa', 'santo', 'sta', 'sto']);
const cardRow = 'flex flex-wrap justify-center gap-4';
const halfCard = 'w-full sm:w-[calc(50%-0.5rem)]';
const memberCard = `min-h-40 ${halfCard}`;

function isPrincipal(member: WeddingPartyMember) {
  const role = member.role.toLowerCase();
  return role.includes('maid of honor') || role.includes('best man');
}

function MemberTile({
  member,
  showSide = false,
  allowRoleFallback = true,
  className = '',
}: {
  member: WeddingPartyMember;
  showSide?: boolean;
  allowRoleFallback?: boolean;
  className?: string;
}) {
  const name = member.name.trim() || (allowRoleFallback ? member.role : '');
  const initial = (name || member.role).charAt(0);
  return (
    <div className={`bg-white p-4 rounded-2xl border border-rose-100/90 shadow-2xs text-center flex flex-col items-center justify-center ${className}`}>
      <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-200 mx-auto mb-3 flex items-center justify-center font-serif text-lg font-medium text-rose-800">
        {initial}
      </div>
      {name && <h4 className="text-base font-serif text-slate-900">{name}</h4>}
    </div>
  );
}

function PrincipalCard({ member, className = '' }: { member: WeddingPartyMember; className?: string }) {
  return (
    <div className={`bg-white p-8 rounded-2xl border border-rose-100 shadow-2xs text-center flex flex-col items-center justify-center ${className}`}>
      <div className="w-20 h-20 rounded-full bg-rose-50 border border-rose-200 mx-auto mb-4 flex items-center justify-center font-serif text-2xl font-medium text-rose-800">
        {member.name.charAt(0)}
      </div>
      <h3 className="text-2xl font-serif text-slate-900 mb-1">{member.name}</h3>
      <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold">
        {member.role}
      </p>
    </div>
  );
}

function familyInitial(label: string) {
  const words = label.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  const surname = [words[words.length - 1]];
  for (let i = words.length - 2; i >= 0; i -= 1) {
    const plain = words[i].replace(/\./g, '').toLowerCase();
    if (!surnameParticles.has(plain)) break;
    surname.unshift(words[i]);
  }
  return surname.map((word) => word.charAt(0).toLocaleUpperCase()).join('');
}

function ParentCard({ parent, className = '' }: { parent: WeddingParent; className?: string }) {
  const name = parent.name.trim();
  const initial = familyInitial(name || parent.role);

  return (
    <div className={`bg-white p-6 rounded-2xl border border-rose-100/90 shadow-2xs text-center flex flex-col items-center justify-center ${className}`}>
      <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 mx-auto mb-4 flex items-center justify-center font-serif text-xl font-medium text-rose-800">
        {initial}
      </div>
      <h4 className="text-xl font-serif text-slate-900 mb-1">{name || parent.role}</h4>
      {name && parent.role.trim() && (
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
      <div className={cardRow}>
        {parents.map((parent) => (
          <ParentCard key={parent.role} parent={parent} className={`min-h-52 ${halfCard}`} />
        ))}
      </div>
    </div>
  );
}

export function Entourage({ config }: EntourageProps) {
  const bride = config.brideName.split(' ')[0];
  const groom = config.groomName.split(' ')[0];
  const principals = weddingPartyMembers.filter(isPrincipal);
  const brideSide = weddingPartyMembers.filter(
    (member) => member.side === 'bride' && !isPrincipal(member),
  );
  const groomSide = weddingPartyMembers.filter(
    (member) => member.side === 'groom' && !isPrincipal(member),
  );

  return (
    <section id="entourage" className="py-20 md:py-28 bg-white border-t border-rose-100 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-script text-2xl md:text-3xl text-rose-800 mb-2">With love and gratitude</p>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900 tracking-tight mb-4">
           Entourage
          </h2>
          <div className="w-12 h-px bg-rose-300 mx-auto mb-4" />
          <p className="text-sm md:text-base text-slate-600 font-light">
            Together with our beloved families.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 mb-16">
          <ParentSide kicker="Bride" title={`${bride}'s Parents`} parents={brideParents} />
          <ParentSide kicker="Groom" title={`${groom}'s Parents`} parents={groomParents} />
        </div>
        
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">
              Principal sponsors
            </p>
            <h3 className="text-2xl md:text-3xl font-serif text-slate-900">To stand as witnesses as we exchange our vows</h3>
          </div>
          <div className={`${cardRow} mb-16`}>
            {principalSponsors.map((sponsor) => {
              const name = [sponsor.mr, sponsor.mrs].map((part) => part?.trim()).filter(Boolean).join(' & ');
              return <ParentCard key={name} parent={{ name, role: '' }} className={`min-h-52 ${halfCard}`} />;
            })}
          </div>
        </div>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm md:text-base text-slate-600 font-light">
            To stand by our side with love and support.
          </p>
        </div>

        <div className={`${cardRow} max-w-3xl mx-auto mb-16`}>
          {principals.map((member) => (
            <PrincipalCard key={member.name} member={member} className={`min-h-64 ${halfCard}`} />
          ))}
        </div>

        <div className="mb-16">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">
              Secondary sponsors
            </p>
            <h3 className="text-2xl md:text-3xl font-serif text-slate-900">Candle, Veil, and Cord</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {entouragePairs.map((pair) => (
              <div key={pair.title}>
                <div className="text-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">{pair.title}</p>
                  <h4 className="text-center text-xl font-serif text-slate-900 mb-4">{pair.roleDescription}</h4>
                </div>
                <div className={cardRow}>
                  {pair.members.map((member) => (
                    <MemberTile key={`${pair.title}-${member.side}`} member={member} showSide className={memberCard} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16 space-y-8">
          <div className={`${cardRow} max-w-4xl mx-auto`}>
            {juniorEntourage.map((member) => (
              <div key={member.role} className="flex w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc((100%-2rem)/3)] flex-col">
                <div className="text-center">
                  <p className="text-center text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">
                    {member.role}
                  </p>
                  {member.description?.trim() && (
                    <h4 className="text-center text-xl font-serif text-slate-900 mb-4">{member.description}</h4>
                  )}
                </div>
                <MemberTile member={member} className="mt-auto min-h-40 w-full" />
              </div>
            ))}
          </div>
          <p className="text-center text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-3">
            Flower Girls
          </p>
          <h4 className="text-center text-xl font-serif text-slate-900 mb-4">To Shower The Aisle With Flowers</h4>
          <div className="bg-white w-full max-w-xl mx-auto p-6 rounded-2xl border border-rose-100/90 shadow-2xs text-center">
            <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-200 mx-auto mb-3 flex items-center justify-center font-serif text-2xl font-medium text-rose-800">
              F
            </div>
            {flowerGirls.some((name) => name.trim()) && (
              <ul className="space-y-3">
                {flowerGirls.filter((name) => name.trim()).map((name) => {
                  const label = name.trim();
                  return (
                    <li key={label}>
                      <p className="text-base font-serif text-slate-900">{label}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16">
          <div>
            <div className="text-center mb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">
                Bridesmaids
              </p>
              <h3 className="text-2xl md:text-3xl font-serif text-slate-900">{`${bride}'s Side`}</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {brideSide.map((member) => (
                <MemberTile key={member.name} member={member} className={memberCard} />
              ))}
            </div>
          </div>
          <div>
            <div className="text-center mb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">
                Groomsmen
              </p>
              <h3 className="text-2xl md:text-3xl font-serif text-slate-900">{`${groom}'s Side`}</h3>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {groomSide.map((member) => (
                <MemberTile key={member.name} member={member} className={memberCard} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}