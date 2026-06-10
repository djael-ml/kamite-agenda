// Kamite Calendar Conversion Utilities

export const KAMITE_MONTHS = [
  { name: "Thot", abbr: "Tho", season: "Akhet", index: 0, period: "19 juil - 17 août" },
  { name: "Phaophi", abbr: "Pha", season: "Akhet", index: 1, period: "18 août - 16 sept" },
  { name: "Athyr", abbr: "Ath", season: "Akhet", index: 2, period: "17 sept - 16 oct" },
  { name: "Khoiak", abbr: "Kho", season: "Akhet", index: 3, period: "17 oct - 15 nov" },
  { name: "Tybi", abbr: "Tyb", season: "Peret", index: 4, period: "16 nov - 15 déc" },
  { name: "Mekhir", abbr: "Mek", season: "Peret", index: 5, period: "16 déc - 14 jan" },
  { name: "Phamenoth", abbr: "Phm", season: "Peret", index: 6, period: "15 jan - 13 fév" },
  { name: "Pharmouthi", abbr: "Phr", season: "Peret", index: 7, period: "14 fév - 15 mar" },
  { name: "Pakhons", abbr: "Pak", season: "Shemu", index: 8, period: "16 mar - 14 avr" },
  { name: "Payni", abbr: "Pay", season: "Shemu", index: 9, period: "15 avr - 14 mai" },
  { name: "Epiphi", abbr: "Epi", season: "Shemu", index: 10, period: "15 mai - 13 juin" },
  { name: "Mesorê", abbr: "Mes", season: "Shemu", index: 11, period: "14 juin - 13 juil" },
];

// Get month abbreviation (3 letters)
export const getMonthAbbr = (monthIndex) => {
  if (monthIndex === 12) return "Épa"; // Épagomènes
  if (monthIndex >= 0 && monthIndex < 12) {
    return KAMITE_MONTHS[monthIndex].abbr;
  }
  return "";
};

export const EPAGOMENAL_DAYS = ["Osiris", "Horus", "Set", "Isis", "Nephthys", "Djehuty"];

export const SEASONS = {
  Akhet: { meaning: "Inondation", color: "#1B4D89", description: "La crue du Nil" },
  Peret: { meaning: "Émergence", color: "#2E8B57", description: "Les germinations" },
  Shemu: { meaning: "Moisson", color: "#C04000", description: "Les récoltes" },
};

// Kamite New Year: July 19 (heliacal rising of Sirius)
export const KAMITE_NEW_YEAR_MONTH = 6; // July (0-indexed)
export const KAMITE_NEW_YEAR_DAY = 19;
export const KAMITE_YEAR_OFFSET = 4237; // 2025 + 4237 = 6262

/**
 * Get the Kamite new year date for a given Gregorian year
 */
export const getKamiteNewYear = (gregorianYear) => {
  return new Date(gregorianYear, KAMITE_NEW_YEAR_MONTH, KAMITE_NEW_YEAR_DAY);
};

/**
 * Convert a JavaScript Date to Kamite date
 */
export const gregorianToKamite = (date) => {
  const gregDate = new Date(date);
  gregDate.setHours(0, 0, 0, 0);
  
  const kamiteNewYear = getKamiteNewYear(gregDate.getFullYear());
  kamiteNewYear.setHours(0, 0, 0, 0);
  
  let kamiteYear;
  let daysSinceNewYear;
  
  if (gregDate >= kamiteNewYear) {
    kamiteYear = gregDate.getFullYear() + KAMITE_YEAR_OFFSET;
    daysSinceNewYear = Math.floor((gregDate - kamiteNewYear) / (1000 * 60 * 60 * 24));
  } else {
    kamiteYear = gregDate.getFullYear() + KAMITE_YEAR_OFFSET - 1;
    const prevNewYear = getKamiteNewYear(gregDate.getFullYear() - 1);
    prevNewYear.setHours(0, 0, 0, 0);
    daysSinceNewYear = Math.floor((gregDate - prevNewYear) / (1000 * 60 * 60 * 24));
  }
  
  // Calculate month and day
  if (daysSinceNewYear >= 360) {
    // Epagomenal days (days 361-366)
    const epagDay = daysSinceNewYear - 360; // 0 to 5
    return {
      year: kamiteYear,
      month: 12,
      day: epagDay + 1,
      monthName: "Épagomènes",
      season: "",
      seasonMeaning: "Jours hors du temps",
      isEpagomenal: true,
      epagomenalName: EPAGOMENAL_DAYS[epagDay] || "Djehuty",
    };
  } else {
    const monthIndex = Math.floor(daysSinceNewYear / 30);
    const day = (daysSinceNewYear % 30) + 1;
    
    const safeMonthIndex = Math.min(monthIndex, 11);
    const monthInfo = KAMITE_MONTHS[safeMonthIndex];
    const seasonInfo = SEASONS[monthInfo.season];
    
    return {
      year: kamiteYear,
      month: safeMonthIndex,
      day: Math.min(day, 30),
      monthName: monthInfo.name,
      season: monthInfo.season,
      seasonMeaning: seasonInfo.meaning,
      seasonColor: seasonInfo.color,
      isEpagomenal: false,
    };
  }
};

/**
 * Convert a Kamite date to JavaScript Date
 */
export const kamiteToGregorian = (kamiteDate) => {
  const gregorianYear = kamiteDate.year - KAMITE_YEAR_OFFSET;
  const kamiteNewYear = getKamiteNewYear(gregorianYear);
  
  let daysToAdd;
  if (kamiteDate.isEpagomenal || kamiteDate.month === 12) {
    daysToAdd = 360 + kamiteDate.day - 1;
  } else {
    daysToAdd = (kamiteDate.month * 30) + kamiteDate.day - 1;
  }
  
  const result = new Date(kamiteNewYear);
  result.setDate(result.getDate() + daysToAdd);
  return result;
};

/**
 * Get the current Kamite year
 */
export const getCurrentKamiteYear = () => {
  return gregorianToKamite(new Date()).year;
};

/**
 * Format a Kamite date as a string
 */
export const formatKamiteDate = (kamiteDate) => {
  if (kamiteDate.isEpagomenal) {
    return `${kamiteDate.day} ${kamiteDate.epagomenalName}, An ${kamiteDate.year}`;
  }
  return `${kamiteDate.day} ${kamiteDate.monthName}, An ${kamiteDate.year}`;
};

/**
 * Get all days in a Kamite month with their Gregorian equivalents
 */
export const getKamiteMonthDays = (kamiteYear, monthIndex) => {
  const days = [];
  
  if (monthIndex === 12) {
    // Epagomenal days
    const thisNY = getKamiteNewYear(kamiteYear - KAMITE_YEAR_OFFSET);
    const nextNY = getKamiteNewYear(kamiteYear - KAMITE_YEAR_OFFSET + 1);
    const yearLength = Math.round((nextNY - thisNY) / (1000 * 60 * 60 * 24));
    const epagCount = yearLength - 360; // 5 or 6

    for (let day = 1; day <= epagCount; day++) {
      const kamiteDate = {
        year: kamiteYear,
        month: 12,
        day,
        monthName: "Épagomènes",
        season: "",
        seasonMeaning: "Jours hors du temps",
        isEpagomenal: true,
        epagomenalName: EPAGOMENAL_DAYS[day - 1] || "Djehuty",
      };
      const gregDate = kamiteToGregorian(kamiteDate);
      days.push({ kamite: kamiteDate, gregorian: gregDate });
    }
  } else {
    // Regular month
    const monthInfo = KAMITE_MONTHS[monthIndex];
    const seasonInfo = SEASONS[monthInfo.season];
    
    for (let day = 1; day <= 30; day++) {
      const kamiteDate = {
        year: kamiteYear,
        month: monthIndex,
        day,
        monthName: monthInfo.name,
        season: monthInfo.season,
        seasonMeaning: seasonInfo.meaning,
        seasonColor: seasonInfo.color,
        isEpagomenal: false,
      };
      const gregDate = kamiteToGregorian(kamiteDate);
      days.push({ kamite: kamiteDate, gregorian: gregDate });
    }
  }
  
  return days;
};

/**
 * Get Gregorian month calendar with Kamite equivalents
 */
export const getGregorianMonthWithKamite = (year, month) => {
  const days = [];
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  
  // Get starting day of week (0 = Sunday, 1 = Monday, etc.)
  const startDayOfWeek = firstDay.getDay();
  
  // Add empty cells for days before the 1st
  for (let i = 0; i < startDayOfWeek; i++) {
    days.push(null);
  }
  
  // Add all days of the month
  for (let day = 1; day <= lastDay.getDate(); day++) {
    const gregDate = new Date(year, month, day);
    const kamiteDate = gregorianToKamite(gregDate);
    days.push({
      gregorian: gregDate,
      kamite: kamiteDate,
      day,
    });
  }
  
  return days;
};

/**
 * Get French month name
 */
export const getFrenchMonthName = (monthIndex) => {
  const months = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];
  return months[monthIndex];
};

/**
 * Get French day name
 */
export const getFrenchDayName = (dayIndex, short = false) => {
  const days = short 
    ? ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"]
    : ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  return days[dayIndex];
};
