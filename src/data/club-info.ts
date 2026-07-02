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

export const rawEvents = [
  {
    id: "elementary-science-lab-night",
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
    volunteers: "25 spots open",
    href: "/events/elementary-science-lab-night",
    image: "/photos/events/lab-night.jpg",
    featured: true,
  },
  {
    id: "spring-stem-fair",
    day: "8",
    month: "MAR",
    year: 2025,
    name: "Spring STEM Fair",
    type: "Community",
    description: "An open science fair where SNHS members present original research projects and experiments to the broader Center Grove community.",
    purpose: "To showcase the scientific research and passion of our members to the community and inspire interest in STEM careers among local families.",
    details: "Members will set up individual booths to present their original research projects, ranging from biological studies to engineering prototypes. The fair will include interactive demonstrations, poster presentations, and Q&A sessions with the public.",
    location: "Center Grove HS Gymnasium",
    address: "2717 S Morgantown Rd, Greenwood, IN 46143",
    time: "All Day",
    volunteers: null,
    href: "/events/spring-stem-fair",
    image: "/photos/events/stem-fair.jpg",
    featured: false,
  },
  {
    id: "regional-science-bowl",
    day: "5",
    month: "APR",
    year: 2025,
    name: "Regional Science Bowl",
    type: "Internal",
    description: "SNHS competes against regional high school teams in a fast-paced quiz competition covering biology, chemistry, physics, earth science, and math.",
    purpose: "To challenge our members' scientific knowledge in a competitive environment and represent Center Grove High School on a regional stage.",
    details: "Our competitive teams will participate in a buzzer-style quiz competition. Rounds will cover a wide spectrum of scientific disciplines, requiring quick thinking, deep knowledge, and collaborative team strategy.",
    location: "Purdue University",
    address: "610 Purdue Mall, West Lafayette, IN 47907",
    time: "9:00 AM – 3:00 PM",
    volunteers: null,
    href: "/events/regional-science-bowl",
    image: "/photos/events/science-bowl.jpg",
    featured: false,
  },
  {
    id: "egg-drop-activity",
    day: "3",
    month: "SEP",
    year: 2026,
    name: "Egg Drop Activity",
    type: "Outreach",
    description: "We droping eggs gang",
    purpose: "To provide a fun, hands-on engineering challenge that demonstrates principles of momentum, impact force, and structural design.",
    details: "Participants will be tasked with designing and building a protective container for a raw egg using limited materials. The goal is to successfully drop the egg from a significant height without it cracking, demonstrating effective use of engineering concepts.",
    location: "Band Tower",
    address: "2717 S Morgantown Rd, Greenwood, IN 46143",
    time: "1:00 – 3:00 PM",
    volunteers: null,
    href: "/events/egg-drop-activity",
    image: "/photos/events/Egg-Drop.jpg",
    featured: false,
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
