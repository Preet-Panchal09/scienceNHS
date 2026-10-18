import assert from "node:assert/strict";
import test from "node:test";
import {
  ContentValidationError,
  parseBlogRow,
  parseClubInfo,
  parseContentRows,
  parseEventRow,
  parseGalleryRow,
  parseJournalRow,
  parseLeadership,
  parseMissionPillars,
  parseShowcaseRow,
  parseSiteDocumentRow,
  parseStats,
  parseSupportAreas,
} from "./content-schema.ts";

const validEventRow = {
  id: "science-night",
  status: "published",
  category: "Outreach",
  featured: true,
  event_date: "2027-02-14",
  gallery_collection: "event:Speaker_Panel-24-25",
  data: {
    title: "Science Night",
    time: { display: "5:00 PM" },
    location: { name: "School Gym", address: "123 School Road" },
    descriptions: { short: "Hands-on science outreach." },
    primaryImage: "/photos/events/science-night/main.jpg",
    participants: ["Middle-school students"],
  },
};

test("event decoding validates nested JSON and trusts operational columns", () => {
  const { event, galleryCollection } = parseEventRow(
    validEventRow,
    "events.science-night"
  );

  assert.equal(event.id, "science-night");
  assert.equal(event.status, "published");
  assert.equal(event.category, "Outreach");
  assert.equal(event.featured, true);
  assert.equal(event.title, "Science Night");
  assert.deepEqual(event.date, { month: "Feb", day: "14", year: 2027 });
  assert.equal(galleryCollection, "event:Speaker_Panel-24-25");
  assert.equal(
    parseGalleryRow(
      {
        collection_key: "event:Speaker_Panel-24-25",
        data: {
          image: "/photos/events/Speaker_Panel-24-25/panel.jpg",
          label: "Speaker panel",
          aspect: "aspect-video",
          sublabel: "2024-25",
        },
      },
      "gallery_items.event:Speaker_Panel-24-25[0]"
    ).collectionKey,
    "event:Speaker_Panel-24-25"
  );
});

test("event and blog JSON cannot reintroduce dedicated column fields", () => {
  assert.throws(
    () =>
      parseEventRow(
        {
          ...validEventRow,
          data: {
            ...validEventRow.data,
            id: "untrusted-json-id",
            status: "draft",
            category: "Internal",
            featured: false,
            date: { month: "Feb", day: "14", year: 2027 },
          },
        },
        "events.science-night"
      ),
    (error: unknown) => {
      assert.ok(error instanceof ContentValidationError);
      assert.match(error.message, /row\.data\.id/);
      assert.match(error.message, /row\.data\.status/);
      assert.match(error.message, /row\.data\.category/);
      assert.match(error.message, /row\.data\.featured/);
      assert.match(error.message, /row\.data\.date/);
      return true;
    }
  );

  assert.throws(
    () =>
      parseBlogRow(
        {
          slug: "chapter-notes",
          status: "published",
          published_at: "2026-08-01",
          data: {
            slug: "wrong",
            status: "draft",
            publishedAt: "2026-01-01",
            title: "Chapter Notes",
            category: "Chapter News",
            author: "Science NHS",
            excerpt: "A month of service.",
            coverImage: "/photos/blog/cover.jpg",
            coverAlt: "Members at a service event",
            body: [{ type: "paragraph", text: "Hello." }],
          },
        },
        "blog_posts.chapter-notes"
      ),
    (error: unknown) => {
      assert.ok(error instanceof ContentValidationError);
      assert.match(error.message, /row\.data\.slug/);
      assert.match(error.message, /row\.data\.status/);
      assert.match(error.message, /row\.data\.publishedAt/);
      return true;
    }
  );
});

test("event activities allow blank concept placeholders", () => {
  const { event } = parseEventRow(
    {
      ...validEventRow,
      data: {
        ...validEventRow.data,
        activities: [
          {
            icon: "FlaskConical",
            name: "Opening Speeches",
            concept: "",
            grades: "9th-12th",
            description: "Leadership opens the ceremony.",
          },
        ],
      },
    },
    "events.induction-ceremony-26-27"
  );

  assert.equal(event.activities?.length, 1);
  assert.equal(event.activities?.[0]?.name, "Opening Speeches");
  assert.equal(event.activities?.[0]?.concept, undefined);
});

test("malformed content reports the source and every invalid field", () => {
  assert.throws(
    () =>
      parseEventRow(
        {
          ...validEventRow,
          id: "../private",
          status: "visible",
          event_date: "2027-02-30",
          data: {
            ...validEventRow.data,
            title: "",
            primaryImage: "https://tracker.example/image.jpg",
          },
        },
        "events.bad-row"
      ),
    (error: unknown) => {
      assert.ok(error instanceof ContentValidationError);
      assert.equal(error.source, "events.bad-row");
      assert.match(error.message, /row\.id/);
      assert.match(error.message, /row\.status/);
      assert.match(error.message, /row\.event_date/);
      assert.match(error.message, /row\.data\.title/);
      assert.match(error.message, /row\.data\.primaryImage/);
      return true;
    }
  );
});

test("blog decoder rejects invalid discriminated body blocks", () => {
  assert.throws(
    () =>
      parseBlogRow(
        {
          slug: "chapter-notes",
          status: "published",
          published_at: "2026-02-30",
          data: {
            title: "Chapter Notes",
            category: "Chapter News",
            author: "Science NHS",
            excerpt: "A month of service.",
            coverImage: "/photos/blog/cover.jpg",
            coverAlt: "Members at a service event",
            body: [{ type: "script", text: "not a supported block" }],
          },
        },
        "blog_posts.chapter-notes"
      ),
    (error: unknown) => {
      assert.ok(error instanceof ContentValidationError);
      assert.match(error.message, /real calendar date/);
      assert.match(error.message, /body\[0\]\.type/);
      return true;
    }
  );
});

test("gallery, journal, and showcase decoders reject unsafe public paths", () => {
  const invalidRows: Array<() => unknown> = [
    () =>
      parseGalleryRow(
        {
          collection_key: "home",
          data: {
            image: "//external.example/photo.jpg",
            alt: "Students conducting an experiment",
            label: "Experiment",
            aspect: "aspect-video",
            sublabel: "Lab day",
          },
        },
        "gallery_items.home[0]"
      ),
    () =>
      parseJournalRow(
        {
          slug: "soil-study",
          status: "published",
          category: "Mini Investigations",
          published_at: "2026-08-01",
          title: "Soil Study",
          cover_image_href: "https://external.example/cover.jpg",
          short_summary: "A concise summary.",
          long_summary: "A longer explanation of the investigation and findings.",
          pdf_href: "/journals/Soil%20Study/info.pdf",
        },
        "journal_entries.soil-study"
      ),
    () =>
      parseShowcaseRow(
        {
          id: "riley-chen",
          status: "published",
          published_at: "2026-08-01",
          data: {
            name: "Riley Chen",
            group: "Student",
            classYear: "Class of 2027",
            focus: "Environmental science",
            currentPath: "Science NHS member",
            quote: "Science gives us better questions.",
            contribution: "Leads chapter service projects.",
            photo: "../private.jpg",
          },
        },
        "showcases.riley-chen"
      ),
  ];

  for (const decode of invalidRows) {
    assert.throws(decode, ContentValidationError);
  }
});

test("showcase decoder requires an explicit supported publication status", () => {
  const validShowcase = {
    id: "riley-chen",
    status: "published",
    published_at: "2026-08-01",
    data: {
      name: "Riley Chen",
      group: "Student",
      classYear: "Class of 2027",
      focus: "Environmental science",
      currentPath: "Science NHS member",
      quote: "Science gives us better questions.",
      contribution: "Leads chapter service projects.",
      photo: "/photos/showcases/riley-chen.jpg",
    },
  };

  assert.equal(
    parseShowcaseRow(validShowcase, "showcases.riley-chen").status,
    "published"
  );
  assert.throws(
    () =>
      parseShowcaseRow(
        { ...validShowcase, status: "scheduled" },
        "showcases.riley-chen"
      ),
    (error: unknown) => {
      assert.ok(error instanceof ContentValidationError);
      assert.match(error.message, /row\.status/);
      return true;
    }
  );
});

test("site document decoders validate their complete expected shapes", () => {
  const clubInfo = parseClubInfo(
    {
      name: "Science National Honor Society",
      shortName: "SNHS",
      chapter: "North Central",
      founded: "2022",
      founder: "A Student",
      school: "North Central High School",
      city: "Indianapolis",
      meetingDay: "Tuesday",
      meetingTime: "3:00 PM",
      room: "B101",
      sponsor: "Dr. Rivera",
      nationalBody: "Science NHS",
      email: "science@example.edu",
      instagram: "@centergrove.snhs",
      logoPath: "/logos/snhs.png",
      contact: {
        sponsorName: "Dr. Rivera",
        sponsorEmail: "rivera@example.edu",
        sponsorLocation: "B101",
      },
      leadershipYear: "2026-27",
      copyrightYear: "2026",
    },
    "site_documents.club_info"
  );
  assert.equal(clubInfo.shortName, "SNHS");
  assert.equal(
    clubInfo.instagram,
    "https://www.instagram.com/centergrove.snhs/"
  );
  assert.throws(
    () =>
      parseClubInfo(
        { ...clubInfo, instagram: "https://tracker.example/centergrove.snhs" },
        "site_documents.club_info"
      ),
    ContentValidationError
  );

  assert.deepEqual(parseStats([{ value: "100+", label: "Members" }], "stats"), [
    { value: "100+", label: "Members" },
  ]);
  assert.equal(
    parseLeadership(
      [{ role: "President", name: "Alex", grade: "12", image: "/alex.jpg" }],
      "leadership"
    )[0].role,
    "President"
  );
  assert.equal(
    parseMissionPillars(
      [{ icon: "flask", title: "Inquiry", description: "Ask better questions." }],
      "mission"
    )[0].title,
    "Inquiry"
  );
  assert.equal(
    parseSupportAreas(
      [{ title: "Materials", description: "Support student experiments." }],
      "support"
    )[0].title,
    "Materials"
  );
});

test("query and site-document envelopes cannot bypass validation", () => {
  assert.throws(() => parseContentRows({ length: 1 }, "events"), ContentValidationError);
  assert.throws(
    () => parseSiteDocumentRow({ wrong: "shape" }, "site_documents.stats"),
    ContentValidationError
  );
  assert.deepEqual(parseContentRows([], "events"), []);
  assert.deepEqual(
    parseSiteDocumentRow({ data: [{ value: "1" }] }, "site_documents.stats"),
    [{ value: "1" }]
  );
});
