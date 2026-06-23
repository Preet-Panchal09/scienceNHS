import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Trophy, Heart, Users, Calendar } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Science National Honor Society at Center Grove High School — recognizing excellence in science and providing students with opportunities to lead, serve, and inspire.",
};

const leadership = [
  { role: "President", name: "Katie Nyguen", grade: "" },
  { role: "Vice President", name: "Marlow Brink", grade: "" },
  { role: "President Elect", name: "Brodie Webb", grade: "" },
  { role: "Secretary", name: "Preet Panchal", grade: "" },
  { role: "Treasurer", name: "Kanish Munjaal", grade: "" },
  { role: "Community Outreach Officer", name: "Alaina Tedrow", grade: "" },
];

const gallery = [
  { label: "Lab Night 2024", sublabel: "CGES Gymnasium", shade: "oklch(0.35 0.13 145)", aspect: "aspect-[16/9]" },
  { label: "Elementary Outreach", sublabel: "White River Elementary", shade: "oklch(0.42 0.12 145)", aspect: "aspect-[3/4]" },
  { label: "Peer Tutoring", sublabel: "Biology & Chemistry", shade: "oklch(0.22 0.07 145)", aspect: "aspect-square" },
  { label: "Outreach Prep", sublabel: "Station setup — March 2024", shade: "oklch(0.28 0.10 145)", aspect: "aspect-[16/9]" },
  { label: "Award Ceremony", sublabel: "Chapter of Excellence 2024", shade: "oklch(0.50 0.10 145)", aspect: "aspect-[3/4]" },
  { label: "Induction Night", sublabel: "23 new members — Fall 2024", shade: "oklch(0.30 0.09 145)", aspect: "aspect-square" },
];

const achievements = [
  { label: "State Chapter of Excellence Award", year: "2024" },
  { label: "500+ Community Service Hours Logged", year: "2023–24" },
  { label: "National Recognition — Third Consecutive Year", year: "2024" },
  { label: "STEM Outreach Partner: IPS School District", year: "Ongoing" },
];

const volunteerRoles = [
  {
    icon: Heart,
    role: "Outreach Event Volunteer",
    desc: "Help run science fairs, lab nights, and elementary or middle school outreach events. Training and all materials provided — no experience needed.",
    commitment: "Per event",
  },
  {
    icon: Users,
    role: "Science Peer Tutor",
    desc: "Tutor fellow CGHS students in biology, chemistry, or physics. SNHS members can also use tutoring sessions to get help in their own science courses.",
    commitment: "Flexible",
  },
  {
    icon: Calendar,
    role: "Community Service Helper",
    desc: "Participate in SNHS community service initiatives — Earth Day clean-ups, toy and hygiene drives, and other service opportunities throughout the year.",
    commitment: "Per event",
  },
  {
    icon: Trophy,
    role: "Activity & Event Organizer",
    desc: "Help plan and lead fun after-school science activities and monthly meetings. A great way to build leadership and event-planning skills.",
    commitment: "Flexible",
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
            Chapter #1042 · Founded 2024 · Center Grove High School ·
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
                  { label: "Founded", value: "2024" },
                  { label: "Chapter", value: "#1042" },
                  { label: "Members", value: "117 Active" },
                  { label: "Meetings", value: "Tuesdays, 7:30 AM" },
                  { label: "Room", value: "Science Wing, 214" },
                  { label: "Sponsor", value: "Ms. Alisha Milligan" },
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
                "A platform for students who are passionate about science to
                lead, serve, and share that passion with everyone around them."
              </blockquote>
              <p className="text-muted-foreground leading-relaxed mb-5">
                The Science National Honor Society recognizes and encourages
                excellence in science among high school students. At Center
                Grove, that means giving students who love science a real place
                to channel it — through outreach events, peer tutoring, guest
                speaker panels, community service, and after-school activities.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                SNHS at CGHS doesn&apos;t just celebrate academic achievement.
                It develops the leadership and collaboration skills members need
                to organize meaningful events and contribute to scientific
                education in our community.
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
            All CGHS students are welcome to get involved. SNHS provides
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
