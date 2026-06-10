// Kamite, Vodun, Orisha and African Diaspora Celebrations
// These can be toggled on/off by the user

import {
  Sun, Moon, Star, Sparkles, Heart, Eye, Flame, Leaf, BookOpen,
  Globe, Flag, Link2, Mic, User, Users, Crown, Zap, Shield, Cloud,
  Wind, TreeDeciduous, Waves, Crosshair, Mountain
} from 'lucide-react';

export const CELEBRATION_ICONS = {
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

export const CELEBRATIONS = [
  // === KAMITE / ANCIENT EGYPTIAN CELEBRATIONS ===
  {
    id: "wep-renpet",
    name: "Wep Renpet",
    subtitle: "Nouvel An Kamite",
    description: "Célébration du Nouvel An égyptien, marqué par le lever héliaque de Sirius (Sopdet). C'est le premier jour de l'année kamite.",
    category: "kamite",
    date: { month: 7, day: 19 },
    color: "#D4AF37",
    icon: "sun"
  },
  {
    id: "feast-thoth",
    name: "Fête de Thot",
    subtitle: "Dieu de la sagesse et de l'écriture",
    description: "Célébration en l'honneur de Thot (Djéhouty), dieu de la sagesse, de l'écriture et de la lune. Inventeur des hiéroglyphes.",
    category: "kamite",
    date: { month: 7, day: 19 },
    color: "#1B4D89",
    icon: "moon"
  },
  {
    id: "opet-festival",
    name: "Fête d'Opet",
    subtitle: "Renouvellement du Ka royal",
    description: "Grande fête thébaine célébrant le voyage d'Amon de Karnak à Louxor. Renouvellement de la puissance divine du pharaon.",
    category: "kamite",
    date: { month: 8, day: 15 },
    color: "#D4AF37",
    icon: "crown"
  },
  {
    id: "feast-isis",
    name: "Fête d'Aset (Isis)",
    subtitle: "Déesse mère universelle",
    description: "Célébration d'Isis (Aset), grande déesse de la magie, de la maternité et de la protection. Épouse d'Osiris et mère d'Horus.",
    category: "kamite",
    date: { month: 3, day: 5 },
    color: "#2E8B57",
    icon: "star"
  },
  {
    id: "feast-osiris",
    name: "Fête d'Osiris",
    subtitle: "Dieu de la résurrection",
    description: "Commémoration d'Osiris (Ausar), dieu de l'au-delà, de la renaissance et de la fertilité. Symbole de la vie après la mort.",
    category: "kamite",
    date: { month: 11, day: 14 },
    color: "#2E8B57",
    icon: "leaf"
  },
  {
    id: "feast-hathor",
    name: "Fête d'Hathor",
    subtitle: "Déesse de l'amour et de la joie",
    description: "Célébration d'Hathor (Het-Heru), déesse de l'amour, de la musique, de la danse et de la maternité.",
    category: "kamite",
    date: { month: 4, day: 28 },
    color: "#CC7722",
    icon: "heart"
  },
  {
    id: "feast-horus",
    name: "Fête d'Horus",
    subtitle: "Dieu faucon, protecteur des pharaons",
    description: "Célébration d'Horus (Heru), dieu du ciel et de la royauté. Fils d'Isis et d'Osiris, vainqueur de Seth.",
    category: "kamite",
    date: { month: 1, day: 5 },
    color: "#C04000",
    icon: "eye"
  },
  {
    id: "feast-sekhmet",
    name: "Fête de Sekhmet",
    subtitle: "Déesse lionne de la guerre",
    description: "Célébration de Sekhmet, puissante déesse lionne associée à la guerre, à la guérison et à la protection.",
    category: "kamite",
    date: { month: 1, day: 7 },
    color: "#C04000",
    icon: "flame"
  },
  {
    id: "wag-festival",
    name: "Fête de Wag",
    subtitle: "Festival funéraire",
    description: "Fête des morts égyptienne. Jour de commémoration des ancêtres et d'offrandes aux défunts.",
    category: "kamite",
    date: { month: 8, day: 17 },
    color: "#505050",
    icon: "candle"
  },
  {
    id: "epagomenal-days",
    name: "Jours Épagomènes",
    subtitle: "5 jours hors du temps",
    description: "Les 5 jours ajoutés à la fin de l'année, dédiés aux naissances d'Osiris, Horus l'Ancien, Seth, Isis et Nephthys.",
    category: "kamite",
    date: { month: 7, day: 14 },
    endDate: { month: 7, day: 18 },
    color: "#D4AF37",
    icon: "stars"
  },

  // === VODUN / VOODOO CELEBRATIONS ===
  {
    id: "vodun-day",
    name: "Fête du Vodun",
    subtitle: "Jour National du Vodun (Bénin)",
    description: "Fête nationale béninoise célébrant le Vodun à Ouidah. Rituels, danses des Zangbetos et Egungun, offrandes à Mami Wata. Jour férié depuis 1996.",
    category: "vodun",
    date: { month: 1, day: 10 },
    color: "#8B0000",
    icon: "flame"
  },
  {
    id: "vodun-days-festival",
    name: "Vodun Days Festival",
    subtitle: "Festival international (Ouidah)",
    description: "Festival de 3 jours à Ouidah, Bénin. Processions depuis les couvents, cérémonies à la plage près de la Porte du Non-Retour, concerts et expositions culturelles.",
    category: "vodun",
    date: { month: 1, day: 8 },
    endDate: { month: 1, day: 10 },
    color: "#8B0000",
    icon: "users"
  },
  {
    id: "mami-wata",
    name: "Fête de Mami Wata",
    subtitle: "Esprit des eaux",
    description: "Célébration de Mami Wata (Mère des Eaux), divinité vodun des océans, de la fertilité et de la richesse. Offrandes de parfums et objets brillants.",
    category: "vodun",
    date: { month: 2, day: 2 },
    color: "#1B4D89",
    icon: "waves"
  },
  {
    id: "legba-day",
    name: "Jour de Legba",
    subtitle: "Gardien des carrefours",
    description: "Célébration de Papa Legba (Elegba), lwa/vodun des carrefours, de la communication et des portes. Intermédiaire entre les humains et les esprits.",
    category: "vodun",
    date: { month: 6, day: 13 },
    color: "#C04000",
    icon: "crosshair"
  },
  {
    id: "sakpata-day",
    name: "Jour de Sakpata",
    subtitle: "Divinité de la terre et des maladies",
    description: "Célébration de Sakpata (Shapona), vodun de la terre, de la variole et de la guérison. Important dans la tradition fon du Bénin.",
    category: "vodun",
    date: { month: 4, day: 17 },
    color: "#8B4513",
    icon: "earth"
  },

  // === ORISHA / YORUBA CELEBRATIONS ===
  {
    id: "yoruba-new-year",
    name: "Nouvel An Yoruba",
    subtitle: "Odún Ifá",
    description: "Célébration du Nouvel An traditionnel Yoruba, marquant le début de l'année 10068 du calendrier Yoruba. Consultations d'Ifá et cérémonies à Ile-Ife.",
    category: "orisha",
    date: { month: 6, day: 3 },
    color: "#D4AF37",
    icon: "sun"
  },
  {
    id: "yemanja-day",
    name: "Fête de Yemanjá",
    subtitle: "Mère des eaux et de la mer",
    description: "Célébration de Yemanjá (Yemoja), orisha de la mer, de la maternité et de la fertilité. Processions vers la mer, offrandes de fleurs blanches et parfums.",
    category: "orisha",
    date: { month: 2, day: 2 },
    color: "#1B4D89",
    icon: "waves"
  },
  {
    id: "oshun-day",
    name: "Fête d'Oshun",
    subtitle: "Déesse de l'amour et des eaux douces",
    description: "Célébration d'Oshun (Oxum), orisha de l'amour, de la beauté, de la fertilité et des rivières. Festival d'Osun-Osogbo au Nigeria classé UNESCO.",
    category: "orisha",
    date: { month: 9, day: 8 },
    color: "#D4AF37",
    icon: "heart"
  },
  {
    id: "shango-day",
    name: "Fête de Shangó",
    subtitle: "Dieu du tonnerre et de la justice",
    description: "Célébration de Shangó (Xangô), orisha du tonnerre, de la foudre, du feu et de la justice. Ancien roi d'Oyo divinisé.",
    category: "orisha",
    date: { month: 12, day: 4 },
    color: "#C04000",
    icon: "zap"
  },
  {
    id: "ogun-day",
    name: "Fête d'Ogun",
    subtitle: "Dieu du fer et de la guerre",
    description: "Célébration d'Ogun (Ogum), orisha du fer, de la métallurgie, de la guerre et du travail. Protecteur des forgerons et guerriers.",
    category: "orisha",
    date: { month: 8, day: 16 },
    color: "#228B22",
    icon: "shield"
  },
  {
    id: "obatala-day",
    name: "Fête d'Obatalá",
    subtitle: "Père de tous les Orishas",
    description: "Célébration d'Obatalá (Oxalá), orisha de la création, de la pureté et de la sagesse. Créateur de l'humanité selon la tradition Yoruba.",
    category: "orisha",
    date: { month: 9, day: 24 },
    color: "#FFFFFF",
    icon: "cloud"
  },
  {
    id: "esu-day",
    name: "Jour d'Eshu",
    subtitle: "Messager divin",
    description: "Célébration d'Eshu (Exu), orisha des carrefours, de la communication et du destin. Messager entre les humains et les orishas.",
    category: "orisha",
    date: { month: 6, day: 13 },
    color: "#C04000",
    icon: "crosshair"
  },
  {
    id: "oya-day",
    name: "Fête d'Oya",
    subtitle: "Déesse des tempêtes et du changement",
    description: "Célébration d'Oya (Iansã), orisha des vents, des tempêtes, de la transformation et gardienne des cimetières. Épouse de Shangó.",
    category: "orisha",
    date: { month: 12, day: 4 },
    color: "#800080",
    icon: "wind"
  },
  {
    id: "osogbo-festival",
    name: "Festival Osun-Osogbo",
    subtitle: "Patrimoine mondial UNESCO",
    description: "Grand festival annuel au Bosquet sacré d'Osun à Osogbo, Nigeria. Pèlerinage, rituels et cérémonies en l'honneur d'Oshun. Classé UNESCO depuis 2005.",
    category: "orisha",
    date: { month: 8, day: 22 },
    color: "#D4AF37",
    icon: "tree"
  },

  // === AFRICAN DIASPORA CELEBRATIONS ===
  {
    id: "kwanzaa",
    name: "Kwanzaa",
    subtitle: "Fête des premières récoltes",
    description: "Célébration de 7 jours honorant l'héritage africain. Basée sur les 7 principes (Nguzo Saba): Umoja, Kujichagulia, Ujima, Ujamaa, Nia, Kuumba, Imani.",
    category: "diaspora",
    date: { month: 12, day: 26 },
    endDate: { month: 1, day: 1 },
    color: "#C04000",
    icon: "candle"
  },
  {
    id: "africa-day",
    name: "Journée de l'Afrique",
    subtitle: "Unité panafricaine",
    description: "Commémoration de la fondation de l'OUA en 1963. Célèbre l'unité et la solidarité africaines à travers le continent et la diaspora.",
    category: "diaspora",
    date: { month: 5, day: 25 },
    color: "#2E8B57",
    icon: "globe"
  },
  {
    id: "black-history-month-us",
    name: "Mois de l'Histoire des Noirs",
    subtitle: "Février (USA/Canada)",
    description: "Mois dédié à la célébration des contributions des personnes d'ascendance africaine. Carter G. Woodson l'a initié en 1926.",
    category: "diaspora",
    date: { month: 2, day: 1 },
    endDate: { month: 2, day: 28 },
    color: "#1B4D89",
    icon: "book"
  },
  {
    id: "black-history-month-uk",
    name: "Black History Month UK",
    subtitle: "Octobre (Royaume-Uni)",
    description: "Mois de l'histoire des Noirs célébré au Royaume-Uni et dans d'autres pays européens en octobre.",
    category: "diaspora",
    date: { month: 10, day: 1 },
    endDate: { month: 10, day: 31 },
    color: "#1B4D89",
    icon: "book"
  },
  {
    id: "emancipation-day",
    name: "Jour de l'Émancipation",
    subtitle: "Abolition de l'esclavage",
    description: "Commémoration de l'abolition de l'esclavage (1er août pour les Caraïbes britanniques, dates variables selon les pays).",
    category: "diaspora",
    date: { month: 8, day: 1 },
    color: "#D4AF37",
    icon: "link"
  },
  {
    id: "juneteenth",
    name: "Juneteenth",
    subtitle: "Jour de la liberté (USA)",
    description: "Célébration de la fin de l'esclavage aux États-Unis (19 juin 1865). Jour férié fédéral américain depuis 2021.",
    category: "diaspora",
    date: { month: 6, day: 19 },
    color: "#C04000",
    icon: "flag"
  },
  {
    id: "haitian-independence",
    name: "Indépendance d'Haïti",
    subtitle: "Première république noire libre",
    description: "Célébration de l'indépendance d'Haïti (1er janvier 1804). Première nation noire à se libérer de l'esclavage par la révolution.",
    category: "diaspora",
    date: { month: 1, day: 1 },
    color: "#C04000",
    icon: "flag"
  },
  {
    id: "marcus-garvey-day",
    name: "Jour de Marcus Garvey",
    subtitle: "Père du panafricanisme moderne",
    description: "Anniversaire de Marcus Garvey (17 août 1887), fondateur de l'UNIA et figure majeure du mouvement panafricain.",
    category: "diaspora",
    date: { month: 8, day: 17 },
    color: "#C04000",
    icon: "user"
  },
  {
    id: "malcolm-x-day",
    name: "Jour de Malcolm X",
    subtitle: "Icône des droits civiques",
    description: "Commémoration de Malcolm X (19 mai 1925), leader influent du mouvement des droits civiques et de la fierté noire.",
    category: "diaspora",
    date: { month: 5, day: 19 },
    color: "#1B4D89",
    icon: "mic"
  },
  {
    id: "mlk-day",
    name: "Martin Luther King Jr. Day",
    subtitle: "I Have a Dream",
    description: "Hommage au Dr. Martin Luther King Jr., leader du mouvement des droits civiques et prix Nobel de la paix 1964.",
    category: "diaspora",
    date: { month: 1, day: 20 },
    color: "#2E8B57",
    icon: "peace"
  },
  {
    id: "abolition-france",
    name: "Abolition de l'esclavage (France)",
    subtitle: "10 mai - Journée nationale",
    description: "Journée nationale de commémoration de l'abolition de l'esclavage en France, instituée en 2006. Rappel du décret du 27 avril 1848.",
    category: "diaspora",
    date: { month: 5, day: 10 },
    color: "#1B4D89",
    icon: "link"
  },
  {
    id: "abolition-martinique",
    name: "Abolition (Martinique)",
    subtitle: "22 mai",
    description: "Commémoration de l'abolition de l'esclavage en Martinique (22 mai 1848), jour férié local.",
    category: "diaspora",
    date: { month: 5, day: 22 },
    color: "#2E8B57",
    icon: "link"
  },
  {
    id: "abolition-guadeloupe",
    name: "Abolition (Guadeloupe)",
    subtitle: "27 mai",
    description: "Commémoration de l'abolition de l'esclavage en Guadeloupe (27 mai 1848), jour férié local.",
    category: "diaspora",
    date: { month: 5, day: 27 },
    color: "#2E8B57",
    icon: "link"
  },
  {
    id: "slavery-remembrance",
    name: "Journée du Souvenir",
    subtitle: "Traite transatlantique (UNESCO)",
    description: "Journée internationale du souvenir de la traite négrière et de son abolition, instituée par l'UNESCO (23 août).",
    category: "diaspora",
    date: { month: 8, day: 23 },
    color: "#505050",
    icon: "candle"
  }
];

// Categories for filtering
export const CELEBRATION_CATEGORIES = {
  kamite: {
    name: "Fêtes Kamite",
    description: "Célébrations de l'Égypte antique",
    color: "#D4AF37",
    icon: "pyramid"
  },
  vodun: {
    name: "Fêtes Vodun",
    description: "Traditions spirituelles du Bénin et d'Afrique de l'Ouest",
    color: "#8B0000",
    icon: "flame"
  },
  orisha: {
    name: "Fêtes des Orishas",
    description: "Traditions Yoruba, Santería et Candomblé",
    color: "#D4AF37",
    icon: "sparkles"
  },
  diaspora: {
    name: "Diaspora Africaine",
    description: "Célébrations afro-descendantes mondiales",
    color: "#2E8B57",
    icon: "globe"
  }
};

// Get celebrations for a specific date
export const getCelebrationsForDate = (date, enabledCelebrations = []) => {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  return CELEBRATIONS.filter(celebration => {
    if (!enabledCelebrations.includes(celebration.id)) return false;
    
    if (celebration.date.month === month && celebration.date.day === day) {
      return true;
    }
    
    if (celebration.endDate) {
      const year = date.getFullYear();
      const startDate = new Date(year, celebration.date.month - 1, celebration.date.day);
      let endYear = year;
      if (celebration.endDate.month < celebration.date.month) {
        endYear = year + 1;
      }
      const endDate = new Date(endYear, celebration.endDate.month - 1, celebration.endDate.day);
      
      const checkDate = new Date(year, month - 1, day);
      
      if (celebration.date.month > celebration.endDate.month) {
        const prevYearStart = new Date(year - 1, celebration.date.month - 1, celebration.date.day);
        const thisYearEnd = new Date(year, celebration.endDate.month - 1, celebration.endDate.day);
        if (checkDate >= prevYearStart || checkDate <= thisYearEnd) {
          return true;
        }
      }
      
      return checkDate >= startDate && checkDate <= endDate;
    }
    
    return false;
  });
};

// Get all celebrations for a month
export const getCelebrationsForMonth = (year, month, enabledCelebrations = []) => {
  const celebrations = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayCelebrations = getCelebrationsForDate(date, enabledCelebrations);
    if (dayCelebrations.length > 0) {
      celebrations.push({ day, celebrations: dayCelebrations });
    }
  }
  
  return celebrations;
};
