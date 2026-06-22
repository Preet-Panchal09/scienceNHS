import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Trophy, Heart, Users, Calendar } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Science National Honor Society at Center Grove High School — our mission, leadership, achievements, and how to get involved.",
};

const leadership = [
  { role: "President", name: "Arjun Patel", grade: "12th" },
  { role: "Vice President", name: "Sophia Chen", grade: "12th" },
  { role: "Secretary", name: "Marcus Johnson", grade: "11th" },
  { role: "Treasurer", name: "Priya Ramaswamy", grade: "11th" },
  { role: "Outreach Coordinator", name: "Ethan Williams", grade: "12th" },
  { role: "Faculty Advisor", name: "Ms. Sarah Henderson", grade: "" },
];

const gallery = [
  { label: "Lab Night 2024", sublabel: "CGES Gymnasium", shade: "oklch(0.35 0.13 145)", aspect: "aspect-[16/9]" },
  { label: "STEM Fair Prep", sublabel: "March 2024", shade: "oklch(0.28 0.10 145)", aspect: "aspect-[3/4]" },
  { label: "Science Bowl", sublabel: "Regional — 2nd Place", shade: "oklch(0.22 0.07 145)", aspect: "aspect-square" },
  { label: "Elementary Outreach", sublabel: "White River Elementary", shade: "oklch(0.42 0.12 145)", aspect: "aspect-[16/9]" },
  { label: "Award Ceremony", sublabel: "Chapter of Excellence 2024", shade: "oklch(0.50 0.10 145)", aspect: "aspect-[3/4]" },
  { label: "Induction Night", sublabel: "23 new members — Fall 2024", shade: "oklch(0.30 0.09 145)", aspect: "aspect-square" },
];

const achievements = [
  { label: "State Chapter of Excellence Award", year: "2024" },
  { label: "District Science Competition Champions", year: "2023 · 2024" },
  { label: "500+ Community Service Hours Logged", year: "2023–24" },
  { label: "National Recognition — Third Consecutive Year", year: "2024" },
  { label: "STEM Outreach Partner: IPS School District", year: "Ongoing" },
];

const volunteerRoles = [
  {
    icon: Heart,
    role: "Lab Night Station Leader",
    desc: "Guide elementary students through hands-on experiments. Training and all materials provided by SNHS.",
    commitment: "4 hrs / event",
  },
  {
    icon: Users,
    role: "STEM Peer Tutor",
    desc: "Lead weekly tutoring sessions in biology, chemistry, or physics for students who need academic support.",
    commitment: "2 hrs / week",
  },
  {
    icon: Trophy,
    role: "Science Bowl Coach",
    desc: "Help prepare junior SNHS members for regional Science Bowl competition with organized practice sessions.",
    commitment: "Flexible",
  },
  {
    icon: Calendar,
    role: "Event Photographer",
    desc: "Document SNHS outreach events, competitions, and community activities for our records and website.",
    commitment: "Per event",
  },
];

export default function AboutPage() {
  return (
    <>
      <Nav />

      {/* ── HEADER ── */}
      <section className="border-b border-border bg-paper py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-4">About</p>
          <h1 className="display text-[2rem] sm:text-[2.6rem] lg:text-[3.2rem] text-ink mb-4 leading-[1.08] max-w-xl">
            Science National<br />Honor Society
          </h1>
          <p className="text-muted-foreground max-w-lg leading-relaxed">
            Chapter #1042 · Founded 2018 · Center Grove High School ·
            Greenwood, Indiana
          </p>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
            {/* Quick facts */}
            <div>
              <p className="eyebrow text-muted-foreground mb-6">Quick Facts</p>
              <div className="space-y-0">
                {[
                  { label: "Founded", value: "2018" },
                  { label: "Chapter", value: "#1042" },
                  { label: "Members", value: "85 Active" },
                  { label: "Meetings", value: "Tuesdays, 3:30 PM" },
                  { label: "Room", value: "Science Wing, 214" },
                  { label: "Faculty Advisor", value: "Ms. Sarah Henderson" },
                  { label: "National Body", value: "SNHS National" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  >
                    <span className="eyebrow text-[0.65rem] text-muted-foreground">
                      {row.label}
                    </span>
                    <span className="text-sm font-medium text-ink">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission text */}
            <div>
              <blockquote className="display text-[1.2rem] sm:text-[1.5rem] lg:text-[2rem] text-ink leading-[1.2] mb-8">
                "Every experiment we run, every student we tutor, every
                elementary school we visit — is part of a larger mission to
                make science accessible to all."
              </blockquote>
              <p className="text-muted-foreground leading-relaxed mb-5">
                The Science National Honor Society at Center Grove High School
                connects high-achieving science students with real-world
                opportunities to serve, lead, and inspire. Members participate
                in STEM outreach events at local elementary schools, coach
                science competition teams, and run peer tutoring programs for
                students who need support.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe scientific literacy is a community responsibility.
                Our chapter doesn&apos;t just recognize excellence — it puts
                that excellence to work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP ── */}
      <section className="py-20 bg-muted">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Team</p>
          <h2 className="display text-[1.9rem] text-ink mb-10">
            2024–25 Leadership
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {leadership.map((l) => (
              <div
                key={l.name}
                className="bg-white border border-border rounded-lg p-5"
              >
                <div
                  className="h-10 w-10 rounded-full flex items-center justify-center text-sm font-medium text-primary-foreground mb-4"
                  style={{ background: "oklch(0.35 0.13 145)" }}
                >
                  {l.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <p className="font-medium text-ink text-sm mb-0.5">{l.name}</p>
                <p className="eyebrow text-[0.62rem] text-muted-foreground mb-1">
                  {l.role}
                </p>
                {l.grade && (
                  <p className="text-xs text-muted-foreground">{l.grade} Year</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY ── */}
      <section className="py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Gallery</p>
          <h2 className="display text-[1.9rem] text-ink mb-10">
            Club in Action
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {gallery.map((item, i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-lg photo-hatch ${item.aspect}`}
                style={{ background: item.shade }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                  <p className="text-white text-xs font-medium leading-snug">
                    {item.label}
                  </p>
                  <p className="eyebrow text-white/50 text-[0.55rem] mt-0.5">
                    {item.sublabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section className="py-20 bg-muted border-b border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 items-start">
            <div>
              <p className="eyebrow text-muted-foreground mb-3">Recognition</p>
              <h2 className="display text-[1.9rem] text-ink">Achievements</h2>
            </div>
            <ul>
              {achievements.map((a, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between py-4 border-b border-border last:border-0 gap-4"
                >
                  <div className="flex items-center gap-3">
                    <Trophy className="h-4 w-4 text-gold shrink-0" />
                    <span className="text-sm font-medium text-ink">
                      {a.label}
                    </span>
                  </div>
                  <span className="eyebrow text-[0.62rem] text-muted-foreground shrink-0">
                    {a.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── VOLUNTEER ── */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="eyebrow text-muted-foreground mb-3">Get Involved</p>
          <h2 className="display text-[1.9rem] text-ink mb-3">
            Volunteer with SNHS
          </h2>
          <p className="text-muted-foreground text-sm mb-10 max-w-lg">
            All CGHS students are eligible to volunteer. We provide all
            training and materials — no science background required.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {volunteerRoles.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.role}
                  className="bg-white border border-border rounded-lg p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-green-ghost border border-green-pale">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="eyebrow text-[0.6rem] text-muted-foreground">
                      {v.commitment}
                    </span>
                  </div>
                  <h3 className="font-medium text-ink text-sm mb-2">{v.role}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <Link
            href="/events/lab-night#volunteer"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-medium transition-all hover:bg-green-deep"
          >
            Sign Up for Lab Night
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
