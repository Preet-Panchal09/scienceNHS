import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { navigation } from "../../config/site.ts";
import {
  isValidAdminPath,
  readAdminConfig,
  readAdminPath,
  requestMatchesDesk,
} from "./config.ts";
import { contentDeskResponseHeaders } from "./http.ts";
import {
  LOGIN_FAILURE_DELAY_MS,
  LOGIN_MAX_FAILURES,
  loginAttemptDecision,
  recordLoginFailure,
  recordLoginSuccess,
  resetLoginAttempts,
} from "./login-guard.ts";
import { passwordsMatch } from "./password.ts";
import { pathMatches } from "./path-match.ts";
import {
  buildBlogWrite,
  buildClubInfoWrite,
  buildEventWrite,
  buildGalleryWrite,
  buildJournalWrite,
  buildLeadershipWrite,
  buildShowcaseWrite,
} from "./records.ts";
import {
  createSessionToken,
  SESSION_TTL_SECONDS,
  verifySessionToken,
} from "./session.ts";
import {
  ContentAdminError,
  createContentAdminStore,
  type AdminFilter,
  type AdminTable,
  type ContentAdminDatabase,
} from "./store.ts";
import { tagsForContentChange } from "./tags.ts";

const SECRET = "session-secret-with-at-least-32-bytes";
const PASSWORD = "correct-horse-battery";
const PATH = "content-desk-7f3a9c2e1b4d8a";

const configured = {
  ADMIN_DASHBOARD_PATH: PATH,
  ADMIN_PASSWORD: PASSWORD,
  ADMIN_SESSION_SECRET: SECRET,
};

function form(entries: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(entries)) data.set(key, value);
  return data;
}

test("admin path must be unguessable and must not shadow a public route", () => {
  assert.equal(isValidAdminPath("events"), false);
  assert.equal(isValidAdminPath("admin"), false);
  assert.equal(isValidAdminPath("short-secret"), false);
  assert.equal(isValidAdminPath(PATH), true);
  assert.equal(readAdminPath({}), null);
  assert.equal(readAdminConfig({ ADMIN_DASHBOARD_PATH: PATH, ADMIN_PASSWORD: "short", ADMIN_SESSION_SECRET: SECRET }), null);
  assert.deepEqual(readAdminConfig(configured)?.pathSegment, PATH);
  assert.equal(pathMatches(PATH, PATH), true);
  assert.equal(pathMatches(`${PATH}x`, PATH), false);
  assert.equal(requestMatchesDesk(`/${PATH}/events`, PATH), true);
  assert.equal(requestMatchesDesk(`/${PATH}-extra`, PATH), false);
});

test("desk responses are noindex only on the configured path", () => {
  assert.equal(contentDeskResponseHeaders(`/${PATH}`, {}), null);
  assert.equal(contentDeskResponseHeaders("/events", configured), null);
  assert.deepEqual(contentDeskResponseHeaders(`/${PATH}/home`, configured), {
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "Cache-Control": "private, no-store",
  });
});

test("password comparison uses a hash and rejects a wrong password", () => {
  assert.equal(passwordsMatch(PASSWORD, PASSWORD, SECRET), true);
  assert.equal(passwordsMatch("wrong-horse-battery", PASSWORD, SECRET), false);
  assert.equal(passwordsMatch("", PASSWORD, SECRET), false);
});

test("session cookie expires and dies when the password changes", () => {
  const now = 1_700_000_000;
  const token = createSessionToken(PASSWORD, SECRET, now);
  assert.equal(verifySessionToken(token, PASSWORD, SECRET, now + 10), true);
  assert.equal(verifySessionToken(token, PASSWORD, SECRET, now + SESSION_TTL_SECONDS + 5), false);
  assert.equal(verifySessionToken(token, "another-password-ok", SECRET, now + 10), false);
  assert.equal(verifySessionToken(`${token}x`, PASSWORD, SECRET, now + 10), false);
  const [body] = token.split(".");
  assert.equal(verifySessionToken(`${body}.not-a-valid-signature`, PASSWORD, SECRET, now + 10), false);
});

test("login failures are delayed and then blocked", () => {
  resetLoginAttempts();
  assert.ok(LOGIN_FAILURE_DELAY_MS >= 500);
  const key = "identity";
  for (let attempt = 0; attempt < LOGIN_MAX_FAILURES; attempt += 1) {
    assert.equal(loginAttemptDecision(key, 0).allowed, true);
    recordLoginFailure(key, 0);
  }
  const blocked = loginAttemptDecision(key, 1_000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds > 0);
  recordLoginSuccess(key);
  assert.equal(loginAttemptDecision(key, 1_000).allowed, true);
  resetLoginAttempts();
});

test("event, blog, journal, spotlight, gallery, and club writes round-trip", () => {
  const event = buildEventWrite(form({
    id: "science-night",
    status: "draft",
    category: "Outreach",
    title: "Science Night",
    timeDisplay: "6:00 PM",
    locationName: "Gym",
    descriptionShort: "Hands-on stations.",
    primaryImage: "/photos/events/science-night/main.jpg",
    "activities.0.icon": "★",
    "activities.0.name": "Slime",
    "activities.0.grades": "K-2",
    "activities.0.description": "Mix and observe.",
  }));
  assert.equal(event.ok, true);
  if (!event.ok) return;
  assert.equal(event.row.event_date, null);
  assert.equal(event.row.data.primaryImage, "/photos/events/science-night/main.jpg");
  assert.equal(buildEventWrite(form({
    id: "science-night",
    status: "published",
    category: "Outreach",
    title: "Science Night",
    timeDisplay: "6:00 PM",
    locationName: "Gym",
    descriptionShort: "Hands-on stations.",
    primaryImage: "/photos/events/science-night/main.jpg",
  })).ok, false);

  const blog = buildBlogWrite(form({
    slug: "chapter-notes",
    status: "published",
    publishedAt: "2026-08-01",
    title: "Chapter notes",
    category: "Chapter News",
    author: "Ada",
    excerpt: "A short note.",
    coverImage: "/photos/blogs/notes.jpg",
    coverAlt: "Members writing notes",
    "body.0.type": "paragraph",
    "body.0.text": "We met on Monday.",
  }));
  assert.equal(blog.ok, true);

  const journal = buildJournalWrite(form({
    slug: "soil-study",
    status: "draft",
    category: "Mini Investigations",
    publishedAt: "2026-09-01",
    title: "Soil Study",
    coverImageHref: "/journals/Soil%20Study/main.jpg",
    shortSummary: "Students compared drainage.",
    longSummary: "A draft can be short.",
    pdfHref: "/journals/Soil%20Study/info.pdf",
  }));
  assert.equal(journal.ok, true);
  const publishedJournal = buildJournalWrite(form({
    slug: "soil-study",
    status: "published",
    category: "Mini Investigations",
    publishedAt: "2026-09-01",
    title: "Soil Study",
    coverImageHref: "/journals/Soil%20Study/main.jpg",
    shortSummary: "Students compared drainage.",
    longSummary: "Only one sentence.",
    pdfHref: "/journals/Soil%20Study/info.pdf",
  }));
  assert.equal(publishedJournal.ok, false);

  const spotlight = buildShowcaseWrite(form({
    id: "riley-chen",
    status: "published",
    publishedAt: "2026-10-01",
    sortOrder: "2",
    name: "Riley Chen",
    group: "Student",
    classYear: "2027",
    focus: "Biology",
    currentPath: "Research intern",
    quote: "Stay curious.",
    contribution: "Led the science night.",
    photo: "/photos/showcases/aisha-patel.svg",
  }));
  assert.equal(spotlight.ok, false);

  const gallery = buildGalleryWrite(form({
    collectionKey: "event:science-night",
    sortOrder: "0",
    image: "/photos/events/science-night/one.jpg",
    label: "Station",
    sublabel: "2026",
    aspect: "aspect-video",
  }));
  assert.equal(gallery.ok, true);

  const club = buildClubInfoWrite(form({
    name: "Science NHS",
    shortName: "SNHS",
    chapter: "1234",
    founded: "2019",
    founder: "Ada",
    school: "Center Grove",
    city: "Greenwood",
    meetingDay: "Monday",
    meetingTime: "3:00 PM",
    room: "214",
    sponsor: "Dr. Ho",
    nationalBody: "SNHS",
    email: "snhs@example.org",
    instagram: "cgsnhs",
    logoPath: "/photos/logo.png",
    sponsorName: "Dr. Ho",
    sponsorEmail: "ho@example.org",
    sponsorLocation: "Room 214",
    leadershipYear: "2026-27",
    copyrightYear: "2026",
    "sponsors.0.name": "Amy Ho",
    "sponsors.0.email": "amy@example.org",
  }));
  assert.equal(club.ok, true);
  if (club.ok) assert.equal(club.row.instagram, "https://www.instagram.com/cgsnhs/");
});

test("content changes expire the same tags the public site caches", () => {
  assert.deepEqual(tagsForContentChange({ table: "events" }).sort(), ["content", "events", "galleries"]);
  assert.ok(tagsForContentChange({ table: "gallery_items", collectionKeys: ["home", "event:science-night"] }).includes("gallery-home"));
  assert.ok(tagsForContentChange({ table: "site_documents", keys: ["leadership"] }).includes("site-document:leadership"));
});

interface QueryResult {
  data: unknown;
  error: { message: string; code?: string } | null;
}

class MemoryQuery implements AdminFilter {
  private op: "select" | "insert" | "update" | "delete" = "select";
  private modeSet = false;
  private filters: { column: string; value: unknown }[] = [];
  private sort: { column: string; ascending: boolean } | null = null;
  private payload: Record<string, unknown>[] = [];
  private patch: Record<string, unknown> = {};
  private readonly rows: Record<string, unknown>[];
  private readonly keys: string[];

  constructor(rows: Record<string, unknown>[], keys: string[]) {
    this.rows = rows;
    this.keys = keys;
  }

  select(): this {
    if (this.modeSet) return this;
    this.op = "select";
    this.modeSet = true;
    return this;
  }

  insert(values: Record<string, unknown> | Record<string, unknown>[]): this {
    this.op = "insert";
    this.modeSet = true;
    this.payload = (Array.isArray(values) ? values : [values]).map((row) => ({ ...row }));
    return this;
  }

  update(values: Record<string, unknown>): this {
    this.op = "update";
    this.modeSet = true;
    this.patch = { ...values };
    return this;
  }

  delete(): this {
    this.op = "delete";
    this.modeSet = true;
    return this;
  }

  eq(column: string, value: string | number | boolean | null): this {
    this.filters.push({ column, value });
    return this;
  }

  order(column: string, options?: { ascending?: boolean }): this {
    this.sort = { column, ascending: options?.ascending !== false };
    return this;
  }

  maybeSingle(): Promise<QueryResult> {
    return this.run(true);
  }

  then<TResult1 = QueryResult, TResult2 = never>(
    onfulfilled?: ((value: QueryResult) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return this.run(false).then(onfulfilled, onrejected);
  }

  private matches(row: Record<string, unknown>): boolean {
    return this.filters.every((filter) => row[filter.column] === filter.value);
  }

  private identity(row: Record<string, unknown>): string {
    return this.keys.map((key) => String(row[key])).join("\0");
  }

  private run(single: boolean): Promise<QueryResult> {
    if (this.op === "insert") {
      for (const row of this.payload) {
        if (this.rows.some((existing) => this.identity(existing) === this.identity(row))) {
          return Promise.resolve({ data: null, error: { message: "duplicate", code: "23505" } });
        }
      }
      const inserted = this.payload.map((row) => ({ ...row }));
      this.rows.push(...inserted);
      return Promise.resolve({ data: inserted, error: null });
    }

    let found = this.rows.filter((row) => this.matches(row));
    if (this.op === "select" && this.sort) {
      const sort = this.sort;
      found = [...found].sort((left, right) => {
        const a = left[sort.column];
        const b = right[sort.column];
        if (a === b) return 0;
        if (a === undefined || a === null) return 1;
        if (b === undefined || b === null) return -1;
        return a > b ? (sort.ascending ? 1 : -1) : sort.ascending ? -1 : 1;
      });
    }
    if (this.op === "update") {
      for (const row of found) Object.assign(row, this.patch);
    }
    if (this.op === "delete") {
      for (let index = this.rows.length - 1; index >= 0; index -= 1) {
        const row = this.rows[index];
        if (row && this.matches(row)) this.rows.splice(index, 1);
      }
    }
    if (single) {
      return Promise.resolve({ data: found[0] ?? null, error: found.length > 1 ? { message: "multiple" } : null });
    }
    return Promise.resolve({ data: found, error: null });
  }
}

function memoryDatabase(): ContentAdminDatabase & { rows(table: string): Record<string, unknown>[] } {
  const tables = new Map<string, { rows: Record<string, unknown>[]; keys: string[] }>();
  const keys: Record<string, string[]> = {
    events: ["id"],
    blog_posts: ["slug"],
    journal_entries: ["slug"],
    showcases: ["id"],
    gallery_items: ["collection_key", "sort_order"],
    site_documents: ["key"],
  };
  return {
    rows(table: string) {
      return tables.get(table)?.rows ?? [];
    },
    from(table: string): AdminTable {
      const existing = tables.get(table) ?? { rows: [], keys: keys[table] ?? ["id"] };
      tables.set(table, existing);
      const build = () => new MemoryQuery(existing.rows, existing.keys);
      return {
        select: () => build().select(),
        insert: (values) => build().insert(values),
        update: (values) => build().update(values),
        delete: () => build().delete(),
      };
    },
  };
}

test("the desk can create, edit, and delete every content record", async () => {
  const database = memoryDatabase();
  const store = createContentAdminStore(database);
  const event = buildEventWrite(form({
    id: "science-night",
    status: "draft",
    category: "Community",
    eventDate: "2027-03-02",
    title: "Science Night",
    timeDisplay: "6:00 PM",
    locationName: "Gym",
    descriptionShort: "Hands-on stations.",
    primaryImage: "/photos/events/science-night/main.jpg",
    galleryCollection: "event:science-night",
  }));
  const blog = buildBlogWrite(form({
    slug: "chapter-notes",
    status: "draft",
    publishedAt: "2026-08-01",
    title: "Notes",
    category: "Chapter News",
    author: "Ada",
    excerpt: "Hello.",
    coverImage: "/photos/blogs/notes.jpg",
    coverAlt: "Notes",
    "body.0.type": "heading",
    "body.0.text": "Hello",
  }));
  const journal = buildJournalWrite(form({
    slug: "soil-study",
    status: "draft",
    category: "Science Explained",
    publishedAt: "2026-09-01",
    title: "Soil Study",
    coverImageHref: "/journals/Soil%20Study/main.jpg",
    shortSummary: "One sentence.",
    longSummary: "Another sentence.",
    pdfHref: "/journals/Soil%20Study/info.pdf",
  }));
  const showcase = buildShowcaseWrite(form({
    id: "riley-chen",
    status: "draft",
    publishedAt: "2026-10-01",
    sortOrder: "4",
    name: "Riley",
    group: "Alumni",
    classYear: "2024",
    focus: "Chemistry",
    currentPath: "College",
    quote: "Keep going.",
    contribution: "Mentored members.",
    photo: "/photos/showcases/riley.jpg",
  }));
  const gallery = buildGalleryWrite(form({
    collectionKey: "event:science-night",
    sortOrder: "1",
    image: "/photos/events/science-night/one.jpg",
    label: "First",
    sublabel: "Night",
    aspect: "aspect-square",
  }));
  assert.equal(event.ok && blog.ok && journal.ok && showcase.ok && gallery.ok, true);
  if (!event.ok || !blog.ok || !journal.ok || !showcase.ok || !gallery.ok) return;

  await store.insertEvent(event.row);
  await store.insertBlog(blog.row);
  await store.insertJournal(journal.row);
  await store.insertShowcase(showcase.row);
  await store.insertGallery(gallery.row);
  await assert.rejects(() => store.insertEvent(event.row), ContentAdminError);

  const edited = buildEventWrite(form({
    status: "draft",
    category: "Fundraiser",
    eventDate: "2027-03-03",
    title: "Science Night Updated",
    timeDisplay: "7:00 PM",
    locationName: "Cafeteria",
    descriptionShort: "Updated description.",
    primaryImage: "/photos/events/science-night/main.jpg",
    galleryCollection: "event:science-night",
  }), "science-night");
  assert.equal(edited.ok, true);
  if (!edited.ok) return;
  await store.updateEvent("science-night", edited.row);
  const storedEvent = await store.getEvent("science-night");
  assert.equal(storedEvent?.ok, true);
  if (!storedEvent?.ok) return;
  assert.equal(storedEvent.record.event.title, "Science Night Updated");
  assert.equal(storedEvent.record.event.category, "Fundraiser");

  const moved = buildGalleryWrite(form({
    collectionKey: "event:science-night",
    sortOrder: "2",
    image: "/photos/events/science-night/one.jpg",
    label: "Second",
    sublabel: "Night",
    aspect: "aspect-square",
  }));
  assert.equal(moved.ok, true);
  if (!moved.ok) return;
  await store.updateGallery("event:science-night", 1, moved.row);
  assert.equal((await store.getGalleryItem("event:science-night", 1)), null);
  assert.equal((await store.getGalleryItem("event:science-night", 2))?.ok, true);

  const leaders = buildLeadershipWrite(form({
    "leadership.0.role": "President",
    "leadership.0.name": "Ada",
    "leadership.0.grade": "12",
    "leadership.0.image": "/photos/officers/ada.jpg",
    "leadership.1.role": "Secretary",
    "leadership.1.name": "Grace",
    "leadership.1.grade": "11",
    "leadership.1.image": "/photos/officers/grace.jpg",
  }));
  assert.equal(leaders.ok, true);
  if (!leaders.ok) return;
  await store.saveSiteDocument("leadership", leaders.row);
  const fewer = buildLeadershipWrite(form({
    "leadership.0.role": "President",
    "leadership.0.name": "Ada",
    "leadership.0.grade": "12",
    "leadership.0.image": "/photos/officers/ada.jpg",
  }));
  assert.equal(fewer.ok, true);
  if (!fewer.ok) return;
  await store.saveSiteDocument("leadership", fewer.row);
  const savedLeaders = await store.getSiteDocument("leadership");
  assert.equal(savedLeaders?.ok, true);
  if (!savedLeaders?.ok) return;
  assert.equal((savedLeaders.value as { name: string }[]).length, 1);
  assert.equal(database.rows("site_documents").length, 1);

  await store.deleteBlog("chapter-notes");
  await store.deleteJournal("soil-study");
  await store.deleteShowcase("riley-chen");
  await store.deleteEvent("science-night");
  assert.equal(database.rows("events").length, 0);
  assert.equal(database.rows("gallery_items").length, 0);
  assert.equal(database.rows("blog_posts").length, 0);
  assert.equal(database.rows("journal_entries").length, 0);
  assert.equal(database.rows("showcases").length, 0);
  assert.equal((await store.listBlogs()).length, 0);
});

test("public pages do not advertise the content desk", () => {
  assert.deepEqual(
    navigation.map((link) => link.href),
    ["/", "/events", "/blogs", "/journal", "/showcases", "/about", "/donate"]
  );
  const robotsSource = readFileSync("src/app/robots.ts", "utf8");
  assert.match(robotsSource, /allow:\s*"\/"/);
  assert.equal(robotsSource.includes("disallow"), false);
  for (const file of ["src/app/sitemap.ts", "src/app/robots.ts", "src/config/site.ts", "src/components/nav.tsx", "src/components/footer.tsx"]) {
    assert.equal(readFileSync(file, "utf8").includes("ADMIN_DASHBOARD_PATH"), false);
  }
});

test("browser components do not receive the service-role key", () => {
  const roots = ["src/components", "src/app"];
  const files: string[] = [];
  function walk(directory: string) {
    for (const entry of readdirSync(directory)) {
      const path = join(directory, entry);
      if (statSync(path).isDirectory()) walk(path);
      else if (path.endsWith(".ts") || path.endsWith(".tsx")) files.push(path);
    }
  }
  for (const root of roots) walk(root);
  for (const file of files) {
    const source = readFileSync(file, "utf8");
    if (!source.includes("use client")) continue;
    assert.equal(source.includes("SUPABASE_SERVICE_ROLE"), false, file);
    assert.equal(source.includes("service-role"), false, file);
    assert.equal(source.includes("getSupabaseServiceRoleClient"), false, file);
  }
});
