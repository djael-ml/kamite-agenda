import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from './ui/dialog';
import { getFrenchMonthName, formatKamiteDate } from '../lib/kamiteConverter';
import { getMonthHieroglyph } from '../lib/hieroglyphs';

export default function EventModal({
  showEventModal,
  setShowEventModal,
  editingEvent,
  eventForm,
  setEventForm,
  selectedDate,
  selectedKamite,
  handleSaveEvent
}) {
  return (
    <Dialog open={showEventModal} onOpenChange={setShowEventModal}>
      <DialogContent className="bg-[#121212] border border-white/10 text-[#E0E0E0] rounded-none">
        <DialogHeader>
          <DialogTitle className="font-cinzel" style={{ fontFamily: 'Cinzel, serif' }}>
            {editingEvent ? 'Modifier l\'événement' : 'Nouvel événement'}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Formulaire pour {editingEvent ? 'modifier' : 'créer'} un événement dans le calendrier complet.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Titre</Label>
            <Input
              id="title"
              value={eventForm.title}
              onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
              placeholder="Titre de l'événement"
              className="bg-[#0A0A0A] border-white/10 focus:border-[#D4AF37] rounded-none"
              data-testid="event-title-input"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={eventForm.description}
              onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
              placeholder="Description (optionnel)"
              className="bg-[#0A0A0A] border-white/10 focus:border-[#D4AF37] rounded-none min-h-[80px]"
              data-testid="event-description-input"
            />
          </div>
          
          {/* All day toggle and time inputs */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="all_day">Toute la journée</Label>
              <Switch
                id="all_day"
                checked={eventForm.all_day}
                onCheckedChange={(checked) => setEventForm({ ...eventForm, all_day: checked })}
                className="data-[state=checked]:bg-[#D4AF37]"
                data-testid="all-day-switch"
              />
            </div>
            
            {!eventForm.all_day && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start_time">Heure de début</Label>
                  <Input
                    id="start_time"
                    type="time"
                    value={eventForm.start_time}
                    onChange={(e) => setEventForm({ ...eventForm, start_time: e.target.value })}
                    className="bg-[#0A0A0A] border-white/10 focus:border-[#D4AF37] rounded-none"
                    data-testid="start-time-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end_time">Heure de fin</Label>
                  <Input
                    id="end_time"
                    type="time"
                    value={eventForm.end_time}
                    onChange={(e) => setEventForm({ ...eventForm, end_time: e.target.value })}
                    className="bg-[#0A0A0A] border-white/10 focus:border-[#D4AF37] rounded-none"
                    data-testid="end-time-input"
                  />
                </div>
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="color">Couleur</Label>
            <div className="flex gap-2">
              {['#D4AF37', '#C04000', '#2E8B57', '#1B4D89', '#CC7722'].map((color) => (
                <button
                  key={color}
                  onClick={() => setEventForm({ ...eventForm, color })}
                  className={`
                    w-8 h-8 rounded-full transition-transform duration-200
                    ${eventForm.color === color ? 'scale-125 ring-2 ring-white/50' : 'hover:scale-110'}
                  `}
                  style={{ backgroundColor: color }}
                  data-testid={`color-${color}`}
                  aria-label={`Choisir la couleur ${color}`}
                />
              ))}
            </div>
          </div>
          
          <div className="p-3 bg-[#0A0A0A] border border-white/10">
            <p className="text-[#A0A0A0] text-xs mb-1">Date sélectionnée</p>
            <p className="text-[#E0E0E0]">
              {selectedDate.getDate()} {getFrenchMonthName(selectedDate.getMonth())} {selectedDate.getFullYear()}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-[#D4AF37] text-sm">
                = {formatKamiteDate(selectedKamite)}
              </p>
              <span className="text-lg" title="Hiéroglyphe du mois">
                {getMonthHieroglyph(selectedKamite.month).hieroglyph}
              </span>
            </div>
          </div>
        </div>
        
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setShowEventModal(false)}
            className="btn-outline-gold rounded-none"
            data-testid="cancel-event-btn"
          >
            Annuler
          </Button>
          <Button
            onClick={handleSaveEvent}
            className="btn-gold rounded-none"
            data-testid="save-event-btn"
          >
            {editingEvent ? 'Modifier' : 'Créer'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
