import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Toaster, toast } from 'sonner';
import { 
  ArrowLeft, 
  Download, 
  Upload, 
  Calendar as CalendarIcon, 
  Info, 
  CheckCircle2, 
  Trash2, 
  Sun,
  BookOpen,
  HelpCircle,
  FileText
} from 'lucide-react';
import { downloadKamiteICS, parseICS } from '../lib/icsExport';

export default function Sync() {
  const navigate = useNavigate();
  const [importedFile, setImportedFile] = useState(null);
  const [parsedEvents, setParsedEvents] = useState([]);
  const [hasExistingImported, setHasExistingImported] = useState(false);

  // Vérifier si des événements importés existent déjà dans localStorage
  useEffect(() => {
    const stored = localStorage.getItem('kamite_events');
    if (stored) {
      const events = JSON.parse(stored);
      const imported = events.some(e => e.source === 'imported');
      setHasExistingImported(imported);
    }
  }, []);

  const handleBackToAgenda = () => {
    navigate('/agenda');
  };

  const handleDownloadKamite = () => {
    try {
      let events = [];
      try {
        const storedEvents = localStorage.getItem('kamite_events');
        if (storedEvents) events = JSON.parse(storedEvents);
      } catch (e) { console.error(e); }
      
      let enabledCelebrations = null;
      try {
        const storedCeleb = localStorage.getItem('enabledCelebrations');
        if (storedCeleb) enabledCelebrations = JSON.parse(storedCeleb);
      } catch (e) { console.error(e); }
      
      downloadKamiteICS(true, events, enabledCelebrations);
      toast.success('Fichier agenda_kamite.ics téléchargé avec succès !');
    } catch (error) {
      console.error(error);
      toast.error('Erreur lors du téléchargement du fichier.');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImportedFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target.result;
        const events = parseICS(text);
        setParsedEvents(events);
        if (events.length > 0) {
          toast.success(`${events.length} événements détectés dans le fichier.`);
        } else {
          toast.warning('Aucun événement valide trouvé dans ce fichier.');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSaveImportedEvents = () => {
    if (parsedEvents.length === 0) {
      toast.error('Aucun événement à importer.');
      return;
    }

    try {
      const stored = localStorage.getItem('kamite_events');
      let localEvents = stored ? JSON.parse(stored) : [];
      
      // Filtrer les anciens événements importés pour éviter les doublons si nécessaire,
      // ou simplement ajouter les nouveaux événements importés à la suite.
      localEvents = [...localEvents, ...parsedEvents];
      
      localStorage.setItem('kamite_events', JSON.stringify(localEvents));
      setHasExistingImported(true);
      toast.success(`${parsedEvents.length} événements importés avec succès dans votre agenda local !`);
      
      // Réinitialiser le sélecteur
      setImportedFile(null);
      setParsedEvents([]);
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de l'enregistrement des événements.");
    }
  };

  const handleClearImportedEvents = () => {
    try {
      const stored = localStorage.getItem('kamite_events');
      if (stored) {
        let localEvents = JSON.parse(stored);
        const initialCount = localEvents.length;
        localEvents = localEvents.filter(e => e.source !== 'imported');
        const removedCount = initialCount - localEvents.length;
        
        localStorage.setItem('kamite_events', JSON.stringify(localEvents));
        setHasExistingImported(false);
        toast.success(`${removedCount} événements importés supprimés.`);
      }
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la suppression des événements importés.");
    }
  };

  const handleExportBackup = () => {
    try {
      const events = localStorage.getItem('kamite_events');
      const prefs = localStorage.getItem('enabledCelebrations');
      const backup = {
        events: events ? JSON.parse(events) : [],
        enabledCelebrations: prefs ? JSON.parse(prefs) : []
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `kamite_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success('Sauvegarde exportée avec succès.');
    } catch (error) {
      console.error(error);
      toast.error('Erreur lors de l\'exportation de la sauvegarde.');
    }
  };

  const handleImportBackup = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.events) {
          localStorage.setItem('kamite_events', JSON.stringify(data.events));
        }
        if (data.enabledCelebrations) {
          localStorage.setItem('enabledCelebrations', JSON.stringify(data.enabledCelebrations));
        }
        toast.success('Sauvegarde restaurée avec succès !');
        // Force refresh state if needed
        setTimeout(() => window.location.reload(), 1500);
      } catch (error) {
        console.error(error);
        toast.error('Fichier de sauvegarde invalide.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden flex flex-col">
      {/* Background Image overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url('/bg-sync.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      {/* Grain overlay */}
      <div className="grain-overlay pointer-events-none" />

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
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#050505]/80 border-b border-white/5 px-4 md:px-12 py-4 flex-none">
        <nav className="flex items-center justify-between max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <img
              src="/logo.png"
              alt="Kamit Agenda"
              className="w-10 h-10 object-contain drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]"
            />
            <span className="hidden sm:inline font-cinzel text-xl font-bold text-[#E0E0E0]" style={{ fontFamily: "Cinzel, serif" }}>
              Kamit Agenda
            </span>
          </div>
          <Button onClick={handleBackToAgenda} className="btn-outline-gold px-3 md:px-6 py-2 flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Retour à l'agenda</span>
          </Button>
        </nav>
      </header>

      {/* Main Body */}
      <main className="flex-grow max-w-4xl mx-auto w-full px-6 py-12 relative z-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-[#E0E0E0] mb-4 font-cinzel tracking-tight" style={{ fontFamily: "Cinzel, serif" }}>
            Synchronisation des Agendas
          </h1>
          <p className="text-[#A0A0A0] max-w-xl mx-auto text-sm md:text-base">
            Gérez la synchronisation locale. Exportez les célébrations ancestrales ou importez vos événements personnels au format standard `.ics`.
          </p>
        </div>

        <Tabs defaultValue="export" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-[#0A0A0A] border border-white/5 rounded-none p-1 mb-8">
            <TabsTrigger value="export" className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#050505] rounded-none py-3 text-sm font-medium transition-all">
              Exporter / S'abonner (Kamite)
            </TabsTrigger>
            <TabsTrigger value="import" className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#050505] rounded-none py-3 text-sm font-medium transition-all">
              Importer mon Agenda personnel
            </TabsTrigger>
          </TabsList>

          {/* EXPORT TAB */}
          <TabsContent value="export" className="space-y-6">
            <Card className="bg-[#0A0A0A] border-white/10 rounded-none relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#D4AF37]" />
              <CardHeader>
                <CardTitle className="font-cinzel text-2xl text-[#E0E0E0]" style={{ fontFamily: "Cinzel, serif" }}>
                  Télécharger les Célébrations Kamites
                </CardTitle>
                <CardDescription className="text-[#A0A0A0]">
                  Générez un fichier au format universel `.ics` contenant toutes les festivités Kamites (Wep Ronpet, Djibon, jours épagomènes) pour les ajouter à vos applications habituelles.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 text-[#E0E0E0]">
                <div className="bg-[#121212] border border-white/5 p-4 flex gap-4 items-start">
                  <Info className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Célébrations incluses :</h4>
                    <p className="text-xs text-[#A0A0A0] leading-relaxed">
                      Nouvel An (Wep Ronpet), Fête de Thot, Fête d'Opet, Célébrations d'Isis, Osiris, Hathor, Sekhmet, les 5 jours épagomènes sacrés (Osiris, Horus, Set, Isis, Nephthys), et d'autres fêtes panafricaines clés.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-[#D4AF37] text-sm uppercase tracking-wider">Comment synchroniser avec Google Agenda ?</h3>
                  <ol className="list-decimal list-inside text-xs text-[#A0A0A0] space-y-2 leading-relaxed">
                    <li>Cliquez sur le bouton de téléchargement ci-dessous pour obtenir le fichier <code className="text-[#D4AF37] bg-[#121212] px-1 py-0.5">.ics</code>.</li>
                    <li>Ouvrez votre <span className="text-[#E0E0E0] font-medium">Google Agenda</span> sur votre ordinateur.</li>
                    <li>En haut à droite, cliquez sur l'icône de <span className="text-[#E0E0E0] font-medium">Paramètres</span> (la roue crantée).</li>
                    <li>Dans le menu de gauche, sélectionnez <span className="text-[#E0E0E0] font-medium">Importer et exporter</span>.</li>
                    <li>Sélectionnez le fichier téléchargé et choisissez l'agenda dans lequel importer les événements.</li>
                    <li>Cliquez sur <span className="text-[#E0E0E0] font-medium">Importer</span>. Les dates et célébrations de l'agenda Kamite y apparaîtront instantanément !</li>
                  </ol>
                </div>
              </CardContent>
              <CardFooter className="border-t border-white/5 pt-6 flex justify-center">
                <Button onClick={handleDownloadKamite} className="btn-gold px-8 py-4 font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                  <Download className="w-5 h-5" />
                  Télécharger le fichier .ics Kamite
                </Button>
              </CardFooter>
            </Card>

            <Card className="bg-[#0A0A0A] border-white/10 rounded-none relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#1B4D89]" />
              <CardHeader>
                <CardTitle className="font-cinzel text-xl text-[#E0E0E0]" style={{ fontFamily: "Cinzel, serif" }}>
                  Sauvegarde Complète (Backup JSON)
                </CardTitle>
                <CardDescription className="text-[#A0A0A0]">
                  Sauvegardez vos événements personnels et vos préférences, ou restaurez-les sur un autre appareil.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button onClick={handleExportBackup} className="w-full btn-outline-gold justify-start px-4 py-6 border-[#1B4D89]/50 text-[#E0E0E0] hover:bg-[#1B4D89]/20 hover:border-[#1B4D89] transition-colors rounded-none flex items-center gap-3">
                  <Download className="w-5 h-5 text-[#1B4D89]" />
                  <div className="text-left">
                    <p className="font-medium text-sm">Exporter la sauvegarde</p>
                    <p className="text-xs text-[#A0A0A0]">Télécharger un fichier .json</p>
                  </div>
                </Button>
                
                <div className="relative">
                  <input 
                    type="file" 
                    accept=".json" 
                    onChange={handleImportBackup} 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    title="Restaurer une sauvegarde"
                  />
                  <Button className="w-full btn-outline-gold justify-start px-4 py-6 border-[#C04000]/50 text-[#E0E0E0] hover:bg-[#C04000]/20 hover:border-[#C04000] transition-colors rounded-none flex items-center gap-3 relative overflow-hidden pointer-events-none">
                    <Upload className="w-5 h-5 text-[#C04000]" />
                    <div className="text-left">
                      <p className="font-medium text-sm">Restaurer la sauvegarde</p>
                      <p className="text-xs text-[#A0A0A0]">Importer un fichier .json existant</p>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* IMPORT TAB */}
          <TabsContent value="import" className="space-y-6">
            <Card className="bg-[#0A0A0A] border-white/10 rounded-none relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#C04000]" />
              <CardHeader>
                <CardTitle className="font-cinzel text-2xl text-[#E0E0E0]" style={{ fontFamily: "Cinzel, serif" }}>
                  Importer vos événements personnels
                </CardTitle>
                <CardDescription className="text-[#A0A0A0]">
                  Chargez votre fichier `.ics` (exporté depuis Google Agenda ou Outlook) pour afficher vos rendez-vous personnels directement en surcouche sur le calendrier Kamite.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-2 border-dashed border-white/10 hover:border-[#D4AF37]/40 transition-colors p-8 text-center bg-[#121212]/30 cursor-pointer relative">
                  <input 
                    type="file" 
                    accept=".ics" 
                    onChange={handleFileChange} 
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <Upload className="w-10 h-10 text-[#D4AF37] mx-auto mb-4" />
                  <p className="text-[#E0E0E0] font-medium text-sm mb-1">
                    {importedFile ? importedFile.name : "Cliquez ou glissez un fichier .ics ici"}
                  </p>
                  <p className="text-xs text-[#505050]">
                    Taille maximale recommandée : 5 Mo
                  </p>
                </div>

                {parsedEvents.length > 0 && (
                  <div className="bg-[#121212] border border-white/5 p-4 space-y-3">
                    <div className="flex items-center gap-2 text-[#2E8B57]">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="font-semibold text-sm">Fichier validé</span>
                    </div>
                    <p className="text-xs text-[#A0A0A0]">
                      Nous avons trouvé <strong className="text-[#E0E0E0]">{parsedEvents.length}</strong> événements dans le fichier. Cliquez sur le bouton ci-dessous pour confirmer leur import dans votre stockage local.
                    </p>
                    <div className="max-h-[150px] overflow-y-auto border border-white/5 bg-black/30 p-2 space-y-1.5 rounded-none">
                      {parsedEvents.slice(0, 10).map((evt, i) => (
                        <div key={i} className="text-[11px] text-[#A0A0A0] flex justify-between">
                          <span className="text-[#E0E0E0] truncate max-w-[200px]">{evt.title}</span>
                          <span>{evt.start_date}</span>
                        </div>
                      ))}
                      {parsedEvents.length > 10 && (
                        <div className="text-[10px] text-[#505050] text-center pt-1">
                          ... et {parsedEvents.length - 10} autres événements
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {hasExistingImported && (
                  <div className="bg-[#C04000]/10 border border-[#C04000]/30 p-4 flex justify-between items-center gap-4">
                    <div className="flex gap-3 items-start">
                      <Trash2 className="w-5 h-5 text-[#C04000] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm text-[#E0E0E0]">Événements importés existants</h4>
                        <p className="text-xs text-[#A0A0A0]">
                          Vous avez déjà des événements externes importés dans votre agenda local. Vous pouvez les effacer à tout moment.
                        </p>
                      </div>
                    </div>
                    <Button onClick={handleClearImportedEvents} variant="outline" className="text-[#C04000] border-[#C04000]/50 hover:bg-[#C04000]/10 hover:text-[#C04000] rounded-none text-xs flex items-center gap-1.5">
                      Supprimer l'import
                    </Button>
                  </div>
                )}
              </CardContent>
              <CardFooter className="border-t border-white/5 pt-6 flex justify-end gap-3">
                {importedFile && (
                  <Button onClick={() => { setImportedFile(null); setParsedEvents([]); }} variant="ghost" className="text-[#A0A0A0] hover:text-[#E0E0E0] hover:bg-white/5 rounded-none">
                    Réinitialiser
                  </Button>
                )}
                <Button 
                  onClick={handleSaveImportedEvents} 
                  disabled={parsedEvents.length === 0} 
                  className="btn-gold rounded-none px-6 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Confirmer l'importation locale
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-8 border-t border-white/10 flex-none text-center bg-[#050505] relative z-10" role="contentinfo">
        <p className="text-[#767676] text-xs">
          © {new Date().getFullYear()} Kamit Agenda. Tous les traitements sont effectués localement dans votre navigateur.
        </p>
      </footer>
    </div>
  );
}
