/**
 * ============================================================================
 * WEDDING CONFIGURATION (Sourced strictly from detail.txt — zero placeholders)
 * ============================================================================
 */
export interface WeddingEvent {
  id: string;
  name: string;
  dayBadge: string;
  monthBadge: string;
  weekday: string;
  date: string;
  time: string;
  venue?: string;
  accentColor: string;
  illustration: string;
  mapUrl: string;
  icsStart: string;
  icsEnd: string;
}

export const WEDDING_CONFIG = {
  audioPath: "/assets/bollywood.mp3",
  audioVolume: 0.45,
  couple: {
    groomShort: "Parth",
    brideShort: "Muskan",
    groomFull: "Kumar Parth Singh",
    brideFull: "Ayushmati Muskan Singh",
    groomGrandparents: "Mrs. Sharda Singh & Shri Nand Kishore Singh",
    groomParents: "Mrs. Sushma Singh & Shri Jai Prakash Singh",
    groomAddress: "Village & Post: Kohansi, District Varanasi – 221101",
    brideGrandparents: "Late Smt. Phool Kumari Devi & Late Shri Bhola Singh",
    brideParents: "Mrs. Suman Singh & Shri Ajay Singh",
    brideAddress: "Village: Chandapur, Post: Lohata, District Varanasi",
  },

  weddingDateDisplay: "Friday, 11 December 2026",
  weddingCity: "Varanasi, Uttar Pradesh",
  countdownTargetISO: "2026-12-11T00:00:00",

  blessings: {
    ganeshaMantra: "|| Salutations to Lord Ganesha ||",
    shlokaLine1: "May Lord Ganesha, the great and benevolent one, remove all obstacles.",
    shlokaLine2: "May the blessings of Lord Vishwanath and Maa Annapurna always remain upon us.",
    childrenInvite: "\"Come to Mama's wedding with lots and lots of excitement – Balu!\"",
    vishnuBlessing:
      "May Lord Vishnu bring auspiciousness and blessings. May all obstacles be removed and all work be completed successfully.",
  },

  events: [
    {
      id: "tilak",
      name: "Tilak Ceremony & Feast",
      dayBadge: "06",
      monthBadge: "DEC",
      weekday: "Sunday",
      date: "Sunday, 6 December 2026",
      time: "From 4:00 PM until the arrival of the guests",
      venue: "Village and Post: Kohansi, District Varanasi – 221101",
      accentColor: "#B87D28",
      illustration: "/assets/events/tilak.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Kohansi+Varanasi+221101",
      icsStart: "20261206T160000",
      icsEnd: "20261206T210000",
    },
    {
      id: "haldi",
      name: "Haldi Ceremony",
      dayBadge: "09",
      monthBadge: "DEC",
      weekday: "Wednesday",
      date: "Wednesday, 9 December 2026",
      time: "According to the auspicious wedding time (night)",
      accentColor: "#C8961E",
      illustration: "/assets/events/haldi.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Varanasi+Uttar+Pradesh",
      icsStart: "20261209T190000",
      icsEnd: "20261209T220000",
    },
    {
      id: "sangeet",
      name: "Sangeet Ceremony",
      dayBadge: "10",
      monthBadge: "DEC",
      weekday: "Thursday",
      date: "Thursday, 10 December 2026",
      time: "According to the auspicious wedding time (night)",
      accentColor: "#8E283B",
      illustration: "/assets/events/sangeet.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Varanasi+Uttar+Pradesh",
      icsStart: "20261210T190000",
      icsEnd: "20261210T230000",
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      dayBadge: "11",
      monthBadge: "DEC",
      weekday: "Friday",
      date: "Friday, 11 December 2026",
      time: "According to the auspicious wedding time (night)",
      accentColor: "#7A2332",
      illustration: "/assets/events/wedding.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Varanasi+Uttar+Pradesh",
      icsStart: "20261211T190000",
      icsEnd: "20261211T235900",
    },
    {
      id: "vidai",
      name: "Farewell Ceremony (Vidai)",
      dayBadge: "12",
      monthBadge: "DEC",
      weekday: "Saturday",
      date: "Saturday, 12 December 2026",
      time: "Morning",
      accentColor: "#8A6B4E",
      illustration: "/assets/events/vidai.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Varanasi+Uttar+Pradesh",
      icsStart: "20261212T070000",
      icsEnd: "20261212T100000",
    },
  ] satisfies WeddingEvent[],

  mainVenue: {
    name: "Village and Post: Kohansi",
    address: "District Varanasi – 221101, Uttar Pradesh",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=25.444762290544148,82.98909017815429",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1071.1205109576074!2d82.98909017815429!3d25.444762290544148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1795850615116!5m2!1sen!2sin",
  },

  families: [
    {
      heading: "Cordially Invited By",
      names: ["Akshit Singh", "And the entire Singh family"],
    },
    {
      heading: "Hosts",
      names: ["Jai Prakash Singh", "Satya Prakash Singh", "Vidya Prakash Singh"],
    },
    {
      heading: "Humbly Invited By",
      names: ["Nand Kishore Singh"],
    },
  ],
};
