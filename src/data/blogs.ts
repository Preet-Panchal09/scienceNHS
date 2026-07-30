// Blog CMS
// ========
// This is the only file you need to edit to add, update, publish, or hide posts.
//
// To add a post:
// 1. Copy the draft template at the bottom of this file.
// 2. Give it a unique slug, date, title, excerpt, and cover image.
// 3. Add body blocks in the order they should appear.
// 4. Change status to "published" when it is ready.
//
// Put new images in public/photos/blogs and reference them as
// "/photos/blogs/your-image.jpg". Existing site photos may also be reused.

export type BlogStatus = "published" | "draft";
export type BlogCategory = "Chapter News" | "Science & Service" | "Member Voices";

export type BlogBodyBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export interface BlogPost {
  /** Public URL: /blogs/[slug]. Keep this stable after publishing. */
  slug: string;
  title: string;
  status: BlogStatus;
  category: BlogCategory;
  /** Use YYYY-MM-DD so monthly grouping and sorting remain automatic. */
  publishedAt: string;
  author: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  body: BlogBodyBlock[];
}

export const blogs: BlogPost[] = [
  {
    slug: "looking-ahead-2026-27",
    title: "Looking Ahead to 2026–27",
    status: "published",
    category: "Chapter News",
    publishedAt: "2026-08-12",
    author: "Center Grove Science NHS",
    excerpt:
      "A preview of the questions, service projects, and student-led science experiences our chapter hopes to explore this school year.",
    coverImage: "/photos/about-gallery/main.jpg",
    coverAlt:
      "Center Grove Science NHS members gathering for a chapter activity",
    body: [
      {
        type: "paragraph",
        text: "A new school year gives our chapter a fresh chance to turn scientific curiosity into service. During 2026–27, members will help shape activities that invite younger students to experiment, strengthen our school community, and make science feel welcoming.",
      },
      {
        type: "heading",
        text: "Science that reaches beyond the classroom",
      },
      {
        type: "paragraph",
        text: "Our outreach plans begin with participation. Rather than simply showing an experiment, members will design opportunities for students to predict, test, observe, and explain. Each station should make room for one more question.",
      },
      {
        type: "image",
        src: "/photos/home-gallery/1.jpg",
        alt: "Science NHS students working together during a chapter activity",
        caption: "Planning begins with collaboration, clear roles, and a shared purpose.",
      },
      {
        type: "heading",
        text: "A year built by members",
      },
      {
        type: "paragraph",
        text: "The strongest chapter experiences are built by students. Members will have opportunities to propose ideas, organize materials, communicate scientific concepts, and reflect on how each project can improve.",
      },
      {
        type: "list",
        items: [
          "Create hands-on activities around participation, not just demonstration.",
          "Connect service projects to real needs in our school and community.",
          "Give every member a meaningful way to lead and contribute.",
        ],
      },
      {
        type: "paragraph",
        text: "We look forward to sharing the chapter’s progress here each month as plans become projects and ideas turn into experiences for the Center Grove community.",
      },
    ],
  },
  {
    slug: "planning-stronger-science-outreach",
    title: "Planning Stronger Science Outreach",
    status: "published",
    category: "Science & Service",
    publishedAt: "2026-09-10",
    author: "Center Grove Science NHS",
    excerpt:
      "How our chapter can turn a good experiment into an inviting, memorable learning experience for younger scientists.",
    coverImage: "/photos/about-gallery/IMG_3830.JPG",
    coverAlt: "Science NHS members collaborating around a table",
    body: [
      {
        type: "paragraph",
        text: "Thoughtful outreach starts well before students arrive. Members must choose an idea, make it safe and age-appropriate, prepare materials, and decide how they will help each participant think like a scientist.",
      },
      {
        type: "heading",
        text: "Begin with a question",
      },
      {
        type: "paragraph",
        text: "A strong station gives students something to wonder about before revealing the explanation. Predictions create a reason to pay attention, and an unexpected result creates a natural opening for evidence-based discussion.",
      },
      {
        type: "quote",
        text: "The clearest explanations begin with a question, not a lecture.",
        attribution: "Our guiding idea for student-led outreach",
      },
      {
        type: "heading",
        text: "Prepare the people, not only the materials",
      },
      {
        type: "paragraph",
        text: "Every volunteer should understand the science, the activity sequence, and the questions they can ask when a participant feels stuck. A short practice round helps members find clearer language and notice confusing steps before the event begins.",
      },
      {
        type: "paragraph",
        text: "This year, our chapter will use those principles to build outreach that is organized, interactive, and genuinely welcoming to every young scientist who joins us.",
      },
    ],
  },

  // Draft template — copy this object, remove the surrounding comment markers,
  // and fill in the fields. Draft posts never appear on the website.
  /*
  {
    slug: "your-post-title",
    title: "Your Post Title",
    status: "draft",
    category: "Chapter News",
    publishedAt: "2026-10-01",
    author: "Center Grove Science NHS",
    excerpt: "A one- or two-sentence summary for the blog card.",
    coverImage: "/photos/blogs/your-cover-image.jpg",
    coverAlt: "Describe the cover image for screen readers",
    body: [
      { type: "paragraph", text: "Opening paragraph." },
      { type: "heading", text: "Section heading" },
      { type: "paragraph", text: "Section text." },
      { type: "list", items: ["First point", "Second point"] },
      {
        type: "image",
        src: "/photos/blogs/another-image.jpg",
        alt: "Describe this image",
        caption: "Optional caption.",
      },
    ],
  },
  */
];
