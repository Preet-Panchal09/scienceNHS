# Science National Honor Society Website Brief

This file captures the working context for the Center Grove High School Science National Honor Society website. Use it as the project reference before making content, design, or feature decisions.

## Project Status

This is not a from-scratch project. There is already a functioning site. Future work should improve and align the existing site rather than replace it wholesale.

## Club And Site Name

- Full club name: Science National Honor Society.
- Short names: Science NHS, SNHS.
- Current site name: Science National Honor Society.
- School: Center Grove High School.

## Core Purpose

The site should show visitors:

1. Why Science NHS does what it does.
2. What Science NHS does.
3. Who Science NHS is.

If someone only visits one page, they should leave understanding why the club exists and what it does.

## Primary Audience

The site is for everyone, but the main current audience is adults who want to learn more about Science NHS, especially:

- Parents.
- Teachers.
- Administrators.
- Community members.
- Future donors, eventually.

Students are still an audience, but the current site should not feel like it is only for students.

## Desired Feeling

The site should make people feel that Science NHS is a community-oriented club that expands science knowledge, passion, curiosity, and service within the school and wider community.

The most important thing to protect is authenticity. The site should feel handmade, specific, and human, not like a generic AI-generated website.

## Club Identity

Science NHS has monthly morning meetings for members where information is presented about upcoming events.

The major focus is after-school and outreach events, including:

- Elementary school science nights.
- Middle school lab nights.
- Earth Day or school cleanup events.
- Internal member events such as egg drops and pancake labs.

What makes this chapter different from a normal science club is community impact. The club does not only run internal events; it also serves and engages the broader community.

Key values and themes:

- Curiosity.
- Passion for science.
- Service.
- Community outreach.
- Inspiring the next generation.

Long-term, the club should grow into a real piece of the community that encourages younger students to be passionate about science.

## Past Work And Impact

The club has already hosted many events. Important examples include:

- Science elementary school night.
- Middle school lab night.
- Egg drop.
- Other member and community science events.

The events currently being shown off are stored in the project data. The user referenced a `club-data.ts` file under a `rawEvents` object, but the current repo should be checked for the exact file name before editing event data. As of this brief, likely related files include `src/data/club-info.ts`, `src/data/event-galleries.ts`, `src/data/home-gallery.ts`, and `src/data/about-gallery.ts`.

Useful numbers to highlight later:

- Member count.
- Number of events hosted.
- Volunteer hours, if available later.
- Students or families reached, if available later.

Exact numbers are not available yet. Use easy-to-edit placeholders where needed.

Photos already exist in the project photos/public assets. Future visual work should use real club photos when possible, while respecting privacy rules.

## Future Work

Future events are expected, but exact plans are not available yet.

Science elementary school night is an important recurring event and should be treated as a major recurring program.

The site should be easy to update as new events and photos are added.

## Donations

Donations are a future goal, not the current primary function.

There is already a placeholder donation page. Do not add real donation behavior yet. It may be styled or aligned with the rest of the site, but it does not need functional donation processing now.

When donations are eventually implemented, they will primarily support community events such as elementary school science night.

Likely future donor audiences:

- Parents.
- Local businesses.
- Alumni.
- Community members.
- School families.

## Current Content Direction

No new pages are needed right now. The site already has pages the user generally likes.

No current content needs to be preserved exactly.

The individual event pages currently feel wrong, too generic, or not representative enough. They are a priority area for future improvement.

Current calls to action:

- Attend events.
- Learn more.

Future call to action:

- Donate, once real donation functionality exists.

## Tone And Visual Style

The site should feel:

- Scientific.
- Modern.
- Warm.
- Community-oriented.
- Authentic and specific to Center Grove Science NHS.

Avoid:

- Modern tech startup SaaS aesthetics.
- Generic AI website aesthetics.
- Vague gradient-heavy sections.
- Overly polished but empty marketing language.
- Content that could apply to any club at any school.

When doing UI work, use the `craft-ui` skill and run its TELLS pass. The design goal is intentional, human-crafted, and specific.

The site is already themed around Center Grove High School. If more brand alignment is needed, research Center Grove High School colors and themes, then apply them carefully.

## People And Governance

Officers are already included on the site.

The founder, Andra Veleta, should also be mentioned. They should ideally have their own subtle section on the About page.

Club sponsors:

- Ms. Alisha Milligan.
- Mrs. Amy Ho.

Contact information:

- The site should include contact information.
- Milligan's email is already on the site.
- Ho's email is `hoa@centergrove.k12.in.us`.

Privacy:

- Do not show photos with identifiable children.
- Photos from behind or without clear identifying faces are acceptable.

## Maintenance Needs

The site will be updated by the user, who has beginner-to-intermediate coding ability and may work with an LLM.

Maintenance should be simple. The current preferred pattern is data-driven updates, such as adding an event by creating a new entry in the raw events data.

Future changes should preserve or improve this easy-edit structure. Avoid designs that require the user to create new components or deeply modify app logic for ordinary content updates.

Updates will happen whenever new events or photos need to be added.

The site should eventually be easy for non-coders to update.

## Future Platform Direction

For now, the site is mostly a static showcase and informational site.

Eventually, it may become a more dynamic platform with:

- Donations.
- Event registration.
- Forms.
- More structured event management.

Do not prematurely build these systems unless explicitly requested.

## Success Criteria

The site is successful when people learn about Science NHS or learn about an event through the site.

The site should clearly communicate:

- Why the club does its work.
- What the club actually does.
- How it impacts the school and community.

## Implementation Guidance

- Keep content specific to Center Grove Science NHS.
- Use real photos and real event details where possible.
- Keep future updates data-driven and simple.
- Use placeholders only when the user has explicitly said exact numbers or plans are not available.
- Preserve authenticity over trendiness.
- Before editing routing, metadata, server components/actions, middleware, caching, config, or image optimization, read the patched Next.js docs in `node_modules/next/dist/docs/`.
- For CSS, Tailwind, JSX layout, component styling, lightboxes, animations, and pure React changes, the patched Next.js docs are not required.
