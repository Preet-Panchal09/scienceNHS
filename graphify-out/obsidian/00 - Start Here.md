---
type: index
project: Science NHS Donor Platform
generated: 2026-08-09
tags:
  - graphify/index
  - project/overview
---

# Science NHS Donor Platform Brain

This vault maps the verified application architecture, content model, security controls, operating documentation, and public visual assets for the Science NHS Donor Platform.

## At a glance

- **796 graph nodes** and **1,214 relationships**
- **95 named communities** spanning application architecture, content, compliance, verification, resilience, events, and visual assets
- **No import cycles detected**
- **92% extracted relationships** and **8% inferred relationships**

Open [[graph.canvas]] for the visual community map.

## Architecture

- [[_COMMUNITY_Website Pages and Routing|Website Pages and Routing]]
- [[_COMMUNITY_Journal Content System|Journal Content System]]
- [[_COMMUNITY_Blog Content System|Blog Content System]]
- [[_COMMUNITY_Event Detail Experience|Event Detail Experience]]
- [[_COMMUNITY_Newsletter Delivery Pipeline|Newsletter Delivery Pipeline]]
- [[_COMMUNITY_Photo Gallery Experience|Photo Gallery Experience]]
- [[_COMMUNITY_Site Layout and Interactions|Site Layout and Interactions]]

## Security, resilience, and operations

- [[_COMMUNITY_Newsletter Signup Operations|Newsletter Signup Operations]]
- [[_COMMUNITY_Route Error Recovery|Route Error Recovery]]
- [[_COMMUNITY_Global Error Recovery|Global Error Recovery]]
- [[_COMMUNITY_Next.js Configuration|Next.js Configuration]]
- [[_COMMUNITY_Repository and Supabase Operations|Repository and Supabase Operations]]
- [[_COMMUNITY_Verification Pipeline|Verification Pipeline]]
- [[_COMMUNITY_Legal Review Checklist|Legal Review Checklist]]

## Governance and platform

- [[_COMMUNITY_Project Guidance and Compliance|Project Guidance and Compliance]]
- [[_COMMUNITY_Accessibility and Privacy Pages|Accessibility and Privacy Pages]]
- [[_COMMUNITY_Application Dependencies|Application Dependencies]]
- [[_COMMUNITY_TypeScript Build Configuration|TypeScript Build Configuration]]
- [[_COMMUNITY_Patched Next.js Project Rules|Patched Next.js Project Rules]]
- [[_COMMUNITY_Vercel Cron Configuration|Vercel Cron Configuration]]

## Core bridge nodes

- [[loadClubInfo]] — connects public pages, newsletter generation, and editable site content
- [[ImageWithSkeleton()]] — provides shared optimized image presentation across pages and galleries
- [[GalleryItem]] — joins gallery behavior to the event, home, about, and Journal content models
- [[loadPublishedEvents()]] — primary published-event loader
- [[loadPublishedBlogs()]] — primary published-blog loader
- [[loadPublishedJournalEntries()]] — primary published-Journal loader
- [[consumeRateLimit()]] — protects public newsletter signup attempts

## Good questions to explore

1. How does published content travel from Supabase validation into blog, event, and Journal pages?
2. Which shared loaders and image components affect the largest number of public experiences?
3. Where do newsletter signup defenses, Resend operations, and scheduled delivery meet?
4. How do route-level and global error recovery protect the public experience?
5. Which legal and data-ownership rules constrain future donation functionality?

## Reading the graph

- `EXTRACTED` relationships come directly from source structure or explicit documentation.
- `INFERRED` relationships connect strongly aligned concepts without a direct source-level link.
- Community notes beginning with `_COMMUNITY_` are the best navigation hubs.
- Every entity note includes its source file and neighboring concepts.
