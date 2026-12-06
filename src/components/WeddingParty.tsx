import { WeddingConfig, WeddingPartyMember } from '../types/wedding';
import { weddingPartyMembers } from '../data/weddingData';

interface WeddingPartyProps {
  config: WeddingConfig;
}

function isPrincipal(member: WeddingPartyMember) {
  const role = member.role.toLowerCase();
  return role.includes('maid of honor') || role.includes('best man');
}

function MemberTile({ member }: { member: WeddingPartyMember }) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-rose-100/90 shadow-2xs text-center">
      <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-200 mx-auto mb-3 flex items-center justify-center font-serif text-lg font-medium text-rose-800">
        {member.name.charAt(0)}
      </div>
      <h4 className="text-base font-serif text-slate-900 mb-1">{member.name}</h4>
      <p className="text-[11px] uppercase tracking-wider text-rose-700 font-semibold">
        {member.role}
      </p>
      {member.bio.trim() && (
        <p className="text-xs text-slate-600 font-light leading-relaxed mt-2">{member.bio}</p>
      )}
    </div>
  );
}

function PrincipalCard({ member }: { member: WeddingPartyMember }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-rose-100 shadow-2xs text-center">
      <div className="w-20 h-20 rounded-full bg-rose-50 border border-rose-200 mx-auto mb-4 flex items-center justify-center font-serif text-2xl font-medium text-rose-800">
        {member.name.charAt(0)}
      </div>
      <h3 className="text-2xl font-serif text-slate-900 mb-1">{member.name}</h3>
      <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-3">
        {member.role}
      </p>
      {member.bio.trim() && (
        <p className="text-sm text-slate-600 font-light leading-relaxed">{member.bio}</p>
      )}
    </div>
  );
}

export function WeddingParty({ config }: WeddingPartyProps) {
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
    <section className="py-20 md:py-28 bg-[#FAF7F7] border-t border-rose-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-script text-2xl md:text-3xl text-rose-800 mb-2">
            Standing By Our Side
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900 tracking-tight mb-4">
            The Wedding Bridesmaid and Groomsmen
          </h2>
          <div className="w-12 h-px bg-rose-300 mx-auto mb-4" />
          <p className="text-sm md:text-base text-slate-600 font-light">
            Our cherished brothers, sisters, and closest lifelong friends who make our journey complete.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
          {principals.map((member) => (
            <PrincipalCard key={member.name} member={member} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16">
          <div>
            <div className="text-center mb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">
                Bride
              </p>
              <h3 className="text-2xl md:text-3xl font-serif text-slate-900">{`${bride}'s Side`}</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {brideSide.map((member) => (
                <MemberTile key={member.name} member={member} />
              ))}
            </div>
          </div>
          <div>
            <div className="text-center mb-8">
              <p className="text-xs uppercase tracking-[0.2em] text-rose-700 font-semibold mb-1">
                Groom
              </p>
              <h3 className="text-2xl md:text-3xl font-serif text-slate-900">{`${groom}'s Side`}</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {groomSide.map((member) => (
                <MemberTile key={member.name} member={member} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
