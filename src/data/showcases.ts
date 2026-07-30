export type ShowcaseGroup = "Student" | "Alumni";

export interface Showcase {
  id: string;
  name: string;
  group: ShowcaseGroup;
  classYear: string;
  focus: string;
  currentPath: string;
  quote: string;
  contribution: string;
  photo: string;
  photoPosition?: string;
}

// Placeholder profiles. Replace these records and matching photos as stories are approved.
export const showcases = [
  {
    id: "maya-chen",
    name: "Maya Chen",
    group: "Student",
    classYear: "Class of 2027",
    focus: "Biology & public health",
    currentPath: "Science NHS outreach volunteer",
    quote:
      "Science became more meaningful when I could share it with younger students and see their curiosity take over.",
    contribution:
      "Maya helps plan hands-on demonstrations for elementary outreach nights and hopes to study community health after graduation.",
    photo: "/photos/showcases/maya-chen.svg",
  },
  {
    id: "jordan-reed",
    name: "Jordan Reed",
    group: "Student",
    classYear: "Class of 2026",
    focus: "Engineering & physics",
    currentPath: "Science NHS project lead",
    quote:
      "The best projects are the ones where everyone brings a different idea and we build something none of us imagined alone.",
    contribution:
      "Jordan coordinates member build challenges and mentors student teams through testing, revision, and presentation.",
    photo: "/photos/showcases/jordan-reed.svg",
  },
  {
    id: "aisha-patel",
    name: "Aisha Patel",
    group: "Alumni",
    classYear: "Class of 2024",
    focus: "Neuroscience",
    currentPath: "Undergraduate research assistant",
    quote:
      "Science NHS gave me an early place to practice asking better questions and explaining why the answers matter.",
    contribution:
      "Aisha now studies neuroscience and remains connected to the chapter by sharing college research opportunities with current members.",
    photo: "/photos/showcases/aisha-patel.svg",
  },
  {
    id: "eli-thompson",
    name: "Eli Thompson",
    group: "Alumni",
    classYear: "Class of 2023",
    focus: "Environmental science",
    currentPath: "Sustainability program intern",
    quote:
      "Our service projects showed me that local action is where environmental science stops being abstract.",
    contribution:
      "Eli supports community sustainability programs and returns to speak with students about fieldwork, internships, and environmental careers.",
    photo: "/photos/showcases/eli-thompson.svg",
  },
] satisfies Showcase[];
