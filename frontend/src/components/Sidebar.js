import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { Plus, Info, Edit, Trash2, Star, Search } from 'lucide-react';
import { 
  getFrenchDayName, 
  getFrenchMonthName, 
  formatKamiteDate,
  KAMITE_MONTHS,
  SEASONS,
  EPAGOMENAL_DAYS
} from '../lib/kamiteConverter';
import { 
  getCelebrationsForDate, 
  CELEBRATION_ICONS 
} from '../lib/celebrations';
import { 
  getMonthHieroglyph, 
  getEpagomenalHieroglyph 
} from '../lib/hieroglyphs';

export default function Sidebar({
  selectedDate,
  selectedKamite,
  events = [],
  enabledCelebrations,
  getEventsForDate,
  handleCreateEvent,
  handleEditEvent,
  handleDeleteEvent,
  todayKamite,
  SEASON_ICONS,
  SEASON_DESCRIPTIONS
}) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const todayStr = new Date().toISOString().split('T')[0];
  const upcomingEvents = events
    .filter(e => e.start_date >= todayStr)
    .filter(e => e.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => a.start_date.localeCompare(b.start_date))
    .slice(0, 5);

  return (
    <div className="lg:col-span-4 space-y-6">
      {/* Selected Date Info */}
      <div className="glass p-4 md:p-6 gold-border">
        <div className="flex items-center justify-between mb-4">
          <h3 
            className="text-lg font-bold text-[#E0E0E0] font-cinzel"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            {getFrenchDayName(selectedDate.getDay())}
          </h3>
          <Button 
            onClick={handleCreateEvent}
            className="btn-gold p-2 rounded-none"
            data-testid="add-event-btn"
            aria-label="Ajouter un événement"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Celebrations for selected date */}
        {(() => {
          const selectedCelebrations = getCelebrationsForDate(selectedDate, enabledCelebrations);
          if (selectedCelebrations.length > 0) {
            return (
              <div className="mb-4 pb-4 border-b border-white/10">
                <p className="text-[#A0A0A0] text-xs uppercase tracking-wider mb-2">Célébrations</p>
                {selectedCelebrations.map((celeb, i) => {
                  const CelebIcon = CELEBRATION_ICONS[celeb.icon] || Star;
                  return (
                    <div 
                      key={i}
                      className="p-2 mb-2 flex items-start gap-3"
                      style={{ backgroundColor: `${celeb.color}15`, borderLeft: `3px solid ${celeb.color}` }}
                    >
                      <CelebIcon className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: celeb.color }} />
                      <div>
                        <p className="font-medium text-[#E0E0E0]">{celeb.name}</p>
                        <p className="text-xs text-[#A0A0A0]">{celeb.subtitle}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          }
          return null;
        })()}
        
        {/* Gregorian Date */}
        <div className="mb-4 pb-4 border-b border-white/10">
          <p className="text-[#A0A0A0] text-xs uppercase tracking-wider mb-1">Grégorien</p>
          <p className="text-[#E0E0E0] text-2xl font-bold font-cinzel" style={{ fontFamily: 'Cinzel, serif' }}>
            {selectedDate.getDate()} {getFrenchMonthName(selectedDate.getMonth())} {selectedDate.getFullYear()}
          </p>
        </div>
        
        {/* Kamite Date */}
        <div className="mb-4">
          <p className="text-[#A0A0A0] text-xs uppercase tracking-wider mb-1">Kamite</p>
          <p className="text-[#D4AF37] text-2xl font-bold font-cinzel" style={{ fontFamily: 'Cinzel, serif' }}>
            {formatKamiteDate(selectedKamite)}
          </p>
          {selectedKamite.season && (
            <Tooltip>
              <TooltipTrigger asChild>
                <div 
                  className="inline-flex items-center gap-2 mt-2 px-3 py-1 cursor-help"
                  style={{ 
                    backgroundColor: `${SEASONS[selectedKamite.season]?.color}20`,
                    border: `1px solid ${SEASONS[selectedKamite.season]?.color}40`
                  }}
                >
                  {(() => {
                    const Icon = SEASON_ICONS[selectedKamite.season];
                    return <Icon className="w-4 h-4" style={{ color: SEASONS[selectedKamite.season]?.color }} />;
                  })()}
                  <span className="text-sm text-[#E0E0E0]">
                    {selectedKamite.season} - {selectedKamite.seasonMeaning}
                  </span>
                  <Info className="w-3 h-3 text-[#505050]" />
                </div>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs bg-[#1a1a1a] border border-[#D4AF37]/30 text-[#E0E0E0] p-3">
                <p className="text-sm">{SEASON_DESCRIPTIONS[selectedKamite.season]}</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>

        {/* Events for Selected Date */}
        <div>
          <p className="text-[#A0A0A0] text-xs uppercase tracking-wider mb-3">Événements</p>
          <ScrollArea className="h-[200px]">
            {getEventsForDate(selectedDate).length === 0 ? (
              <p className="text-[#505050] text-sm">Aucun événement</p>
            ) : (
              <div className="space-y-2">
                {getEventsForDate(selectedDate).map((event) => (
                  <div 
                    key={event.event_id}
                    className="p-3 bg-white/5 border border-white/10 rounded-xl group hover:border-[#D4AF37]/50 hover:-translate-y-1 hover:shadow-[0_4px_15px_rgba(212,175,55,0.1)] transition-all duration-300"
                    data-testid={`event-${event.event_id}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: event.color || '#D4AF37' }}
                          />
                          <span className="text-[#E0E0E0] font-medium">{event.title}</span>
                          {event.source === 'imported' && (
                            <span className="text-[9px] bg-[#1B4D89]/20 border border-[#1B4D89]/50 text-[#1B4D89] px-1 font-mono">
                              Importé
                            </span>
                          )}
                        </div>
                        {event.start_time && (
                          <p className="text-[#D4AF37] text-xs ml-5 mt-1">
                            🕐 {event.start_time}{event.end_time ? ` - ${event.end_time}` : ''}
                          </p>
                        )}
                        {event.all_day !== false && !event.start_time && (
                          <p className="text-[#505050] text-xs ml-5 mt-1">Toute la journée</p>
                        )}
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        {event.source !== 'imported' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditEvent(event)}
                            className="p-1 h-auto text-[#A0A0A0] hover:text-[#D4AF37] rounded-none"
                            data-testid={`edit-event-${event.event_id}`}
                            aria-label={`Modifier l'événement ${event.title}`}
                          >
                            <Edit className="w-4 h-4" aria-hidden="true" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteEvent(event.event_id)}
                          className="p-1 h-auto text-[#A0A0A0] hover:text-[#C04000] rounded-none"
                          data-testid={`delete-event-${event.event_id}`}
                          aria-label={`Supprimer l'événement ${event.title}`}
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                    {event.description && (
                      <p className="text-[#505050] text-sm mt-1 ml-5">{event.description}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Upcoming Events Search & List */}
        <div className="pt-4 border-t border-white/10 mt-4">
          <p className="text-[#A0A0A0] text-xs uppercase tracking-wider mb-3">À Venir</p>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#505050]" />
            <Input 
              placeholder="Rechercher un événement..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-white/5 border-white/10 focus:border-[#D4AF37] rounded-xl h-8 text-xs text-[#E0E0E0] placeholder:text-[#505050] transition-colors"
            />
          </div>
          {upcomingEvents.length === 0 ? (
            <p className="text-[#505050] text-xs">Aucun événement à venir trouvé.</p>
          ) : (
            <div className="space-y-2">
              {upcomingEvents.map(event => (
                <div key={`upcoming-${event.event_id}`} className="p-2 bg-white/5 border border-white/5 border-l-2 border-l-[#D4AF37] rounded-lg text-xs flex justify-between hover:bg-white/10 transition-colors">
                  <div className="truncate pr-2">
                    <p className="text-[#E0E0E0] font-medium truncate">{event.title}</p>
                    <p className="text-[#A0A0A0]">{event.start_date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Kamite Months Overview */}
      <div className="glass p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 
            className="text-lg font-bold text-[#E0E0E0] font-cinzel"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Les 12 Mois Kamite
          </h3>
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="w-4 h-4 text-[#505050] cursor-help" />
            </TooltipTrigger>
            <TooltipContent className="max-w-xs bg-[#1a1a1a] border border-[#D4AF37]/30 text-[#E0E0E0] p-3">
              <p className="text-sm mb-2">Le calendrier kamite comprend:</p>
              <ul className="text-xs text-[#A0A0A0] space-y-1">
                <li>• 12 mois de 30 jours chacun (360 jours)</li>
                <li>• 5 jours épagomènes après le dernier mois</li>
                <li>• Total: 365 jours comme le calendrier grégorien</li>
                <li>• Le nouvel an commence le 19 juillet</li>
              </ul>
            </TooltipContent>
          </Tooltip>
        </div>
        
        {/* Seasons */}
        <div className="mb-4 space-y-2">
          {Object.entries(SEASONS).map(([name, info]) => {
            const Icon = SEASON_ICONS[name];
            const isCurrentSeason = todayKamite.season === name;
            return (
              <div 
                key={name}
                className={`
                  flex items-center gap-3 p-2 text-xs
                  ${isCurrentSeason ? 'bg-white/5 border border-white/10' : ''}
                `}
              >
                <Icon className="w-4 h-4 flex-shrink-0" style={{ color: info.color }} />
                <span className="text-[#E0E0E0] font-medium w-16">{name}</span>
                <span className="text-[#A0A0A0]">{info.meaning}</span>
                {isCurrentSeason && (
                  <span className="ml-auto text-[#D4AF37] text-[10px] uppercase tracking-wider font-semibold">
                    Actuelle
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Months list */}
        <div className="space-y-1">
          <p className="text-[#505050] text-xs mb-2">Mois kamite → Medu Neter → Période grégorienne</p>
          <div className="space-y-1">
            {KAMITE_MONTHS.map((month, index) => {
              const isCurrentMonth = todayKamite.month === index;
              const seasonColor = SEASONS[month.season]?.color || '#D4AF37';
              const hieroglyph = getMonthHieroglyph(index);
              
              return (
                <Tooltip key={month.name}>
                  <TooltipTrigger asChild>
                    <div 
                      className={`
                        flex items-center justify-between px-2 py-1.5 text-xs cursor-help transition-colors duration-200
                        ${isCurrentMonth 
                          ? 'bg-[#D4AF37]/20 border border-[#D4AF37]' 
                          : 'bg-[#0A0A0A] border border-white/5 hover:border-white/20'}
                      `}
                    >
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: seasonColor }}
                        />
                        <span className={`font-medium ${isCurrentMonth ? 'text-[#D4AF37]' : 'text-[#E0E0E0]'}`}>
                          {month.name}
                        </span>
                        <span className="text-base" title={hieroglyph.transliteration}>
                          {hieroglyph.hieroglyph}
                        </span>
                      </div>
                      <span className={`text-[10px] ${isCurrentMonth ? 'text-[#F4D06F]' : 'text-[#A0A0A0]'}`}>
                        {month.period}
                      </span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="bg-[#1a1a1a] border border-[#D4AF37]/30 text-[#E0E0E0] p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="font-medium text-base">{month.name}</p>
                      <span className="text-xl">{hieroglyph.hieroglyph}</span>
                    </div>
                    <p className="text-sm text-[#D4AF37]">Medu Neter: {hieroglyph.transliteration}</p>
                    <p className="text-xs text-[#A0A0A0]">Signification: {hieroglyph.meaning}</p>
                    <p className="text-sm text-[#A0A0A0] mt-2">Mois {index + 1}/12 - Saison {month.season}</p>
                    <div className="mt-2 pt-2 border-t border-white/10">
                      <p className="text-xs text-[#505050]">Équivalent grégorien:</p>
                      <p className="text-sm text-[#F4D06F]">{month.period}</p>
                    </div>
                    {isCurrentMonth && (
                      <p className="text-xs text-[#D4AF37] mt-2 font-bold">✦ Mois actuel</p>
                    )}
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </div>
        
        {/* Epagomenal indicator */}
        <div className="mt-4 p-3 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[#D4AF37] text-xs font-medium font-cinzel" style={{ fontFamily: 'Cinzel, serif' }}>
              + 5 Jours Épagomènes (Épa)
            </p>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="w-3 h-3 text-[#505050] cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-xs bg-[#1a1a1a] border border-[#D4AF37]/30 text-[#E0E0E0] p-3">
                <p className="text-sm mb-2">Les 5 jours épagomènes</p>
                <p className="text-xs text-[#A0A0A0]">
                  Ce sont 5 jours "hors du temps", ajoutés après le 12ème mois (Mesorê) pour compléter l'année à 365 jours.
                  Chaque jour est dédié à une divinité de la famille osirienne.
                </p>
                <p className="text-xs text-[#505050] mt-2">Période: 14-18 juillet</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <div className="grid grid-cols-5 gap-1">
            {EPAGOMENAL_DAYS.map((day, i) => {
              const hieroglyph = getEpagomenalHieroglyph(day);
              return (
                <Tooltip key={day}>
                  <TooltipTrigger asChild>
                    <div 
                      className={`
                        text-center py-2 cursor-help transition-colors duration-200
                        ${todayKamite.isEpagomenal && todayKamite.day === i + 1 
                          ? 'bg-[#D4AF37] text-[#050505]' 
                          : 'bg-[#D4AF37]/10 text-[#D4AF37]/70 hover:bg-[#D4AF37]/20'}
                      `}
                    >
                      <span className="text-sm block">{hieroglyph.hieroglyph}</span>
                      <span className="text-[9px] block font-medium">{day}</span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="bg-[#1a1a1a] border border-[#D4AF37]/30 text-[#E0E0E0] p-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{hieroglyph.hieroglyph}</span>
                      <div>
                        <p className="font-medium">Jour de {day}</p>
                        <p className="text-xs text-[#D4AF37]">{hieroglyph.transliteration}</p>
                      </div>
                    </div>
                    <p className="text-xs text-[#A0A0A0] mt-2">Signification: {hieroglyph.meaning}</p>
                    <p className="text-xs text-[#505050]">Épagomène {i + 1}/5 - Naissance de {day}</p>
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
