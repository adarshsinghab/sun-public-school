import { Flag, Sparkles, Shield, Compass, Lightbulb } from 'lucide-react';
import { SCHOOL_INFO, SchoolHouse } from '../../data/schoolInfo';

interface HousesProps {
  showHeader?: boolean;
}

export function Houses({ showHeader = true }: HousesProps) {
  const getHouseIcon = (name: string) => {
    switch (name) {
      case 'House of Tagore':
        return Sparkles;
      case 'House of Shivaji':
        return Shield;
      case 'House of Ashoka':
        return Compass;
      case 'House of C.V. Raman':
        return Lightbulb;
      default:
        return Flag;
    }
  };

  return (
    <section className="py-12 lg:py-16 bg-white relative overflow-hidden border-b border-slate-200">
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        {showHeader && (
          <div className="max-w-3xl mb-8 lg:mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-3.5 border border-sky-200 shadow-2xs">
              <Flag className="w-3.5 h-3.5 text-sky-700" />
              <span>House System & Character Building</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight">
              The Four Houses of Sun Public School
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Inspired by India’s greatest thinkers, visionary leaders, and Nobel laureates. Every student belongs to a fraternity of mutual accountability, camaraderie, and spirited achievement.
            </p>
          </div>
        )}

        {/* 4 Houses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SCHOOL_INFO.houses.map((house: SchoolHouse) => {
            const Icon = getHouseIcon(house.name);
            return (
              <div
                key={house.name}
                className={`rounded-2xl p-7 bg-white border shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between ${house.borderClass}`}
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${house.badgeClass}`}>
                      {house.hero}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${house.bgClass} ${house.textClass}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold text-navy-950 mb-1">
                    {house.name}
                  </h3>
                  <div className="text-xs font-semibold text-amber-700 tracking-wide uppercase mb-3">
                    {house.color} House
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {house.description}
                  </p>
                </div>

                <div>
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {house.attributes.map((attr, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-slate-50 text-slate-700 text-[11px] font-medium border border-slate-200/60"
                      >
                        {attr}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Motto Callout Banner - Pure Light Ivory/Gold Card */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-900 block mb-1">
              Institutional Motto
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-blue-950 tracking-wide">
              {SCHOOL_INFO.motto.english}
            </h3>
            <p className="text-xs text-slate-600 mt-1 font-normal">
              "{SCHOOL_INFO.motto.transliteration}" — Knowledge illuminates life, shaping disciplined, curious, and empowered leaders.
            </p>
          </div>
          <div className="flex-shrink-0 flex items-center gap-3">
            <span className="px-4 py-2 rounded-xl bg-white text-blue-950 font-mono text-xs font-bold border border-slate-200 shadow-xs">
              School Code: {SCHOOL_INFO.affiliation.schoolCode}
            </span>
            <span className="px-4 py-2 rounded-xl bg-blue-900 text-white font-bold text-xs uppercase tracking-wider shadow-xs">
              Est. {SCHOOL_INFO.established}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
