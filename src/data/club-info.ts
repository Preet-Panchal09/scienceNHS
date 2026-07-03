// ─────────────────────────────────────────────────────────────────────────────
// SNHS Club Information
// Edit this file to update members, leaders, events, stats, and more.
// Changes here flow automatically to every page that imports from this file.
// ─────────────────────────────────────────────────────────────────────────────


// ── TYPES ────────────────────────────────────────────────────────────────────

export interface EventGalleryItem {
  image: string;
  label: string;
  sublabel: string;
}

export interface Event {
  id: string;
  day: string;
  month: string;
  year: number;
  name: string;
  type: "Outreach" | "Internal" | "Community" | "Fundraiser";
  description: string;
  purpose?: string;
  details?: string;
  location: string;
  address: string;
  time: string;
  volunteers: string | null;
  href: string;
  image: string;
  featured: boolean;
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
  volunteerForm?: boolean;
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
  { role: "President",                  name: "Katie Nyguen",   grade: "12", image: "/photos/officers/katie-nyguen.jpg" },
  { role: "Vice President",             name: "Marlow Brink",   grade: "11", image: "/photos/officers/marlow-brink.jpg" },
  { role: "President Elect",            name: "Brodie Webb",    grade: "11", image: "/photos/officers/brodie-webb.jpg" },
  { role: "Secretary",                  name: "Preet Panchal",  grade: "12", image: "/photos/officers/preet-panchal.jpg" },
  { role: "Treasurer",                  name: "Kanish Munjaal", grade: "12", image: "/photos/officers/kanish-munjaal.jpg" },
  { role: "Community Outreach Officer", name: "Alaina Tedrow",  grade: "12", image: "/photos/officers/alaina-tedrow.jpg" },
];

// ── UPCOMING EVENTS ──────────────────────────────────────────────────────────
// Add events in chronological order. isNext is computed automatically.

export const rawEvents: Event[] = [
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
    volunteers: null,
    href: "/events/elementary-science-lab-night",
    image: "/photos/events/lab-night.jpg",
    featured: true,
    gallery: [
      { image: "/photos/events/lab-night-1.jpg", label: "Slime Making", sublabel: "Hands-on Polymer Science" },
      { image: "/photos/events/lab-night-2.jpg", label: "Chemical Reactions", sublabel: "Safe & Fun Demonstrations" },
      { image: "/photos/events/lab-night-3.jpg", label: "Density Towers", sublabel: "Exploring Liquid Layers" },
    ],
    statusBadge: {
      label: "Open for Volunteers",
      color: "bg-gold/20 border-gold/30 text-gold",
      dotColor: "bg-gold",
    },
    activities: [
      {
        icon: "FlaskConical",
        name: "Slime Lab",
        concept: "Polymer Science",
        grades: "K–5",
        description: "Students combine glue, borax, and water to create non-Newtonian fluids, exploring how polymer chains form and behave.",
        color: "#c8102e",
        lightColor: "#fdf5f5",
        textColor: "#111111",
      },
      {
        icon: "Zap",
        name: "Elephant Toothpaste",
        concept: "Chemical Reactions",
        grades: "3–5",
        description: "A dramatic decomposition of hydrogen peroxide catalyzed by yeast — one of the night's most popular and visually exciting stations.",
        color: "oklch(0.72 0.15 82)",
        lightColor: "oklch(0.95 0.05 82)",
        textColor: "oklch(0.45 0.10 82)",
      },
      {
        icon: "Layers",
        name: "Density Towers",
        concept: "Liquid Density",
        grades: "K–3",
        description: "Students layer seven liquids of different densities — honey, corn syrup, dish soap, water, vegetable oil, rubbing alcohol, and lamp oil — into a rainbow tower.",
        color: "#e8535e",
        lightColor: "#fdf5f5",
        textColor: "#111111",
      },
      {
        icon: "Rocket",
        name: "Balloon Rockets",
        concept: "Newton's Laws",
        grades: "2–5",
        description: "Learning Newton's Third Law firsthand: students thread a balloon onto a string and watch thrust propel it across the gymnasium.",
        color: "#333333",
        lightColor: "#f9f9f9",
        textColor: "#111111",
      },
      {
        icon: "Cog",
        name: "Build a Catapult",
        concept: "Engineering Principles",
        grades: "3–5",
        description: "An engineering challenge: students design, build, and test a mini popsicle-stick catapult, then iterate based on launch distance.",
        color: "#111111",
        lightColor: "#f9f9f9",
        textColor: "#111111",
      },
    ],
    goals: [
      {
        icon: "GraduationCap",
        title: "Spark Early STEM Interest",
        desc: "Expose elementary students to the excitement of science before preconceptions form. Research shows that interest in STEM solidifies before middle school.",
      },
      {
        icon: "Building2",
        title: "Build Community Bridges",
        desc: "Connect Center Grove High School with the elementary schools that feed into it — building relationships that follow students through graduation.",
      },
      {
        icon: "Heart",
        title: "Develop Student Leaders",
        desc: "Give SNHS members real teaching experience, public speaking skills, and the satisfaction of mentoring younger students.",
      },
    ],
    impact: [
      { value: "150+", label: "Students Expected", sub: "From 3 partner schools" },
      { value: "25", label: "SNHS Volunteers", sub: "Trained station leaders" },
      { value: "5", label: "Experiments", sub: "Hands-on stations" },
      { value: "3", label: "Partner Schools", sub: "Within the district" },
    ],
    timeline: [
      { time: "5:00 PM", label: "Doors Open — Registration & Welcome" },
      { time: "5:15 PM", label: "Opening Remarks by SNHS President" },
      { time: "5:30 PM", label: "Station Rotations Begin (4 rotations)" },
      { time: "7:00 PM", label: "Free Exploration & Bonus Demos" },
      { time: "7:45 PM", label: "Closing Ceremony — Certificates & Prizes" },
      { time: "8:00 PM", label: "Event Concludes" },
    ],
    volunteerForm: false,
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
    gallery: [
      { image: "/photos/events/stem-fair-1.jpg", label: "Research Booths", sublabel: "Student-Led Exploration" },
      { image: "/photos/events/stem-fair-2.jpg", label: "Community Engagement", sublabel: "Sharing Science with Families" },
    ],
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
    gallery: [
      { image: "/photos/events/science-bowl-1.jpg", label: "Competition Day", sublabel: "Representing Center Grove" },
      { image: "/photos/events/science-bowl-2.jpg", label: "Buzzer Round", sublabel: "Quick Thinking in Action" },
    ],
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
    gallery: [
      { image: "/photos/events/egg-drop-1.jpg", label: "Engineering Challenge", sublabel: "Building Protective Structures" },
      { image: "/photos/events/egg-drop-2.jpg", label: "The Big Drop", sublabel: "Testing Momentum & Impact" },
    ],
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

export const aboutGallery = [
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
