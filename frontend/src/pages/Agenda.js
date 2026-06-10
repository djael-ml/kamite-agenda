import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { ScrollArea } from '../components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../components/ui/tooltip';
import { Switch } from '../components/ui/switch';
import { Toaster, toast } from 'sonner';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Sun, 
  Calendar as CalendarIcon,
  Trash2,
  Edit,
  User,
  Info,
  Droplets,
  Leaf,
  Wheat,
  Sparkles,
  Star,
  Moon,
  Heart,
  Eye,
  Flame,
  BookOpen,
  Globe,
  Flag,
  Link2,
  Mic,
  Crown,
  Zap,
  Shield,
  Cloud,
  Wind,
  TreeDeciduous,
  Waves,
  Crosshair,
  Users,
  Mountain,
  Download,
  BellRing,
  FileText
} from 'lucide-react';
import { 
  gregorianToKamite, 
  formatKamiteDate, 
  getGregorianMonthWithKamite,
  getFrenchMonthName,
  getFrenchDayName,
  getMonthAbbr,
  KAMITE_MONTHS,
  SEASONS,
  EPAGOMENAL_DAYS
} from '../lib/kamiteConverter';
import { 
  CELEBRATIONS, 
  getCelebrationsForDate 
} from '../lib/celebrations';
import { generateMonthPDF, generateYearPDF } from '../lib/pdfExport';

// Components
import DateBanner from '../components/DateBanner';
import CalendarGrid from '../components/CalendarGrid';
import Sidebar from '../components/Sidebar';
import EventModal from '../components/EventModal';
import CelebrationsModal from '../components/CelebrationsModal';

// Season icons mapping
const SEASON_ICONS = {
  Akhet: Droplets,
  Peret: Leaf,
  Shemu: Wheat,
};

// Celebration icons mapping
const CELEBRATION_ICONS = {
  sun: Sun,
  moon: Moon,
  star: Star,
  stars: Sparkles,
  heart: Heart,
  eye: Eye,
  flame: Flame,
  leaf: Leaf,
  candle: Flame,
  book: BookOpen,
  globe: Globe,
  flag: Flag,
  link: Link2,
  mic: Mic,
  user: User,
  users: Users,
  peace: Heart,
  crown: Crown,
  zap: Zap,
  shield: Shield,
  cloud: Cloud,
  wind: Wind,
  tree: TreeDeciduous,
  waves: Waves,
  crosshair: Crosshair,
  earth: Mountain,
  pyramid: Mountain,
  sparkles: Sparkles,
};

// Season descriptions for beginners
const SEASON_DESCRIPTIONS = {
  Akhet: "Saison de l'inondation du Nil (juillet-novembre). Les eaux fertilisantes du Nil recouvrent les terres.",
  Peret: "Saison de l'émergence/germination (novembre-mars). Les eaux se retirent, les cultures poussent.",
  Shemu: "Saison de la moisson/récolte (mars-juillet). Période sèche où l'on récolte les fruits du travail.",
};

export default function Agenda() {
  const navigate = useNavigate();
  
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    color: '#D4AF37',
    all_day: true,
    start_time: '',
    end_time: '',
  });
  
  // Celebrations state
  const [showCelebrationsModal, setShowCelebrationsModal] = useState(false);
  const [enabledCelebrations, setEnabledCelebrations] = useState(() => {
    // Activer toutes les célébrations par défaut si aucune sélection enregistrée
    const saved = localStorage.getItem('enabledCelebrations');
    if (saved) {
      return JSON.parse(saved);
    }
    // Par défaut, activer toutes les célébrations kamites
    return CELEBRATIONS.map(c => c.id);
  });

  // Save celebrations to localStorage when changed
  useEffect(() => {
    localStorage.setItem('enabledCelebrations', JSON.stringify(enabledCelebrations));
  }, [enabledCelebrations]);

  // Toggle a celebration
  const toggleCelebration = (celebrationId) => {
    setEnabledCelebrations(prev => {
      if (prev.includes(celebrationId)) {
        return prev.filter(id => id !== celebrationId);
      } else {
        return [...prev, celebrationId];
      }
    });
  };

  // Enable all celebrations in a category
  const toggleCategory = (category) => {
    const categoryIds = CELEBRATIONS
      .filter(c => c.category === category)
      .map(c => c.id);
    
    const allEnabled = categoryIds.every(id => enabledCelebrations.includes(id));
    
    if (allEnabled) {
      setEnabledCelebrations(prev => prev.filter(id => !categoryIds.includes(id)));
    } else {
      setEnabledCelebrations(prev => [...new Set([...prev, ...categoryIds])]);
    }
  };

  // Fetch events from local storage
  const fetchEvents = useCallback(() => {
    try {
      const stored = localStorage.getItem('kamite_events');
      if (stored) {
        setEvents(JSON.parse(stored));
      } else {
        setEvents([]);
      }
    } catch (error) {
      console.error('Error fetching events from localStorage:', error);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // Calendar navigation
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
  };

  // Get calendar days
  const calendarDays = getGregorianMonthWithKamite(
    currentDate.getFullYear(),
    currentDate.getMonth()
  );

  // Check if a date has events
  const getEventsForDate = (date) => {
    if (!date) return [];
    const dateStr = date.toISOString().split('T')[0];
    return events.filter(event => event.start_date === dateStr);
  };

  // Event handlers
  const handleDateClick = (dayData) => {
    if (!dayData) return;
    setSelectedDate(dayData.gregorian);
  };

  const handleCreateEvent = () => {
    setEditingEvent(null);
    setEventForm({
      title: '',
      description: '',
      color: '#D4AF37',
      all_day: true,
      start_time: '',
      end_time: '',
    });
    setShowEventModal(true);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setEventForm({
      title: event.title,
      description: event.description || '',
      color: event.color || '#D4AF37',
      all_day: event.all_day !== false,
      start_time: event.start_time || '',
      end_time: event.end_time || '',
    });
    setShowEventModal(true);
  };

  const handleSaveEvent = () => {
    if (!eventForm.title.trim()) {
      toast.error('Le titre est requis');
      return;
    }

    try {
      const stored = localStorage.getItem('kamite_events');
      let localEvents = stored ? JSON.parse(stored) : [];

      const eventData = {
        event_id: editingEvent ? editingEvent.event_id : `local-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        title: eventForm.title,
        description: eventForm.description,
        start_date: selectedDate.toISOString().split('T')[0],
        color: eventForm.color,
        all_day: eventForm.all_day,
        start_time: eventForm.all_day ? null : eventForm.start_time || null,
        end_time: eventForm.all_day ? null : eventForm.end_time || null,
        source: editingEvent ? editingEvent.source : 'local'
      };

      if (editingEvent) {
        localEvents = localEvents.map(e => e.event_id === editingEvent.event_id ? eventData : e);
        toast.success('Événement modifié');
      } else {
        localEvents.push(eventData);
        toast.success('Événement créé');
      }

      localStorage.setItem('kamite_events', JSON.stringify(localEvents));
      setShowEventModal(false);
      fetchEvents();

    } catch (error) {
      console.error('Error saving event:', error);
      toast.error('Erreur lors de la sauvegarde');
    }
  };

  // Export handlers
  const handleExportMonth = () => {
    generateMonthPDF(currentDate.getFullYear(), currentDate.getMonth(), events);
    toast.success('PDF du mois généré');
  };

  const handleExportYear = () => {
    generateYearPDF(currentDate.getFullYear());
    toast.success('PDF annuel généré');
  };

  const handleDeleteEvent = (eventId) => {
    try {
      const stored = localStorage.getItem('kamite_events');
      if (stored) {
        let localEvents = JSON.parse(stored);
        localEvents = localEvents.filter(e => e.event_id !== eventId);
        localStorage.setItem('kamite_events', JSON.stringify(localEvents));
        toast.success('Événement supprimé');
        fetchEvents();
      }
    } catch (error) {
      console.error('Error deleting event:', error);
      toast.error('Erreur lors de la suppression');
    }
  };

  // Get today's Kamite date
  const today = new Date();
  const todayKamite = gregorianToKamite(today);
  const selectedKamite = gregorianToKamite(selectedDate);

  // Get season icon
  const SeasonIcon = todayKamite.season ? SEASON_ICONS[todayKamite.season] : Sun;

  // Check if a date is today
  const isToday = (date) => {
    return date && 
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  };

  // Check if a date is selected
  const isSelected = (date) => {
    return date && 
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear();
  };

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-[#050505] relative pb-12 overflow-hidden" data-testid="dashboard-container">
        {/* Background Image */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('/bg-landing.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "fixed",
          }}
        />
        {/* Grain overlay */}
        <div className="grain-overlay" />
        
        <Toaster 
          theme="dark" 
          position="top-right"
          toastOptions={{
            style: {
              background: '#121212',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              color: '#E0E0E0',
            },
          }}
        />

        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-[#050505]/80 border-b border-white/5 px-4 md:px-6 py-4 flex-none">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 md:gap-3 cursor-pointer flex-shrink-0" onClick={() => navigate('/')}>
              <img
                src="/logo.png"
                alt="Kamit Agenda"
                className="w-8 h-8 md:w-10 md:h-10 object-contain"
              />
              <div className="hidden sm:block">
                <span className="font-bold text-[#E0E0E0] text-lg font-cinzel" style={{ fontFamily: 'Cinzel, serif' }}>
                  Kamit Agenda
                </span>
                <p className="text-[#A0A0A0] text-xs">Calendrier Ancestral</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 md:gap-3">


              {/* Sync navigation button */}
              <Button 
                onClick={() => navigate('/sync')}
                className="flex items-center gap-2 px-3 md:px-4 py-2 bg-[#1B4D89]/10 border border-[#1B4D89]/50 text-[#E0E0E0] hover:bg-[#1B4D89]/20 hover:border-[#1B4D89] transition-colors rounded-none"
                data-testid="sync-agendas-btn"
              >
                <CalendarIcon className="w-4 h-4 text-[#D4AF37]" />
                <span className="hidden md:inline text-sm font-medium">Synchroniser</span>
              </Button>
              
              {/* Celebrations config button */}
              <Button 
                onClick={() => setShowCelebrationsModal(true)}
                className="flex items-center gap-2 px-3 md:px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37]/20 hover:border-[#D4AF37] transition-colors rounded-none"
                data-testid="celebrations-btn"
              >
                <Sparkles className="w-4 h-4" />
                <span className="hidden md:inline text-sm font-medium">Célébrations</span>
                {enabledCelebrations.length > 0 && (
                  <span className="w-5 h-5 bg-[#D4AF37] text-[#050505] text-xs rounded-full flex items-center justify-center font-bold">
                    {enabledCelebrations.length}
                  </span>
                )}
              </Button>

              <div className="w-px h-6 bg-white/10 mx-1 hidden md:block" />

              <Button
                onClick={() => navigate('/')}
                variant="ghost"
                className="text-[#A0A0A0] hover:text-[#E0E0E0] hover:bg-white/5 rounded-none text-sm px-2 md:px-3 py-2 hidden sm:flex"
                data-testid="landing-btn"
              >
                Accueil
              </Button>
            </div>
          </div>
        </header>

        <DateBanner
          today={today}
          todayKamite={todayKamite}
          SeasonIcon={SeasonIcon}
          SEASON_DESCRIPTIONS={SEASON_DESCRIPTIONS}
        />

        <main className="px-6 py-8 max-w-7xl mx-auto relative z-10 animate-slide-up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <CalendarGrid
                currentDate={currentDate}
                calendarDays={calendarDays}
                events={events}
                enabledCelebrations={enabledCelebrations}
                handleDateClick={handleDateClick}
                handleExportMonth={handleExportMonth}
                handleExportYear={handleExportYear}
                goToToday={goToToday}
                goToPreviousMonth={goToPreviousMonth}
                goToNextMonth={goToNextMonth}
                getEventsForDate={getEventsForDate}
                isToday={isToday}
                isSelected={isSelected}
              />
            </div>

            <Sidebar
              selectedDate={selectedDate}
              selectedKamite={selectedKamite}
              events={events}
              enabledCelebrations={enabledCelebrations}
              getEventsForDate={getEventsForDate}
              handleCreateEvent={handleCreateEvent}
              handleEditEvent={handleEditEvent}
              handleDeleteEvent={handleDeleteEvent}
              todayKamite={todayKamite}
              SEASON_ICONS={SEASON_ICONS}
              SEASON_DESCRIPTIONS={SEASON_DESCRIPTIONS}
            />
          </div>
        </main>

        <EventModal
          showEventModal={showEventModal}
          setShowEventModal={setShowEventModal}
          editingEvent={editingEvent}
          eventForm={eventForm}
          setEventForm={setEventForm}
          selectedDate={selectedDate}
          selectedKamite={selectedKamite}
          handleSaveEvent={handleSaveEvent}
        />

        <CelebrationsModal
          showCelebrationsModal={showCelebrationsModal}
          setShowCelebrationsModal={setShowCelebrationsModal}
          enabledCelebrations={enabledCelebrations}
          toggleCategory={toggleCategory}
          toggleCelebration={toggleCelebration}
        />
      </div>
    </TooltipProvider>
  );
}
