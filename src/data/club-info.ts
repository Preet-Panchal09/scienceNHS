// Edit this file to update club details, statistics, leaders, and navigation.
// Event records, including attached galleries, live in events.ts.

export const clubInfo = {
  name: "Science National Honor Society",
  shortName: "SNHS",
  chapter: "#1042",
  founded: "2024",
  founder: "Andra Veleta",
  school: "Center Grove High School",
  city: "Greenwood, Indiana",
  meetingDay: "Wednesdays",
  meetingTime: "7:30 AM",
  room: "Media Center, 552, Ms. Milligan's Room",
  sponsor: "Ms. Alisha Milligan",
  nationalBody: "SNHS National",
  email: "amilligan@centergrove.k12.in.us",
  instagram: "",
  logoPath: "/trojan-logo.png",
  contact: {
    sponsorName: "Ms. Alisha Milligan",
    sponsorEmail: "amilligan@centergrove.k12.in.us",
    sponsorLocation: "Room 131",
  },
  navigation: [
    { href: "/", label: "Home" },
    { href: "/events", label: "Events" },
    { href: "/blogs", label: "Blog" },
    { href: "/journal", label: "Journal" },
    { href: "/showcases", label: "Showcases" },
    { href: "/about", label: "About" },
    { href: "/donate", label: "Support SNHS" },
  ],
  leadershipYear: "2026-27",
  copyrightYear: "2026",
  eventColors: {
    Outreach: { bg: "#fdf5f5", text: "#c8102e" },
    Internal: { bg: "#f9f9f9", text: "#555555" },
    Community: { bg: "#f0f4ff", text: "#3b5bdb" },
    Fundraiser: {
      bg: "oklch(0.95 0.06 82)",
      text: "oklch(0.45 0.12 82)",
    },
  },
} as const;

// Keep these values easy to update when verified figures are available.
export const stats = [
  { value: "130", label: "Active Members" },
  { value: "9", label: "Events Hosted" },
  { value: "500", label: "Students Reached" },
  { value: "320", label: "Volunteer Hours" },
] as const;

export const leadership = [
  {
    role: "President",
    name: "Katie Nyguen",
    grade: "12",
    image:
      "/photos/officers/president/katie.png",
  },
  {
    role: "Vice President",
    name: "Marlow Brink",
    grade: "11",
    image:
      "/photos/officers/vice-president/marlow.png",
  },
  {
    role: "President Elect",
    name: "Brody Webb",
    grade: "11",
    image:
      "/photos/officers/president-elect/brody.png",
  },
  {
    role: "Secretary",
    name: "Preet Panchal",
    grade: "12",
    image:
      "/photos/officers/secretary/preet.png",
  },
  {
    role: "Treasurer",
    name: "Kanish Munjaal",
    grade: "12",
    image:
      "/photos/officers/treasurer/kanish.png",
  },
  {
    role: "Community Outreach Officer",
    name: "Alaina Tedrow",
    grade: "12",
    image:
      "/photos/officers/community-outreach/alaina.png",
  },
] as const;
