import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { Info } from 'lucide-react';
import { 
  getFrenchDayName, 
  getFrenchMonthName, 
  SEASONS 
} from '../lib/kamiteConverter';
import { 
  getMonthHieroglyph, 
  getSeasonHieroglyph, 
  getEpagomenalHieroglyph 
} from '../lib/hieroglyphs';

export default function DateBanner({ 
  today, 
  todayKamite, 
  SeasonIcon, 
  SEASON_DESCRIPTIONS 
}) {
  return (
    <div className="bg-[#050505]/40 backdrop-blur-md border-b border-[#D4AF37]/20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
          {/* Gregorian Today */}
          <div className="text-center md:text-left">
            <p className="text-[#505050] text-xs uppercase tracking-wider mb-1">Aujourd'hui - Calendrier Grégorien</p>
            <p className="text-[#E0E0E0] text-xl md:text-2xl font-cinzel" style={{ fontFamily: 'Cinzel, serif' }}>
              {getFrenchDayName(today.getDay())} {today.getDate()} {getFrenchMonthName(today.getMonth())} {today.getFullYear()}
            </p>
          </div>

          {/* Equals sign */}
          <div className="hidden md:flex items-center justify-center">
            <div className="text-[#D4AF37] text-2xl font-bold">=</div>
          </div>

          {/* Kamite Today */}
          <div 
            className="p-4 md:p-6 glass gold-border text-center flex-shrink-0 w-full md:w-auto md:min-w-[320px]"
            data-testid="today-kamite-banner"
          >
            <p className="text-[#D4AF37] text-xs uppercase tracking-[0.2em] mb-2">
              Aujourd'hui - Calendrier Kamite
            </p>
            <div className="flex items-center justify-center gap-3 mb-3">
              <p 
                className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#fceda6] to-[#D4AF37] text-2xl md:text-3xl font-bold font-cinzel"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {todayKamite.day} {todayKamite.monthName}
              </p>
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="text-2xl md:text-3xl cursor-help" title="Medu Neter">
                    {getMonthHieroglyph(todayKamite.month).hieroglyph}
                  </span>
                </TooltipTrigger>
                <TooltipContent className="bg-[#1a1a1a] border border-[#D4AF37]/30 text-[#E0E0E0] p-2">
                  <p className="text-sm">Medu Neter: <span className="text-[#D4AF37]">{getMonthHieroglyph(todayKamite.month).transliteration}</span></p>
                  <p className="text-xs text-[#A0A0A0]">{getMonthHieroglyph(todayKamite.month).meaning}</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <p 
              className="text-[#D4AF37] font-bold text-lg mb-3 font-cinzel"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              An {todayKamite.year}
            </p>
            
            {todayKamite.season && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div 
                    className="inline-flex items-center gap-2 px-4 py-2 cursor-help"
                    style={{ 
                      backgroundColor: `${SEASONS[todayKamite.season]?.color}30`,
                      border: `1px solid ${SEASONS[todayKamite.season]?.color}`
                    }}
                  >
                    <SeasonIcon 
                      className="w-5 h-5"
                      style={{ color: SEASONS[todayKamite.season]?.color }}
                    />
                    <span className="text-[#E0E0E0] font-medium">
                      Saison {todayKamite.season}
                    </span>
                    <span className="text-lg">{getSeasonHieroglyph(todayKamite.season).hieroglyph}</span>
                    <span className="text-[#A0A0A0] text-sm">
                      ({todayKamite.seasonMeaning})
                    </span>
                    <Info className="w-4 h-4 text-[#505050]" />
                  </div>
                </TooltipTrigger>
                <TooltipContent 
                  className="max-w-xs bg-[#1a1a1a] border border-[#D4AF37]/30 text-[#E0E0E0] p-3"
                >
                  <p className="text-sm">{SEASON_DESCRIPTIONS[todayKamite.season]}</p>
                  <p className="text-xs text-[#D4AF37] mt-2">Medu Neter: {getSeasonHieroglyph(todayKamite.season).transliteration}</p>
                </TooltipContent>
              </Tooltip>
            )}

            {todayKamite.isEpagomenal && (
              <div className="mt-2 p-2 bg-[#D4AF37]/20 border border-[#D4AF37]">
                <div className="flex items-center justify-center gap-2">
                  <p className="text-[#D4AF37] text-sm">
                    Jour épagomène dédié à <strong>{todayKamite.epagomenalName}</strong>
                  </p>
                  <span className="text-lg">{getEpagomenalHieroglyph(todayKamite.epagomenalName).hieroglyph}</span>
                </div>
                <p className="text-[#A0A0A0] text-xs mt-1">
                  5 jours sacrés ajoutés après Mesorê
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
