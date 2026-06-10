import { CELEBRATIONS } from './celebrations';
import { gregorianToKamite, formatKamiteDate } from './kamiteConverter';

/**
 * Génère le contenu au format ICS pour toutes les célébrations Kamites et les jours discrets
 * @param {boolean} includeDailyDays - Si vrai, inclut les 365 jours de l'année au format discret
 * @param {Array} events - Les événements utilisateur à inclure
 * @param {Array} enabledCelebrations - Les IDs des célébrations actives
 */
export const generateKamiteICS = (includeDailyDays = true, events = [], enabledCelebrations = null) => {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kamite Agenda//FR',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:Agenda Kamite',
    'X-WR-TIMEZONE:UTC',
    'METHOD:PUBLISH',
  ];

  const currentYear = new Date().getFullYear();
  // Générer les célébrations pour l'année précédente, en cours, et les 2 suivantes
  const years = [currentYear - 1, currentYear, currentYear + 1, currentYear + 2];

  // 1. Ajouter les Célébrations (Événements marquants)
  CELEBRATIONS.forEach(celeb => {
    if (enabledCelebrations && !enabledCelebrations.includes(celeb.id)) return;
    
    years.forEach(year => {
      const pad = (num) => String(num).padStart(2, '0');
      const startMonth = pad(celeb.date.month);
      const startDay = pad(celeb.date.day);
      
      let dtStart = `${year}${startMonth}${startDay}`;
      let dtEnd = '';
      
      if (celeb.endDate) {
        let endYear = year;
        if (celeb.endDate.month < celeb.date.month) {
          endYear = year + 1;
        }
        const endMonth = pad(celeb.endDate.month);
        const endDayObj = new Date(endYear, celeb.endDate.month - 1, celeb.endDate.day + 1);
        const endMonthStr = pad(endDayObj.getMonth() + 1);
        const endDayStr = pad(endDayObj.getDate());
        dtEnd = `DTEND;VALUE=DATE:${endDayObj.getFullYear()}${endMonthStr}${endDayStr}`;
      } else {
        const endDayObj = new Date(year, celeb.date.month - 1, celeb.date.day + 1);
        const endMonthStr = pad(endDayObj.getMonth() + 1);
        const endDayStr = pad(endDayObj.getDate());
        dtEnd = `DTEND;VALUE=DATE:${endDayObj.getFullYear()}${endMonthStr}${endDayStr}`;
      }

      lines.push('BEGIN:VEVENT');
      lines.push(`UID:${celeb.id}-${year}@kamite-agenda.com`);
      lines.push(`DTSTAMP:${year}${startMonth}${startDay}T000000Z`);
      lines.push(`DTSTART;VALUE=DATE:${dtStart}`);
      lines.push(dtEnd);
      lines.push(`SUMMARY:🎉 ${celeb.name} - ${celeb.subtitle}`);
      lines.push(`DESCRIPTION:${celeb.description || ''}`);
      lines.push('END:VEVENT');
    });
  });

  // 2. Ajouter les événements utilisateur
  events.forEach(evt => {
    if (!evt.start_date) return;
    const dateParts = evt.start_date.split('-');
    if (dateParts.length !== 3) return;
    
    const y = dateParts[0];
    const m = dateParts[1];
    const d = dateParts[2];
    let dtStart = `${y}${m}${d}`;
    let dtEnd = '';
    
    if (evt.all_day) {
      dtStart = `DTSTART;VALUE=DATE:${dtStart}`;
      // End date for all-day events should be the next day
      const startObj = new Date(parseInt(y), parseInt(m) - 1, parseInt(d));
      startObj.setDate(startObj.getDate() + 1);
      const pad = (num) => String(num).padStart(2, '0');
      const endM = pad(startObj.getMonth() + 1);
      const endD = pad(startObj.getDate());
      dtEnd = `DTEND;VALUE=DATE:${startObj.getFullYear()}${endM}${endD}`;
    } else {
      const startTime = evt.start_time ? evt.start_time.replace(':', '') + '00' : '000000';
      dtStart = `DTSTART;TZID=UTC:${y}${m}${d}T${startTime}`;
      
      let endTime = evt.end_time ? evt.end_time.replace(':', '') + '00' : '';
      if (!endTime) {
        // default to 1 hour later
        let h = parseInt(evt.start_time ? evt.start_time.split(':')[0] : '0');
        let min = evt.start_time ? evt.start_time.split(':')[1] : '00';
        h = (h + 1).toString().padStart(2, '0');
        endTime = `${h}${min}00`;
      }
      dtEnd = `DTEND;TZID=UTC:${y}${m}${d}T${endTime}`;
    }

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${evt.event_id || Math.random().toString(36).substring(2)}@kamite-agenda.com`);
    lines.push(`DTSTAMP:${y}${m}${d}T000000Z`);
    lines.push(dtStart);
    lines.push(dtEnd);
    lines.push(`SUMMARY:${evt.title}`);
    if (evt.description) lines.push(`DESCRIPTION:${evt.description.replace(/\n/g, '\\n')}`);
    lines.push('END:VEVENT');
  });

  // 3. Ajouter les jours Kamites de façon discrète (Si activé)
  if (includeDailyDays) {
    // Générer pour deux ans : du 19 Juillet 2025 au 18 Juillet 2027
    const startDate = new Date(2025, 6, 19); // 19 juillet
    const endDate = new Date(2027, 6, 19);   // 19 juillet (exclusif)

    for (let d = new Date(startDate); d < endDate; d.setDate(d.getDate() + 1)) {
      const year = d.getFullYear();
      const month = d.getMonth() + 1;
      const day = d.getDate();
      
      const pad = (num) => String(num).padStart(2, '0');
      const startStr = `${year}${pad(month)}${pad(day)}`;
      
      const nextD = new Date(d);
      nextD.setDate(nextD.getDate() + 1);
      const endStr = `${nextD.getFullYear()}${pad(nextD.getMonth() + 1)}${pad(nextD.getDate())}`;
      
      const kamiteDate = gregorianToKamite(d);
      const formattedKamite = formatKamiteDate(kamiteDate);
      
      lines.push('BEGIN:VEVENT');
      lines.push(`UID:kamite-day-${startStr}@kamite-agenda.com`);
      lines.push(`DTSTAMP:${startStr}T000000Z`);
      lines.push(`DTSTART;VALUE=DATE:${startStr}`);
      lines.push(`DTEND;VALUE=DATE:${endStr}`);
      lines.push(`SUMMARY:📅 ${formattedKamite}`);
      lines.push('TRANSP:TRANSPARENT'); // Indique que le créneau est libre (discret)
      lines.push(`DESCRIPTION:Calendrier Kamite. Saison : ${kamiteDate.seasonMeaning || 'Jours hors du temps'}.`);
      // Pas de VALARM pour qu'il n'y ait aucune notification ou alerte
      lines.push('END:VEVENT');
    }
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
};

/**
 * Lance le téléchargement du fichier ICS de l'agenda Kamite
 * @param {boolean} includeDailyDays - Si vrai, inclut les jours discrets
 * @param {Array} events - Les événements utilisateur
 * @param {Array} enabledCelebrations - Les IDs des célébrations actives
 */
export const downloadKamiteICS = (includeDailyDays = true, events = [], enabledCelebrations = null) => {
  const icsContent = generateKamiteICS(includeDailyDays, events, enabledCelebrations);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'agenda_kamite.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Parse un fichier .ics brut en tableau d'événements exploitables
 */
export const parseICS = (text) => {
  const events = [];
  const lines = text.split(/\r?\n/);
  let currentEvent = null;
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    
    // Gérer le repliage de ligne
    while (i + 1 < lines.length && (lines[i + 1].startsWith(' ') || lines[i + 1].startsWith('\t'))) {
      line += lines[i + 1].slice(1);
      i++;
    }
    
    if (line.startsWith('BEGIN:VEVENT')) {
      currentEvent = {};
    } else if (line.startsWith('END:VEVENT')) {
      if (currentEvent && currentEvent.title) {
        events.push(currentEvent);
      }
      currentEvent = null;
    } else if (currentEvent) {
      const match = line.match(/^([^;:]+)(?:;[^:]*)?:(.*)$/);
      if (match) {
        const [, key, value] = match;
        
        if (key === 'SUMMARY') {
          currentEvent.title = value
            .replace(/\\,/g, ',')
            .replace(/\\;/g, ';')
            .replace(/\\n/g, '\n')
            .trim();
        } else if (key === 'DESCRIPTION') {
          currentEvent.description = value
            .replace(/\\,/g, ',')
            .replace(/\\;/g, ';')
            .replace(/\\n/g, '\n')
            .trim();
        } else if (key === 'DTSTART') {
          const dateVal = value.trim();
          if (dateVal.length >= 8) {
            const y = dateVal.slice(0, 4);
            const m = dateVal.slice(4, 6);
            const d = dateVal.slice(6, 8);
            currentEvent.start_date = `${y}-${m}-${d}`;
            
            if (dateVal.includes('T')) {
              const timePart = dateVal.split('T')[1];
              if (timePart.length >= 4) {
                currentEvent.start_time = `${timePart.slice(0, 2)}:${timePart.slice(2, 4)}`;
                currentEvent.all_day = false;
              } else {
                currentEvent.all_day = true;
              }
            } else {
              currentEvent.all_day = true;
            }
          }
        } else if (key === 'DTEND') {
          const dateVal = value.trim();
          if (dateVal.length >= 8) {
            const y = dateVal.slice(0, 4);
            const m = dateVal.slice(4, 6);
            const d = dateVal.slice(6, 8);
            
            if (dateVal.includes('T')) {
              const timePart = dateVal.split('T')[1];
              if (timePart.length >= 4) {
                currentEvent.end_time = `${timePart.slice(0, 2)}:${timePart.slice(2, 4)}`;
              }
            }
          }
        }
      }
    }
  }
  
  return events.map((evt, idx) => ({
    event_id: `imported-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 5)}`,
    title: evt.title || 'Événement importé',
    description: evt.description || '',
    start_date: evt.start_date,
    color: '#1B4D89',
    all_day: evt.all_day !== false,
    start_time: evt.start_time || null,
    end_time: evt.end_time || null,
    reminder_enabled: false,
    reminder_minutes: null,
    source: 'imported'
  })).filter(evt => !!evt.start_date);
};
