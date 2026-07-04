import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ArrowLeft, Calendar, MapPin, Clock, ChevronRight } from "lucide-react";
import Link from "next/link";
import { rawEvents } from "@/data/club-info";
import { PhotoCarousel } from "@/components/photo-carousel";
import { VolunteerForm } from "@/components/volunteer-form";

// Icon component map for dynamic icons
const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  FlaskConical: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 17V9a2 2 0 00-2-2V5a2 2 0 00-2-2H4a2 2 0 00-2 2v12a2 2 0 002 2h2a2 2 0 002-2v-2m4 2v-5a2 2 0 00-2-2v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v4a2 2 0 002 2h2a2 2 0 002-2v2m8-8v5a2 2 0 01-2 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4a2 2 0 012-2h2a2 2 0 012 2v2m-4-14V3a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2V5a2 2 0 012-2z" /></svg>,
  Zap: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  Layers: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>,
  Rocket: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.094 17.484c1.153-1.227 2.815-1.296 3.997-.193a3.388 3.388 0 013.733 3.685l-1.777 3.554a.5.5 0 00.61.791l3.11-.622a22.772 22.772 0 006.392 0l3.11.622a.5.5 0 00.611-.791l-1.777-3.554a3.365 3.365 0 013.733-3.685c1.182-1.103 2.844-1.034 3.997.193a.5.5 0 01.279.942c-1.449 1.567-4.18 3.334-7.022 3.334s-5.573-1.767-7.022-3.334a.5.5 0 01.28-.942z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  Cog: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  GraduationCap: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>,
  Building2: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  Heart: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
  ArrowLeft: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>,
  Calendar: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  MapPin: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  Clock: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  ChevronRight: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>,
  Users: () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const event = rawEvents.find((e) => e.id === id);

  if (!event) {
    return {
      title: "Event Not Found",
    };
  }

  return {
    title: `${event.name} | SNHS Events`,
    description: event.description,
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { id } = await params;
  const event = rawEvents.find((e) => e.id === id);

  if (!event) {
    notFound();
  }

  return (
    <>
      <Nav />

      {/* ── BREADCRUMB ── */}
      <div className="border-b border-border bg-paper">
        <div className="mx-auto max-w-7xl px-6 py-3 flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
          <Link href="/" className="hover:text-foreground transition-colors">
            ClubConnect
          </Link>
          <ChevronRight className="h-3 w-3" />
                    <Link href="/clubs" className="hover:text-foreground transition-colors">
                      Science NHS
                    </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">{event.name}</span>
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="relative h-screen w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: `url(${event.image})` }}
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 h-full flex flex-col justify-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors text-sm w-fit"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Link>
          <div className="max-w-3xl">
            {/* Status badge */}
            {event.statusBadge && (
              <div className="flex items-center gap-2 mb-6">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${event.statusBadge.color} text-xs font-medium`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${event.statusBadge.dotColor}`} />
                  {event.statusBadge.label}
                </span>
              </div>
            )}

            <p className="eyebrow text-white/80 mb-4">
              {event.type} Event · Science National Honor Society
            </p>
            <h1 className="display text-white text-[2.5rem] sm:text-[3.5rem] mb-4 leading-tight">
              {event.name}
            </h1>

            {/* Event meta */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 mb-8">
              {[
                { icon: Calendar, text: `${event.day} ${event.month} ${event.year}` },
                { icon: Clock, text: event.time },
                { icon: MapPin, text: event.location },
              ].map((item,index) => (
                <span key={index} className="flex items-center gap-2 text-white/90 text-sm">
                  <item.icon className="h-4 w-4 text-white/60 shrink-0" />
                  {item.text}
                </span>
              ))}
            </div>

            {event.volunteerForm && (
              <Link
                href="#volunteer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-white text-sm font-semibold transition-all duration-150 hover:bg-red-700"
              >
                Sign Up to Volunteer
                <ChevronRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </section>
      <div className="h-1 bg-primary" />

      {/* ── OVERVIEW ── */}
      <section className="py-20 lg:py-24 bg-white relative z-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 items-start">
            <div>
              <p className="eyebrow text-muted-foreground mb-5">Overview</p>
              <p className="display text-[1.8rem] text-ink leading-[1.2] mb-6">
                {event.purpose || "SNHS members host this event to foster a love for science and build community connections."}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-5">
                {event.details || event.description}
              </p>
            </div>

            {/* Timeline */}
                        {event.timeline && event.timeline.length > 0 && (() => {
                          const timeline = event.timeline!;
                          return (
                            <div>
                              <p className="eyebrow text-muted-foreground mb-5">Event Schedule</p>
                              <div className="space-y-0">
                                {timeline.map((t, i) => (
                                  <div key={i} className="flex gap-4 pb-5 last:pb-0 relative">
                                    {/* Vertical line */}
                                    {i < timeline.length - 1 && (
                                      <div className="absolute left-[3.25rem] top-5 bottom-0 w-px bg-border" />
                                    )}
                                    <p className="font-mono text-xs text-muted-foreground w-12 shrink-0 pt-0.5">
                                      {t.time.split(" ")[0]}
                                      <span className="block text-[0.55rem] text-muted-foreground/60">
                                        {t.time.split(" ")[1]}
                                      </span>
                                    </p>
                                    <div className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0 relative z-10" />
                                    <p className="text-sm text-ink leading-relaxed">{t.label}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })()}
          </div>
        </div>
      </section>

      {/* ── ACTIVITIES ── */}
      {(event.activities && event.activities.length > 0) && (
        <section className="py-20 bg-muted">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow text-muted-foreground mb-3">Experiments</p>
            <h2 className="display text-[1.9rem] text-ink mb-10">
              Hands-On Stations
            </h2>

            {/* Bento-style grid — varied sizes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {event.activities.map((act, i) => {
                const Icon = iconMap[act.icon] || (() => <svg className="h-5 w-5" />);
                const isWide = i === 0; // First card spans 2 columns on lg
                return (
                  <div
                    key={act.name}
                    className={`bg-white border border-border rounded-lg p-6 ${isWide ? "lg:col-span-2" : ""}`}
                  >
                    {/* Icon */}
                    <div
                      className="inline-flex items-center justify-center h-10 w-10 rounded-lg mb-5"
                      style={{ background: act.lightColor }}
                    >
                      <Icon className="h-5 w-5" style={{ color: act.textColor }} />
                    </div>

                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="font-serif text-[1.1rem] text-ink leading-snug">
                        {act.name}
                      </h3>
                      <span
                        className="eyebrow text-[0.58rem] px-2 py-0.5 rounded shrink-0 mt-0.5"
                        style={{
                          background: act.lightColor,
                          color: act.textColor,
                        }}
                      >
                        Grades {act.grades}
                      </span>
                    </div>

                    <p className="eyebrow text-[0.62rem] text-muted-foreground mb-3">
                      {act.concept}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {act.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── EDUCATIONAL GOALS ── */}
      {(event.goals && event.goals.length > 0) && (
        <section className="py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow text-muted-foreground mb-3">Purpose</p>
            <h2 className="display text-[1.9rem] text-ink mb-10">
              Educational Goals
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {event.goals.map((g) => {
                const Icon = iconMap[g.icon] || (() => <svg className="h-5 w-5" />);
                return (
                  <div key={g.title} className="relative pl-6 border-l-2 border-green-pale">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="h-4 w-4 text-primary" />
                      <h3 className="font-medium text-ink text-sm">{g.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {g.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── COMMUNITY IMPACT ── */}
      {(event.impact && event.impact.length > 0) && (
        <section className="py-20 bg-foreground">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow text-white/40 mb-3">Impact</p>
            <h2 className="display text-[1.9rem] text-white mb-12">
              By the Numbers
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {event.impact.map((item) => (
                <div key={item.label}>
                  <p
                    className="font-serif text-[2.8rem] text-primary leading-none mb-1.5"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {item.value}
                  </p>
                  <p className="text-white/80 text-sm font-medium mb-0.5">
                    {item.label}
                  </p>
                  <p className="eyebrow text-white/40 text-[0.6rem]">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── VOLUNTEER SIGNUP ── */}
      {event.volunteerForm && (
        <section id="volunteer" className="py-20 bg-muted">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20 items-start">
              {/* Left: info */}
              <div>
                <p className="eyebrow text-muted-foreground mb-3">Sign Up</p>
                <h2 className="display text-[1.9rem] text-ink mb-5">
                  Volunteer for<br />{event.name}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                  SNHS needs volunteers for this event. All current CGHS students are eligible
                  — no science background required. We provide all materials, training, and a
                  pre-event walkthrough.
                </p>

                <div className="space-y-4">
                  {[
                    {
                      title: "Training Provided",
                      desc: "Pre-event training session provided before the event.",
                    },
                    {
                      title: "All Materials Supplied",
                      desc: "SNHS provides every supply for your assigned station.",
                    },
                    {
                      title: "Service Hours",
                      desc: "Counts toward community service requirements.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4 p-4 bg-white rounded-lg border border-border">
                      <div className="h-5 w-5 rounded-full bg-green-ghost border border-green-pale flex items-center justify-center shrink-0 mt-0.5">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink mb-0.5">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: form */}
              <div className="bg-white border border-border rounded-lg p-5 sm:p-7 lg:p-8">
                <p className="font-medium text-ink mb-1">Register Your Interest</p>
                <p className="text-xs text-muted-foreground mb-6">
                  An SNHS officer will confirm your spot and station assignment.
                </p>
                <VolunteerForm />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── CONTENT (fallback for events without rich data) ── */}
      {!event.activities && !event.goals && !event.impact && !event.timeline && (
        <section className="py-16 lg:py-24 bg-white relative z-10">
          <div className="mx-auto max-w-3xl px-6">
            <div className="prose prose-ink max-w-none">
              <div className="mb-16">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  Why we do this
                </h2>
                <p className="text-2xl text-ink font-serif leading-relaxed">
                  {event.purpose}
                </p>
              </div>

              <div className="mb-16">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  What to expect
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {event.details}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-12 border-y border-border">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    Location
                  </h3>
                  <p className="text-ink font-medium">{event.location}</p>
                  <p className="text-sm text-muted-foreground">{event.address}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    Time & Date
                  </h3>
                  <p className="text-ink font-medium">{event.day} {event.month} {event.year}</p>
                  <p className="text-sm text-muted-foreground">{event.time}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── GALLERY ── */}
      <section className="py-16 lg:py-24 bg-paper">
        <div className="mb-12 px-6">
          <h2 className="display text-3xl text-ink text-center">Event Gallery</h2>
        </div>
        <PhotoCarousel slides={event.gallery || []} />
      </section>

      {/* ── BACK NAV ── */}
      <section className="py-12 border-t border-border bg-paper">
        <div className="mx-auto max-w-7xl px-6 flex flex-wrap gap-3">
          <Link
                      href="/clubs"
                      className="inline-flex items-center gap-2 h-9 px-4 rounded-md border border-border text-sm text-foreground transition-all hover:bg-muted"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back to SNHS
                    </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-md text-sm text-muted-foreground transition-all hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            ClubConnect Home
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
