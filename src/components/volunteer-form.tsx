"use client";

import { useState } from "react";
import { CheckCircle, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const stations = [
  "No Preference",
  "Slime Lab",
  "Elephant Toothpaste",
  "Density Towers",
  "Balloon Rockets",
  "Build a Catapult",
];

const grades = ["9th Grade", "10th Grade", "11th Grade", "12th Grade"];

export function VolunteerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    grade: "",
    station: "",
    experience: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-ghost mb-5">
          <CheckCircle className="h-6 w-6 text-primary" />
        </div>
        <h3 className="font-serif text-xl text-ink mb-2">
          Interest Registered
        </h3>
        <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
          Thank you, {form.name.split(" ")[0]}. An SNHS officer will follow up
          with event details and your station assignment closer to February 14th.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-1.5">
            Full Name
          </label>
          <Input
            required
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="bg-white"
          />
        </div>
        <div>
          <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-1.5">
            School Email
          </label>
          <Input
            required
            type="email"
            placeholder="you@centergrove.k12.in.us"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-1.5">
            Current Grade
          </label>
          <select
            required
            value={form.grade}
            onChange={(e) => setForm((f) => ({ ...f, grade: e.target.value }))}
            className={cn(
              "flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm",
              "focus:outline-none focus:ring-2 focus:ring-ring/50 transition-colors",
              "text-foreground"
            )}
          >
            <option value="" disabled>
              Select grade
            </option>
            {grades.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-1.5">
            Preferred Station
          </label>
          <select
            value={form.station}
            onChange={(e) =>
              setForm((f) => ({ ...f, station: e.target.value }))
            }
            className={cn(
              "flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm",
              "focus:outline-none focus:ring-2 focus:ring-ring/50 transition-colors",
              "text-foreground"
            )}
          >
            <option value="" disabled>
              Select station
            </option>
            {stations.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="eyebrow text-[0.65rem] text-muted-foreground block mb-1.5">
          Previous Volunteer Experience{" "}
          <span className="normal-case tracking-normal opacity-60">
            (optional)
          </span>
        </label>
        <Textarea
          placeholder="Any relevant experience — science demos, tutoring, working with kids..."
          rows={3}
          value={form.experience}
          onChange={(e) =>
            setForm((f) => ({ ...f, experience: e.target.value }))
          }
          className="bg-white resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto flex sm:inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold transition-all duration-150 hover:bg-red-700"
      >
        <Send className="h-4 w-4" />
        Register Interest
      </button>
    </form>
  );
}
