import type { ClubInfo } from "@/data/types";

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/blogs", label: "Blog" },
  { href: "/journal", label: "Journal" },
  { href: "/showcases", label: "Spotlights" },
  { href: "/about", label: "About" },
  { href: "/donate", label: "Support SNHS" },
] as const;

export const eventColors = {
  Outreach: { bg: "#fdf5f5", text: "#c8102e" },
  Internal: { bg: "#f9f9f9", text: "#555555" },
  Community: { bg: "#f0f4ff", text: "#3b5bdb" },
  Fundraiser: {
    bg: "oklch(0.95 0.06 82)",
    text: "oklch(0.45 0.12 82)",
  },
} satisfies ClubInfo["eventColors"];

/** Chapter supply wishlist hosted by Amazon (in-kind items, not on-site payments). */
export const amazonWishlistUrl =
  "https://www.amazon.com/hz/wishlist/ls/3LL4986QOWFJ4";
