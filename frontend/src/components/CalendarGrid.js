import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { ChevronLeft, ChevronRight, Download, FileText, Info } from 'lucide-react';
import { 
  getFrenchMonthName, 
  getMonthAbbr, 
  KAMITE_MONTHS 
} from '../lib/kamiteConverter';
import { getCelebrationsForDate, CELEBRATION_ICONS } from '../lib/celebrations';
import { Star } from 'lucide-react';

export default function CalendarGrid({
  currentDate,
  calendarDays,
  events,
  enabledCelebrations,
  handleDateClick,
  handleExportMonth,
  handleExportYear,
  goToToday,
  goToPreviousMonth,
  goToNextMonth,
  getEventsForDate,
  isToday,
  isSelected
}) {
  return (
    <div className="glass p-3 md:p-6">
      {/* Calendar Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 
            className="text-xl md:text-2xl font-bold text-[#E0E0E0] font-cinzel"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {getFrenchMonthName(currentDate.getMonth())} {currentDate.getFullYear()}
          </h2>
          <p className="text-[#A0A0A0] text-sm">Calendrier Grégorien</p>
        </div>
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                onClick={handleExportMonth}
                variant="ghost"
                className="text-[#A0A0A0] hover:text-[#D4AF37] hover:bg-white/5 p-2 rounded-none"
                data-testid="export-month-btn"
                aria-label="Exporter ce mois en PDF"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="bg-[#1a1a1a] border border-[#D4AF37]/30">
              <p>Exporter ce mois (PDF)</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                onClick={handleExportYear}
                variant="ghost"
                className="text-[#A0A0A0] hover:text-[#D4AF37] hover:bg-white/5 p-2 rounded-none"
                data-testid="export-year-btn"
                aria-label="Exporter l'année en PDF"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent className="bg-[#1a1a1a] border border-[#D4AF37]/30">
              <p>Exporter l'année (PDF)</p>
            </TooltipContent>
          </Tooltip>
          
          <div className="w-px h-6 bg-white/10 mx-1" />
          
          <Button 
            onClick={goToToday}
            className="btn-outline-gold px-2 md:px-4 py-2 text-xs md:text-sm rounded-none"
            data-testid="today-btn"
          >
            <span className="hidden sm:inline">Aujourd'hui</span>
            <span className="sm:hidden">Auj.</span>
          </Button>
          <Button 
            onClick={goToPreviousMonth}
            variant="ghost"
            className="text-[#A0A0A0] hover:text-[#E0E0E0] hover:bg-white/5 p-2 rounded-none"
            data-testid="prev-month-btn"
            aria-label="Mois précédent"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </Button>
          <Button 
            onClick={goToNextMonth}
            variant="ghost"
            className="text-[#A0A0A0] hover:text-[#E0E0E0] hover:bg-white/5 p-2 rounded-none"
            data-testid="next-month-btn"
            aria-label="Mois suivant"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="mb-4 p-3 bg-white/5 border border-white/5 rounded-xl">
        <p className="text-[#505050] text-xs mb-2">Comment lire chaque case :</p>
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#121212] border border-white/20 flex items-center justify-center">
              <span className="text-[#E0E0E0] font-bold text-sm">14</span>
            </div>
            <span className="text-[#A0A0A0]">= Jour grégorien (ex: 14 février)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-2 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30">
              <span className="text-[#D4AF37] text-xs">25 Tho</span>
            </div>
            <span className="text-[#A0A0A0]">= Équivalent kamite (jour + mois abrégé)</span>
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center gap-1 cursor-help text-[#D4AF37] hover:text-[#F4D06F]">
                <Info className="w-3 h-3" />
                <span>Voir abréviations</span>
              </div>
            </TooltipTrigger>
            <TooltipContent className="max-w-md bg-[#1a1a1a] border border-[#D4AF37]/30 text-[#E0E0E0] p-4">
              <p className="font-bold mb-2 text-[#D4AF37] font-cinzel" style={{ fontFamily: 'Cinzel, serif' }}>Les 12 mois kamite et leurs abréviations :</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                {KAMITE_MONTHS.map((month) => (
                  <div key={month.name} className="flex justify-between">
                    <span className="text-[#E0E0E0]">{month.name}</span>
                    <span className="text-[#D4AF37] font-mono">{month.abbr}</span>
                  </div>
                ))}
                <div className="col-span-2 mt-2 pt-2 border-t border-white/10">
                  <span className="text-[#E0E0E0]">Épagomènes</span>
                  <span className="text-[#D4AF37] font-mono ml-2">Épa</span>
                </div>
              </div>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map((day) => (
          <div 
            key={day}
            className="text-center text-[#505050] text-[10px] md:text-xs uppercase tracking-wider py-1 md:py-2 font-medium truncate"
          >
            <span className="hidden sm:inline">{day}</span>
            <span className="sm:hidden">{day.charAt(0)}</span>
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2" data-testid="calendar-grid">
        {calendarDays.map((dayData, index) => {
          const dateEvents = dayData ? getEventsForDate(dayData.gregorian) : [];
          const todayCheck = dayData ? isToday(dayData.gregorian) : false;
          const selected = dayData ? isSelected(dayData.gregorian) : false;
          
          const kamiteMonthAbbr = dayData ? getMonthAbbr(dayData.kamite.month) : "";
          const dayCelebrations = dayData 
            ? getCelebrationsForDate(dayData.gregorian, enabledCelebrations) 
            : [];
          
          return (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <div
                  onClick={() => handleDateClick(dayData)}
                  className={`
                    min-h-[60px] md:min-h-[90px] p-1 md:p-2 flex flex-col border rounded-xl transition-all duration-300
                    ${!dayData ? 'bg-transparent border-transparent cursor-default' : 'cursor-pointer border-white/5 hover:border-[#D4AF37]/50 bg-white/5 hover:-translate-y-1 hover:shadow-[0_4px_15px_rgba(212,175,55,0.15)]'}
                    ${todayCheck ? 'ring-2 ring-[#D4AF37] bg-[#D4AF37]/10 border-[#D4AF37]' : ''}
                    ${selected && !todayCheck ? 'bg-[#D4AF37]/5 border-[#D4AF37]/50' : ''}
                    ${dayCelebrations.length > 0 ? 'border-l-2' : ''}
                  `}
                  style={dayCelebrations.length > 0 ? { borderLeftColor: dayCelebrations[0].color } : {}}
                  data-testid={dayData ? `calendar-day-${dayData.day}` : `calendar-empty-${index}`}
                >
                  {dayData && (
                    <>
                      {/* Gregorian day number - TOP */}
                      <div className="flex items-center justify-between">
                        <span className={`
                          text-sm md:text-xl font-bold
                          ${todayCheck ? 'text-[#D4AF37]' : 'text-[#E0E0E0]'}
                        `}>
                          {dayData.day}
                        </span>
                        {/* Event and celebration dots */}
                        <div className="flex gap-0.5">
                          {dayCelebrations.slice(0, 2).map((celeb, i) => {
                            const CelebIcon = CELEBRATION_ICONS[celeb.icon] || Star;
                            return (
                              <CelebIcon 
                                key={`celeb-${i}`}
                                className="w-3.5 h-3.5"
                                style={{ color: celeb.color }}
                              />
                            );
                          })}
                          {dateEvents.slice(0, 2).map((evt, i) => (
                            <div 
                              key={`evt-${i}`}
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: evt.color || '#C04000' }}
                            />
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex-grow" />
                      
                      {/* Kamite date */}
                      <div 
                        className={`
                          mt-1 px-1 py-0.5 md:px-1.5 md:py-1 text-center rounded
                          ${todayCheck ? 'bg-[#D4AF37]/30' : 'bg-[#D4AF37]/10'}
                        `}
                      >
                        <span className={`
                          text-[10px] md:text-xs font-medium block truncate
                          ${todayCheck ? 'text-[#F4D06F]' : 'text-[#D4AF37]'}
                        `}>
                          {dayData.kamite.day} <span className="hidden md:inline">{kamiteMonthAbbr}</span>
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </TooltipTrigger>
              {dayData && (
                <TooltipContent 
                  className="bg-[#1a1a1a] border border-[#D4AF37]/30 text-[#E0E0E0] p-3 max-w-xs"
                >
                  <p className="font-medium text-lg">{dayData.day} {getFrenchMonthName(dayData.gregorian.getMonth())} {dayData.gregorian.getFullYear()}</p>
                  <div className="my-2 h-px bg-[#D4AF37]/30" />
                  <p className="text-[#D4AF37]">
                    <span className="font-bold">{dayData.kamite.day} {dayData.kamite.monthName}</span>
                    <span className="text-[#A0A0A0]"> ({kamiteMonthAbbr})</span>
                  </p>
                  <p className="text-[#F4D06F] text-sm">An {dayData.kamite.year}</p>
                  {dayData.kamite.season && (
                    <p className="text-[#A0A0A0] text-xs mt-2">
                      Saison: {dayData.kamite.season} ({dayData.kamite.seasonMeaning})
                    </p>
                  )}
                  {dayCelebrations.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-white/10">
                      <p className="text-[#A0A0A0] text-xs uppercase mb-1">Célébrations:</p>
                      {dayCelebrations.map((celeb, i) => (
                        <div key={i} className="flex items-center gap-2 mt-1">
                          <div 
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: celeb.color }}
                          />
                          <span className="text-sm" style={{ color: celeb.color }}>
                            {celeb.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </TooltipContent>
              )}
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
}
