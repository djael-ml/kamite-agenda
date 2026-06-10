// Medu Neter (Hiéroglyphes) pour le calendrier Kamite
// Ces caractères utilisent le bloc Unicode Egyptian Hieroglyphs (U+13000-U+1342F)

// Hiéroglyphes des mois kamite
export const MONTH_HIEROGLYPHS = {
  0: { // Thot
    hieroglyph: "𓅝𓏏𓏭",
    transliteration: "ḏḥwty",
    meaning: "Thot, dieu de la sagesse"
  },
  1: { // Phaophi
    hieroglyph: "𓊪𓏏𓎛𓊖",
    transliteration: "pꜣ-n-jpt",
    meaning: "Celui d'Opet"
  },
  2: { // Athyr
    hieroglyph: "𓉔𓏏𓏭𓂋",
    transliteration: "ḥwt-ḥr",
    meaning: "Hathor"
  },
  3: { // Khoiak
    hieroglyph: "𓎡𓂝𓎛𓂋",
    transliteration: "kꜣ-ḥr-kꜣ",
    meaning: "Ka sur Ka"
  },
  4: { // Tybi
    hieroglyph: "𓏏𓃀𓇋𓇋",
    transliteration: "tꜣ-ꜥbt",
    meaning: "L'offrande"
  },
  5: { // Mekhir
    hieroglyph: "𓏇𓇋𓂋𓏭",
    transliteration: "mḫjr",
    meaning: "Le panier"
  },
  6: { // Phamenoth
    hieroglyph: "𓊪𓏏𓄿𓏇𓏏",
    transliteration: "pꜣ-n-jmn-ḥtp",
    meaning: "Celui d'Amenhotep"
  },
  7: { // Pharmouthi
    hieroglyph: "𓊪𓏏𓂋𓏇𓏏",
    transliteration: "pꜣ-n-rnn.t",
    meaning: "Celui de Renenutet"
  },
  8: { // Pakhons
    hieroglyph: "𓊪𓏏𓎛𓈖𓋴",
    transliteration: "pꜣ-n-ḫnsw",
    meaning: "Celui de Khonsou"
  },
  9: { // Payni
    hieroglyph: "𓊪𓏏𓇋𓏭𓈖",
    transliteration: "pꜣ-n-jnt",
    meaning: "Celui de la vallée"
  },
  10: { // Epiphi
    hieroglyph: "𓇋𓊪𓇋𓊪",
    transliteration: "jpjp",
    meaning: "Epiphi"
  },
  11: { // Mesorê
    hieroglyph: "𓏇𓋴𓂋𓏭",
    transliteration: "msw-rꜥ",
    meaning: "Naissance de Rê"
  },
  12: { // Épagomènes
    hieroglyph: "𓉔𓂋𓏭𓏏",
    transliteration: "hryw rnpt",
    meaning: "Jours au-dessus de l'année"
  }
};

// Hiéroglyphes des saisons
export const SEASON_HIEROGLYPHS = {
  Akhet: {
    hieroglyph: "𓂝𓎛𓏏",
    transliteration: "ꜣḫt",
    meaning: "Inondation",
    symbol: "🌊"
  },
  Peret: {
    hieroglyph: "𓊪𓂋𓏏",
    transliteration: "prt",
    meaning: "Émergence",
    symbol: "🌱"
  },
  Shemu: {
    hieroglyph: "𓈙𓏇𓏭",
    transliteration: "šmw",
    meaning: "Moisson",
    symbol: "🌾"
  }
};

// Hiéroglyphes des jours épagomènes (divinités)
export const EPAGOMENAL_HIEROGLYPHS = {
  Osiris: {
    hieroglyph: "𓊨𓁹",
    transliteration: "wsjr",
    meaning: "Le Puissant"
  },
  Horus: {
    hieroglyph: "𓅃𓀭",
    transliteration: "ḥrw",
    meaning: "Le Lointain"
  },
  Set: {
    hieroglyph: "𓃩𓏏",
    transliteration: "stẖ",
    meaning: "Le Désordre"
  },
  Isis: {
    hieroglyph: "𓊨𓏏𓆇",
    transliteration: "ꜣst",
    meaning: "Le Trône"
  },
  Nephthys: {
    hieroglyph: "𓉔𓃀𓏏𓆇",
    transliteration: "nbt-ḥwt",
    meaning: "Maîtresse de la Maison"
  },
  Djehuty: {
    hieroglyph: "𓅝𓏏𓏭",
    transliteration: "ḏḥwty",
    meaning: "Le Savoir (Jour Bissextile)"
  }
};

// Hiéroglyphes des chiffres (1-30)
export const NUMBER_HIEROGLYPHS = {
  1: "𓏤",
  2: "𓏥",
  3: "𓏦",
  4: "𓏧",
  5: "𓏨",
  6: "𓏩",
  7: "𓏪",
  8: "𓏫",
  9: "𓏬",
  10: "𓎆",
  20: "𓎇",
  30: "𓎈"
};

// Fonction pour obtenir le hiéroglyphe d'un nombre (1-30)
export const getNumberHieroglyph = (num) => {
  if (num <= 0 || num > 30) return "";
  
  const tens = Math.floor(num / 10);
  const ones = num % 10;
  
  let result = "";
  
  // Dizaines
  if (tens === 1) result += NUMBER_HIEROGLYPHS[10];
  if (tens === 2) result += NUMBER_HIEROGLYPHS[20];
  if (tens === 3) result += NUMBER_HIEROGLYPHS[30];
  
  // Unités
  if (ones > 0 && ones <= 9) {
    result += NUMBER_HIEROGLYPHS[ones];
  }
  
  return result;
};

// Fonction pour obtenir le hiéroglyphe d'un mois
export const getMonthHieroglyph = (monthIndex) => {
  return MONTH_HIEROGLYPHS[monthIndex] || { hieroglyph: "", transliteration: "", meaning: "" };
};

// Fonction pour obtenir le hiéroglyphe d'une saison
export const getSeasonHieroglyph = (seasonName) => {
  return SEASON_HIEROGLYPHS[seasonName] || { hieroglyph: "", transliteration: "", meaning: "" };
};

// Fonction pour obtenir le hiéroglyphe d'un jour épagomène
export const getEpagomenalHieroglyph = (deityName) => {
  return EPAGOMENAL_HIEROGLYPHS[deityName] || { hieroglyph: "", transliteration: "", meaning: "" };
};
