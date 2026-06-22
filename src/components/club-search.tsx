"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Users, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const clubs = [
  {
    id: "snhs",
    name: "Science National Honor Society",
    category: "STEM",
    members: 85,
    description:
      "Promoting scientific excellence through community outreach and STEM education.",
    href: "/clubs/snhs",
    featured: true,
  },
  {
    id: "robotics",
    name: "Robotics Team",
    category: "STEM",
    members: 42,
    description:
      "Competing in FIRST Robotics while building engineering and teamwork skills.",
    href: "#",
  },
  {
    id: "deca",
    name: "DECA",
    category: "Business",
    members: 67,
    description:
      "Preparing future leaders in marketing, finance, hospitality, and management.",
    href: "#",
  },
  {
    id: "student-council",
    name: "Student Council",
    category: "Leadership",
    members: 28,
    description:
      "Representing the student body and organizing school-wide events and initiatives.",
    href: "#",
  },
  {
    id: "nhs",
    name: "National Honor Society",
    category: "Academic",
    members: 120,
    description:
      "Recognizing students who demonstrate outstanding scholarship, service, and character.",
    href: "#",
  },
  {
    id: "hosa",
    name: "HOSA",
    category: "Health Science",
    members: 55,
    description:
      "Future health professionals developing skills through competition and community service.",
    href: "#",
  },
  {
    id: "drama",
    name: "Drama Club",
    category: "Arts",
    members: 38,
    description:
      "Producing theatrical performances that bring stories to life for our school and community.",
    href: "#",
  },
  {
    id: "model-un",
    name: "Model United Nations",
    category: "Social Studies",
    members: 31,
    description:
      "Debating global issues through diplomatic simulation and public speaking.",
    href: "#",
  },
];

const categoryColors: Record<string, string> = {
  STEM: "bg-green-ghost text-green-dark border-green-pale",
  Business: "bg-amber-50 text-amber-800 border-amber-200",
  Leadership: "bg-blue-50 text-blue-800 border-blue-200",
  Academic: "bg-violet-50 text-violet-800 border-violet-200",
  "Health Science": "bg-rose-50 text-rose-800 border-rose-200",
  Arts: "bg-orange-50 text-orange-800 border-orange-200",
  "Social Studies": "bg-sky-50 text-sky-800 border-sky-200",
};

export function ClubSearch() {
  const [query, setQuery] = useState("");

  const filtered = clubs.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.category.toLowerCase().includes(query.toLowerCase()) ||
      c.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      {/* Search */}
      <div className="relative mb-8 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          type="search"
          placeholder="Search clubs, categories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 bg-white border-border"
        />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          <p className="font-serif text-lg">No clubs match &ldquo;{query}&rdquo;</p>
          <p className="text-sm mt-1">Try a different name or category</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((club) => (
            <Link
              key={club.id}
              href={club.href}
              className={cn(
                "group relative flex flex-col p-5 border rounded-lg bg-white hover:border-primary/40 hover:shadow-sm transition-all duration-200",
                club.featured && "border-primary/30 bg-green-ghost/30 lg:col-span-2"
              )}
            >
              {club.featured && (
                <p className="eyebrow text-[0.6rem] text-gold mb-3">
                  Featured Club
                </p>
              )}
              <div className="flex items-start justify-between gap-2 mb-3">
                <p
                  className={cn(
                    "font-medium text-ink leading-snug",
                    club.featured ? "text-[1rem]" : "text-sm"
                  )}
                >
                  {club.name}
                </p>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-150" />
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed flex-1 mb-4">
                {club.description}
              </p>
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "inline-flex items-center px-2 py-0.5 rounded text-[0.65rem] font-medium border",
                    categoryColors[club.category] ??
                      "bg-muted text-muted-foreground border-border"
                  )}
                >
                  {club.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="h-3 w-3" />
                  {club.members}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      <p className="mt-6 text-xs text-muted-foreground">
        Showing {filtered.length} of 40 clubs ·{" "}
        <span className="text-primary">Full directory coming Phase 2</span>
      </p>
    </div>
  );
}
