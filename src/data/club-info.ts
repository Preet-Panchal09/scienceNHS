// ─────────────────────────────────────────────────────────────────────────────
// SNHS Club Information
// Edit this file to update members, leaders, events, stats, and more.
// Changes here flow automatically to every page that imports from this file.
// ─────────────────────────────────────────────────────────────────────────────


// ── BASIC INFO ────────────────────────────────────────────────────────────────

export const clubInfo = {
  name: "Science National Honor Society",
  shortName: "SNHS",
  chapter: "#1042",
  founded: "2024",
  school: "Center Grove High School",
  city: "Greenwood, Indiana",
  meetingDay: "Tuesdays",
  meetingTime: "7:30 AM",
  room: "Science Wing, 214",
  sponsor: "Ms. Alisha Milligan",
  nationalBody: "SNHS National",
  email: "shenderson@centergrove.k12.in.us",
  instagram: "", // e.g. @cghs_snhs
};

// ── STATS (shown on hero and stats strip) ────────────────────────────────────

export const stats = [
  { value: "117", label: "Active Members" },
  { value: "12",  label: "Events Hosted" },
  { value: "500+", label: "Students Reached" },
  { value: "320", label: "Volunteer Hours" },
];

// ── OFFICERS / LEADERSHIP ─────────────────────────────────────────────────────
// grade is optional — leave as "" if not applicable

export const leadership = [
  { role: "President",                  name: "Katie Nyguen",   grade: "12", image: "/photos/officers/katie-nyguen.jpg" },
  { role: "Vice President",             name: "Marlow Brink",   grade: "11", image: "/photos/officers/marlow-brink.jpg" },
  { role: "President Elect",            name: "Brodie Webb",    grade: "11", image: "/photos/officers/brodie-webb.jpg" },
  { role: "Secretary",                  name: "Preet Panchal",  grade: "12", image: "/photos/officers/preet-panchal.jpg" },
  { role: "Treasurer",                  name: "Kanish Munjaal", grade: "12", image: "/photos/officers/kanish-munjaal.jpg" },
  { role: "Community Outreach Officer", name: "Alaina Tedrow",  grade: "12", image: "/photos/officers/alaina-tedrow.jpg" },
];

// ── UPCOMING EVENTS ──────────────────────────────────────────────────────────
// Add events in chronological order. isNext is computed automatically.

const rawEvents = [
  {
    day: "14",
    month: "FEB",
    year: 2025,
    name: "Elementary Science Lab Night",
    description: "SNHS members transform the elementary school gymnasium into a working science lab — hosting 150+ elementary students through hands-on experiments in polymer science, chemical reactions, density, and engineering.",
    location: "CG Elementary Gymnasium",
    address: "5355 S Morgantown Rd, Greenwood, IN 46143",
    href: "/events/lab-night",
    image: "/photos/events/lab-night.jpg",
  },
  {
    day: "8",
    month: "MAR",
    year: 2025,
    name: "Spring STEM Fair",
    description: "An open science fair where SNHS members present original research projects and experiments to the broader Center Grove community.",
    location: "Center Grove HS Gymnasium",
    address: "2717 S Morgantown Rd, Greenwood, IN 46143",
    href: "#",
    image: "/photos/events/stem-fair.jpg",
  },
  {
    day: "5",
    month: "APR",
    year: 2025,
    name: "Regional Science Bowl",
    description: "SNHS competes against regional high school teams in a fast-paced quiz competition covering biology, chemistry, physics, earth science, and math.",
    location: "Purdue University",
    address: "610 Purdue Mall, West Lafayette, IN 47907",
    href: "#",
    image: "/photos/events/science-bowl.jpg",
  },
];

const now = new Date();
const nextIdx = rawEvents.findIndex(
  (e) => new Date(`${e.month} ${e.day}, ${e.year}`) >= now
);

export const upcomingEvents = rawEvents.map((e, i) => ({
  ...e,
  isNext: i === nextIdx,
}));

// ── SPONSORS ──────────────────────────────────────────────────────────────────

export const sponsors = [
  { tier: "Gold",   name: "Greenwood Medical Group", desc: "Platinum partner since 2022",           logo: "/photos/sponsors/greenwood-medical.png" },
  { tier: "Silver", name: "INDY STEM Solutions",     desc: "Supporting STEM education regionally",  logo: "/photos/sponsors/indy-stem.png" },
  { tier: "Silver", name: "Center Grove PTO",        desc: "Community partner",                     logo: "/photos/sponsors/center-grove-pto.png" },
];

// ── GALLERY ───────────────────────────────────────────────────────────────────
// aspect: "aspect-[16/9]" | "aspect-[3/4]" | "aspect-square"
// shade: fallback background color shown while image loads or if image is missing

export const gallery = [
  {
    label: "Lab Night 2024",
    sublabel: "CGES Gymnasium",
    aspect: "aspect-[16/9]" as const,
    shade: "#c8102e",
    image: "/photos/gallery/lab-night-2024.jpg",
  },
  {
    label: "Elementary Outreach",
    sublabel: "White River Elementary",
    aspect: "aspect-[3/4]" as const,
    shade: "#a50e26",
    image: "/photos/gallery/elementary-outreach.jpg",
  },
  {
    label: "Peer Tutoring",
    sublabel: "Biology & Chemistry",
    aspect: "aspect-square" as const,
    shade: "#111111",
    image: "/photos/gallery/peer-tutoring.jpg",
  },
  {
    label: "Outreach Prep",
    sublabel: "Station setup — March 2024",
    aspect: "aspect-[16/9]" as const,
    shade: "#333333",
    image: "/photos/gallery/outreach-prep.jpg",
  },
  {
    label: "Award Ceremony",
    sublabel: "Chapter of Excellence 2024",
    aspect: "aspect-[3/4]" as const,
    shade: "#e8535e",
    image: "/photos/gallery/award-ceremony.jpg",
  },
  {
    label: "Induction Night",
    sublabel: "23 new members — Fall 2024",
    aspect: "aspect-square" as const,
    shade: "#222222",
    image: "/photos/gallery/induction-night.jpg",
  },
];

// ── FUNDRAISING ───────────────────────────────────────────────────────────────

export const fundraising = {
  goal: 2000,    // dollars
  raised: 850,   // dollars — update as donations come in
  note: "3 months remaining",
  currency: "USD",
};
