import jsPDF from 'jspdf';
import { 
  KAMITE_MONTHS, 
  SEASONS, 
  gregorianToKamite,
  getFrenchMonthName 
} from './kamiteConverter';
import { getMonthHieroglyph, getSeasonHieroglyph } from './hieroglyphs';

/**
 * Generate a PDF calendar for a specific month
 */
export const generateMonthPDF = async (year, month, events = [], celebrations = []) => {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });
  
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  
  // Colors
  const goldColor = [212, 175, 55];
  const darkBg = [18, 18, 18];
  const textLight = [224, 224, 224];
  const textGray = [160, 160, 160];
  
  // Background
  doc.setFillColor(...darkBg);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  
  // Get Kamite date for first day of month
  const firstDayKamite = gregorianToKamite(new Date(year, month, 1));
  const monthHieroglyph = getMonthHieroglyph(firstDayKamite.month);
  const seasonHieroglyph = getSeasonHieroglyph(firstDayKamite.season);
  
  // Header
  doc.setFontSize(24);
  doc.setTextColor(...goldColor);
  doc.text('KAMIT AGENDA', 20, 20);
  
  doc.setFontSize(12);
  doc.setTextColor(...textGray);
  doc.text('Calendrier Ancestral', 20, 28);
  
  // Month title (Gregorian)
  doc.setFontSize(18);
  doc.setTextColor(...textLight);
  doc.text(`${getFrenchMonthName(month)} ${year}`, pageWidth / 2, 20, { align: 'center' });
  
  // Month title (Kamite)
  doc.setFontSize(14);
  doc.setTextColor(...goldColor);
  doc.text(`${firstDayKamite.monthName} - An ${firstDayKamite.year}`, pageWidth / 2, 28, { align: 'center' });
  
  // Season
  if (firstDayKamite.season) {
    doc.setFontSize(10);
    doc.setTextColor(...textGray);
    doc.text(`Saison: ${firstDayKamite.season} (${firstDayKamite.seasonMeaning})`, pageWidth / 2, 35, { align: 'center' });
  }
  
  // Calendar grid
  const gridStartX = 20;
  const gridStartY = 45;
  const cellWidth = (pageWidth - 40) / 7;
  const cellHeight = 25;
  
  // Day headers
  const days = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
  doc.setFontSize(10);
  doc.setTextColor(...goldColor);
  days.forEach((day, i) => {
    doc.text(day, gridStartX + (i * cellWidth) + cellWidth / 2, gridStartY, { align: 'center' });
  });
  
  // Get days in month
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDayOfWeek = firstDay.getDay();
  const daysInMonth = lastDay.getDate();
  
  // Draw calendar cells
  let row = 0;
  let col = startDayOfWeek;
  
  for (let day = 1; day <= daysInMonth; day++) {
    const x = gridStartX + (col * cellWidth);
    const y = gridStartY + 5 + (row * cellHeight);
    
    // Cell border
    doc.setDrawColor(80, 80, 80);
    doc.rect(x, y, cellWidth, cellHeight);
    
    // Gregorian day number
    doc.setFontSize(12);
    doc.setTextColor(...textLight);
    doc.text(String(day), x + 3, y + 7);
    
    // Kamite date
    const kamiteDate = gregorianToKamite(new Date(year, month, day));
    doc.setFontSize(8);
    doc.setTextColor(...goldColor);
    doc.text(`${kamiteDate.day} ${kamiteDate.monthName.substring(0, 3)}`, x + 3, y + 14);
    
    // Check for events
    const dayEvents = events.filter(e => {
      const eventDate = new Date(e.start_date);
      return eventDate.getDate() === day && eventDate.getMonth() === month && eventDate.getFullYear() === year;
    });
    
    if (dayEvents.length > 0) {
      doc.setFillColor(192, 64, 0);
      doc.circle(x + cellWidth - 5, y + 5, 2, 'F');
    }
    
    col++;
    if (col > 6) {
      col = 0;
      row++;
    }
  }
  
  // Footer
  doc.setFontSize(8);
  doc.setTextColor(...textGray);
  doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR')} - Kamit Agenda`, pageWidth / 2, pageHeight - 10, { align: 'center' });
  
  // Save
  doc.save(`kamit-agenda-${year}-${String(month + 1).padStart(2, '0')}.pdf`);
};

/**
 * Generate a yearly calendar PDF
 */
export const generateYearPDF = async (year) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });
  
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  
  // Colors
  const goldColor = [212, 175, 55];
  const darkBg = [18, 18, 18];
  const textLight = [224, 224, 224];
  const textGray = [160, 160, 160];
  
  // Background
  doc.setFillColor(...darkBg);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  
  // Title
  doc.setFontSize(28);
  doc.setTextColor(...goldColor);
  doc.text('KAMIT AGENDA', pageWidth / 2, 25, { align: 'center' });
  
  const firstDayKamite = gregorianToKamite(new Date(year, 0, 1));
  doc.setFontSize(16);
  doc.text(`An ${firstDayKamite.year} - ${firstDayKamite.year + 1}`, pageWidth / 2, 35, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setTextColor(...textGray);
  doc.text(`Année grégorienne ${year}`, pageWidth / 2, 43, { align: 'center' });
  
  // Kamite months list
  let yPos = 60;
  
  doc.setFontSize(14);
  doc.setTextColor(...textLight);
  doc.text('Les 12 Mois Kamite', 20, yPos);
  yPos += 10;
  
  KAMITE_MONTHS.forEach((month, index) => {
    const hieroglyph = getMonthHieroglyph(index);
    const seasonColor = SEASONS[month.season]?.color || '#D4AF37';
    
    doc.setFontSize(10);
    doc.setTextColor(...goldColor);
    doc.text(`${index + 1}. ${month.name}`, 25, yPos);
    
    doc.setTextColor(...textGray);
    doc.text(`${month.period}`, 80, yPos);
    
    doc.setTextColor(parseInt(seasonColor.slice(1, 3), 16), parseInt(seasonColor.slice(3, 5), 16), parseInt(seasonColor.slice(5, 7), 16));
    doc.text(month.season, 150, yPos);
    
    yPos += 8;
  });
  
  // Seasons
  yPos += 10;
  doc.setFontSize(14);
  doc.setTextColor(...textLight);
  doc.text('Les 3 Saisons', 20, yPos);
  yPos += 10;
  
  Object.entries(SEASONS).forEach(([name, info]) => {
    const seasonHieroglyph = getSeasonHieroglyph(name);
    doc.setFontSize(10);
    doc.setTextColor(parseInt(info.color.slice(1, 3), 16), parseInt(info.color.slice(3, 5), 16), parseInt(info.color.slice(5, 7), 16));
    doc.text(`${name} - ${info.meaning}`, 25, yPos);
    yPos += 8;
  });
  
  // Footer
  doc.setFontSize(8);
  doc.setTextColor(...textGray);
  doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR')} - Kamit Agenda`, pageWidth / 2, pageHeight - 10, { align: 'center' });
  
  doc.save(`kamit-agenda-${year}.pdf`);
};
