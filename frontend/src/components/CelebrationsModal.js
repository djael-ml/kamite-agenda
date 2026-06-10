import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Switch } from './ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from './ui/dialog';
import { Sparkles, Star } from 'lucide-react';
import { CELEBRATION_CATEGORIES, CELEBRATIONS, CELEBRATION_ICONS } from '../lib/celebrations';

export default function CelebrationsModal({
  showCelebrationsModal,
  setShowCelebrationsModal,
  enabledCelebrations,
  toggleCategory,
  toggleCelebration
}) {
  return (
    <Dialog open={showCelebrationsModal} onOpenChange={setShowCelebrationsModal}>
      <DialogContent className="bg-[#121212] border border-white/10 text-[#E0E0E0] max-w-2xl max-h-[80vh] rounded-none">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-cinzel" style={{ fontFamily: 'Cinzel, serif' }}>
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            Célébrations Annuelles
          </DialogTitle>
          <DialogDescription className="text-[#A0A0A0]">
            Choisissez les célébrations à afficher dans votre calendrier
          </DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6 py-4">
            {Object.entries(CELEBRATION_CATEGORIES).map(([categoryKey, category]) => {
              const categoryCelebrations = CELEBRATIONS.filter(c => c.category === categoryKey);
              const enabledCount = categoryCelebrations.filter(c => enabledCelebrations.includes(c.id)).length;
              const allEnabled = enabledCount === categoryCelebrations.length;
              
              return (
                <div key={categoryKey} className="space-y-3">
                  <div 
                    className="flex items-center justify-between p-3 cursor-pointer hover:bg-white/5 transition-colors border-l-2"
                    style={{ borderLeftColor: category.color }}
                    onClick={() => toggleCategory(categoryKey)}
                  >
                    <div>
                      <h3 className="font-medium text-[#E0E0E0] font-cinzel" style={{ fontFamily: 'Cinzel, serif' }}>
                        {category.name}
                      </h3>
                      <p className="text-xs text-[#A0A0A0]">{category.description}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#505050]">
                        {enabledCount}/{categoryCelebrations.length}
                      </span>
                      <Switch 
                        checked={allEnabled}
                        onCheckedChange={() => toggleCategory(categoryKey)}
                        className="data-[state=checked]:bg-[#D4AF37]"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2 ml-4">
                    {categoryCelebrations.map((celebration) => {
                      const CelebIcon = CELEBRATION_ICONS[celebration.icon] || Star;
                      const isEnabled = enabledCelebrations.includes(celebration.id);
                      const dateStr = celebration.endDate 
                        ? `${celebration.date.day}/${celebration.date.month} - ${celebration.endDate.day}/${celebration.endDate.month}`
                        : `${celebration.date.day}/${celebration.date.month}`;
                      
                      return (
                        <div 
                          key={celebration.id}
                          className={`
                            p-3 border transition-colors cursor-pointer
                            ${isEnabled 
                              ? 'bg-white/5 border-white/20' 
                              : 'bg-transparent border-white/5 hover:border-white/10'}
                          `}
                          onClick={() => toggleCelebration(celebration.id)}
                        >
                          <div className="flex items-start gap-3">
                            <CelebIcon 
                              className="w-5 h-5 mt-0.5 flex-shrink-0"
                              style={{ color: isEnabled ? celebration.color : '#505050' }}
                            />
                            <div className="flex-grow">
                              <div className="flex items-center justify-between">
                                <p className={`font-medium ${isEnabled ? 'text-[#E0E0E0]' : 'text-[#A0A0A0]'}`}>
                                  {celebration.name}
                                </p>
                                <Switch 
                                  checked={isEnabled}
                                  onCheckedChange={() => toggleCelebration(celebration.id)}
                                  className="data-[state=checked]:bg-[#D4AF37]"
                                />
                              </div>
                              <p className="text-xs text-[#505050]">{celebration.subtitle}</p>
                              <p className="text-xs text-[#A0A0A0] mt-1 line-clamp-2">
                                {celebration.description}
                              </p>
                              <p className="text-xs mt-2" style={{ color: celebration.color }}>
                                📅 {dateStr}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
        
        <DialogFooter className="border-t border-white/10 pt-4">
          <div className="flex items-center justify-between w-full">
            <p className="text-sm text-[#A0A0A0]">
              {enabledCelebrations.length} célébration(s) activée(s)
            </p>
            <Button
              onClick={() => setShowCelebrationsModal(false)}
              className="btn-gold rounded-none"
            >
              Fermer
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
