// ─────────────────────────────────────────────────────────────────────────────
// SNHS Club Information
// Edit this file to update members, leaders, events, stats, and more.
// Changes here flow automatically to every page that imports from this file.
// ─────────────────────────────────────────────────────────────────────────────


// ── TYPES ────────────────────────────────────────────────────────────────

import { eventGalleries } from "./event-galleries";

export interface EventGalleryItem {
  image: string;
  label: string;
  aspect: string;
  sublabel: string;
}

export interface Event {
  //name of event used to search up, ex. elemtary-lab-night
  id: string;
  //number, ex. 8
  day: string;
  //Abreviation, ex. MAR
  month: string;
  //int, ex. 2025
  year: number;
  //Name of event that appears on page, ex. Elemtary Lab Night
  name: string;
  //Type of event, ex. community, outreach, internal
  type: "Outreach" | "Internal" | "Community" | "Fundraiser";
  //general what we are doing
  description: string;
  //Why we are doing
  purpose?: string;
  //Specific what we are doing
  details?: string;
  //Location name, ex. Center Grove HS Gymnasium
  location: string;
  //Address, ex. 2717 S Morgantown Rd, Greenwood, IN 46143
  address: string;
  //Time, ex. 1pm-3pm
  time: string;
  //Link to page, ex. /events/spring-stem-fair
    href: string;
    //Main Hero Image, ex. public\\photos\\events\\Earth_Day_Planting\\main.jpg
    image: string;
    //Featured event or not (Elementary Lab Night type stuff), ex. false for no and true for yes
    featured: boolean;
    //Gallery of images
        gallery?: EventGalleryItem[];

      // Optional rich content fields for detailed event pages
        activities?: EventActivity[];
        goals?: EventGoal[];
        impact?: EventImpact[];
        timeline?: EventTimelineItem[];
        statusBadge?: {
          label: string;
          color: string; // e.g., "bg-gold/20 border-gold/30 text-gold"
          dotColor: string; // e.g., "bg-gold"
        };
        //Next event?
        isNext?: boolean;
    }

export interface EventActivity {
  icon: string; // lucide-react icon name as string
  name: string;
  concept: string;
  grades: string;
  description: string;
  color: string;
  lightColor: string;
  textColor: string;
}

export interface EventGoal {
  icon: string;
  title: string;
  desc: string;
}

export interface EventImpact {
  value: string;
  label: string;
  sub: string;
}

export interface EventTimelineItem {
  time: string;
  label: string;
}

// ── BASIC INFO ────────────────────────────────────────────────────────────────

export const clubInfo = {
  name: "Science National Honor Society",
  shortName: "SNHS",
  chapter: "#1042",
  founded: "2024",
  school: "Center Grove High School",
  city: "Greenwood, Indiana",
  meetingDay: "Wednesdays",
  meetingTime: "7:30 AM",
  room: "Media Center, 552, Ms. Milligan's Room",
  sponsor: "Ms. Alisha Milligan",
  nationalBody: "SNHS National",
  email: "amilligan@centergrove.k12.in.us",
  instagram: "", // e.g. @cghs_snhs
  logoPath: "/trojan-logo.png",
  contact: {
    sponsorName: "Ms. Alisha Milligan",
    sponsorEmail: "amilligan@centergrove.k12.in.us",
    sponsorLocation: "Room 131",
  },
  navigation: [
    { href: "/", label: "Home" },
    { href: "/events", label: "Events" },
    { href: "/about", label: "About" },
    { href: "/donate", label: "Support SNHS" },
  ],
  leadershipYear: "2026–27",
  copyrightYear: "2026–27",
  eventColors: {
    Outreach:   { bg: "#fdf5f5", text: "#c8102e" },
    Internal:   { bg: "#f9f9f9", text: "#555555" },
    Community:  { bg: "#f0f4ff", text: "#3b5bdb" },
    Fundraiser: { bg: "oklch(0.95 0.06 82)", text: "oklch(0.45 0.12 82)" },
  },
};

// ── FUNDRAISING ───────────────────────────────────────────────────────────────

export const fundraising = {
  goal: 2000,    // dollars
  raised: 850,   // dollars — update as donations come in
  note: "3 months remaining",
  currency: "USD",
};

// ── STATS (shown on hero and stats strip) ────────────────────────────────────

export const stats = [
  { value: "130", label: "Active Members" },
  { value: "9",  label: "Events Hosted" },
  { value: "500", label: "Students Reached" },
  { value: "320", label: "Volunteer Hours" },
];

// ── OFFICERS / LEADERSHIP ─────────────────────────────────────────────────────
// grade is optional — leave as "" if not applicable

export const leadership = [
  { role: "President",                  name: "Katie Nyguen",   grade: "12", image: "/photos/officers/treasurer/64419163277__7A6D191C-8FD3-4EDF-99FA-ADC6DCF44B5D.png" },
  { role: "Vice President",             name: "Marlow Brink",   grade: "11", image: "/photos/officers/treasurer/64419163277__7A6D191C-8FD3-4EDF-99FA-ADC6DCF44B5D.png" },
  { role: "President Elect",            name: "Brodie Webb",    grade: "11", image: "/photos/officers/treasurer/64419163277__7A6D191C-8FD3-4EDF-99FA-ADC6DCF44B5D.png" },
  { role: "Secretary",                  name: "Preet Panchal",  grade: "12", image: "/photos/officers/treasurer/64419163277__7A6D191C-8FD3-4EDF-99FA-ADC6DCF44B5D.png" },
  { role: "Treasurer",                  name: "Kanish Munjaal", grade: "12", image: "/photos/officers/treasurer/64419163277__7A6D191C-8FD3-4EDF-99FA-ADC6DCF44B5D.png" },
  { role: "Community Outreach Officer", name: "Alaina Tedrow",  grade: "12", image: "/photos/officers/treasurer/64419163277__7A6D191C-8FD3-4EDF-99FA-ADC6DCF44B5D.png" },
];

// ── UPCOMING EVENTS ──────────────────────────────────────────────────────────
// Add events in chronological order. isNext is computed automatically.

export const rawEvents: Event[] = [
  {
    id: "elementary-science-lab-night-24-25",
    day: "14",
    month: "FEB",
    year: 2025,
    name: "Elementary Science Lab Night",
    type: "Outreach",
    description: "SNHS members transform the elementary school gymnasium into a working science lab — hosting 150+ elementary students through hands-on experiments in polymer science, chemical reactions, density, and engineering.",
    purpose: "To foster a love for science in younger students and bridge the gap between elementary curiosity and high school rigor through engaging, hands-on experiences.",
    details: "SNHS members will manage various interactive stations, including polymer slime making, chemical reaction demonstrations, and density tower experiments. We will guide students through the scientific method, encouraging them to make observations and draw conclusions in a safe, supervised environment.",
    location: "CG Elementary Gymnasium",
    address: "5355 S Morgantown Rd, Greenwood, IN 46143",
    time: "5:00 – 8:00 PM",
    href: "/events/elementary-science-lab-night-24-25",
    image: "/photos/events/Elementary_Night-24-25/main.jpg",
    featured: true,
    gallery: eventGalleries["Elementary_Night-24-25"],
  },
  {
    id: "elementary-science-lab-night-25-26",
    day: "14",
    month: "FEB",
    year: 2026,
    name: "Elementary Science Lab Night",
    type: "Outreach",
    description: "SNHS members transform the elementary school gymnasium into a working science lab — hosting 150+ elementary students through hands-on experiments in polymer science, chemical reactions, density, and engineering.",
    purpose: "To foster a love for science in younger students and bridge the gap between elementary curiosity and high school rigor through engaging, hands-on experiences.",
    details: "SNHS members will manage various interactive stations, including polymer slime making, chemical reaction demonstrations, and density tower experiments. We will guide students through the scientific method, encouraging them to make observations and draw conclusions in a safe, supervised environment.",
    location: "CG Elementary Gymnasium",
    address: "5355 S Morgantown Rd, Greenwood, IN 46143",
    time: "5:00 – 8:00 PM",
    href: "/events/elementary-science-lab-night-25-26",
    image: "/photos/events/Elementary_Night-25-26/main.jpg",
    featured: true,
    gallery: eventGalleries["Elementary_Night-25-26"],
  },
  {
    id: "earth-day-cleaning-25-26",
    day: "",
    month: "",
    year: 0,
    name: "",
    type: "Community",
    description: "",
    purpose: "",
    details: "",
    location: "",
    address: "",
    time: "",
    href: "/events/earth-day-cleaning-25-26",
    image: "/photos/events/Earth_Day_Cleaning-25-26/main.jpg",
    featured: false,
    gallery: eventGalleries["Earth_Day_Cleaning-25-26"],
  },
  {
    id: "earth-day-planting-24-25",
    day: "",
    month: "",
    year: 0,
    name: "",
    type: "Community",
    description: "",
    purpose: "",
    details: "",
    location: "",
    address: "",
    time: "",
    href: "/events/earth-day-planting-24-25",
    image: "/photos/events/Earth_Day_Planting-24-25/main.jpg",
    featured: false,
    gallery: eventGalleries["Earth_Day_Planting-24-25"],
  },
  {
    id: "egg_drop-24-25",
    day: "25",
    month: "Sep",
    year: 2024,
    name: "Science NHS Egg Drop",
    type: "Community",
    description: "Challenge students to apply engineering and physics concepts in a fun, hands-on competition. With limited materials and time, teams had to think critically, test ideas, and work together to solve a real-world design problem.",
    purpose: "Teams were given a small set of materials and a limited amount of time to design a device that would protect an egg during a three-level tower drop. Success required planning, creativity, problem-solving, and an understanding of forces, impact, and structural design.",
    details: "Each team tested its design by dropping it from the tower, with higher levels increasing the challenge. The team whose egg survived the highest drop without breaking took home the winning prize.",
    location: "Room 131 + Band Tower",
    address: "2717 S Morgantown Road",
    time: "3:00pm",
    href: "/events/egg_drop-24-25",
    image: "/photos/events/Egg_Drop-24-25/main.jpg",
    featured: false,
    gallery: eventGalleries["Egg_Drop-24-25"],
  },
    {
    id: "egg_drop-25-26",
    day: "25",
    month: "Sep",
    year: 2025,
    name: "Science NHS Egg Drop",
    type: "Community",
    description: "Challenge students to apply engineering and physics concepts in a fun, hands-on competition. With limited materials and time, teams had to think critically, test ideas, and work together to solve a real-world design problem.",
    purpose: "Teams were given a small set of materials and a limited amount of time to design a device that would protect an egg during a three-level tower drop. Success required planning, creativity, problem-solving, and an understanding of forces, impact, and structural design.",
    details: "Each team tested its design by dropping it from the tower, with higher levels increasing the challenge. The team whose egg survived the highest drop without breaking took home the winning prize.",
    location: "Room 131 + Band Tower",
    address: "2717 S Morgantown Road",
    time: "3:00pm",
    href: "/events/egg_drop-25-26",
    image: "/photos/events/Egg_Drop-25-26/main.jpg",
    featured: false,
    gallery: eventGalleries["Egg_Drop-25-26"],
  },
  {
    id: "speaker-panel-24-25",
    day: "",
    month: "",
    year: 0,
    name: "",
    type: "Community",
    description: "",
    purpose: "",
    details: "",
    location: "",
    address: "",
    time: "",  
    href: "/events/speaker-panel-24-25",
    image: "/photos/events/Speaker_Panel-24-25/main.jpg",
    featured: false,
    gallery: eventGalleries["Speaker_Panel-24-25"],
  },
  {
    id: "fall-fest-table-25-26",
    day: "",
    month: "",
    year: 0,
    name: "",
    type: "Community",
    description: "",
    purpose: "",
    details: "",
    location: "",
    address: "",
    time: "",
    href: "/events/fall-fest-table",
    image: "/photos/events/Fall_Fest_Table-25-26/main.jpg",
    featured: false,
    gallery: eventGalleries["Fall_Fest_Table-25-26"],
  },
  {
    id: "morning-meetings-graham-cracker-houses-25-26",
    day: "",
    month: "",
    year: 0,
    name: "",
    type: "Community",
    description: "",
    purpose: "",
    details: "",
    location: "",
    address: "",
    time: "",
    href: "/events/morning-meetings-graham-cracker-houses-25-26",
    image: "/photos/events/Morning_Meetings-25-26/main.jpg",
    featured: false,
    gallery: eventGalleries["Morning_Meetings-Graham-Cracker-Houses-25-26"],
  },
  
];

const now = new Date();

const nextIdx = rawEvents.findIndex((e) => {
  // Skip events that don't have a real date yet
  if (!e.month || !e.day || !e.year || e.year === 0) return false;
  const d = new Date(`${e.month} ${e.day}, ${e.year}`);
  return !isNaN(d.getTime()) && d >= now;
});

export const upcomingEvents: Event[] = (() => {
  // If a future event exists, mark it as next
  if (nextIdx !== -1) {
    return rawEvents.map((e, i) => ({ ...e, isNext: i === nextIdx }));
  }

  // No future event found — append a placeholder
  const placeholder: Event = {
    id: "coming-soon",
    day: "—",
    month: "—",
    year: now.getFullYear(),
    name: "New Event Coming Soon",
    type: "Internal",
    description: "We are working on our next event right now. Check back soon for details!",
    location: "TBD",
    address: "TBD",
    time: "TBD",
    href: "/events",
    image: "/photos/events/coming-soon.jpg", // swap in any default image you have
    featured: false,
  };

  return [
    ...rawEvents.map((e) => ({ ...e, isNext: false })),
    { ...placeholder, isNext: true },
  ];
})();