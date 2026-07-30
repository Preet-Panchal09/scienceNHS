// Event CMS
// =========
// Edit this file to add, update, publish, or hide events.
//
// Required for published events:
// - id: public URL slug. Keep it stable after the event is published.
// - title, category, date, time.display, location.name, descriptions.short, primaryImage.
// - status: use "draft" to keep incomplete events hidden from the site.
//
// Optional sections such as gallery, activities, highlights, impact, timeline,
// lessonsLearned, learningObjectives, skills, organizers, and relatedEventIds can
// be added or removed per event. Future sections can be added as new properties
// without changing the rest of the event record.
//
// Gallery image dimensions are generated from public/photos/events by
// scripts/generate-event-galleries.mjs, then attached here so each event remains
// the only content record the site consumes.

import { eventGalleries } from "./event-galleries";
import type { Event } from "./types";
export const events = [
  {
    id: "elementary-science-lab-night-24-25",
    title: "Elementary Science Lab Night",
    status: "published",
    category: "Outreach",
    schoolYear: "2024-25",
    featured: true,
    date: { month: "FEB", day: "27", year: 2025 },
    time: {
      display: "5:00 - 7:00 PM",
      start: "5:00 PM",
      end: "7:00 PM",
      duration: "3 hours",
    },
    location: {
      name: "Innovation Center",
      address: "2797 Trojan Ln, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "A hands-on STEM community outreach night hosted by SNHS featuring fingerprinting, bottle cap rockets, oil-water lava lamps, and additional engineering-themed activities.",
      summary:
        "Elementary Science Lab Night welcomed Center Grove elementary students to the Innovation Center for an engaging evening of interactive experiments and interactive challenges. Organized by the SNHS members, the event featured a diverse lineup of student-run stations—such as fingerprint forensics, bottle cap rockets, and oil-water lava lamps—alongside a variety of extra engineering-focused activities.",
      purpose:
        "To spark early curiosity and enthusiasm for science and engineering among elementary students through interactive experiments, while empowering SNHS members to lead impactful community outreach..",
      details:
        "Enjoy a variety of station activities led by CGHS Science National Honor Society members, where students can rotate through hands-on experiments and interactive challenges. Each station features a different science topic—encouraging curiosity, problem-solving, and discovery in a fun, engaging way designed for elementary students.",
    },
    primaryImage: "/photos/events/Elementary_Night-24-25/main.jpg",
    gallery: eventGalleries["Elementary_Night-24-25"],
    galleryCaption:
      "A closer look at the experiments, conversations, and student-led stations from the evening.",
    participants: ["Elementary students", "High school volunteers"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Welcomed more than 150 elementary students for an evening of hands-on science.",
      "Connected polymer science, chemical reactions, density, and engineering to everyday observations.",
      "Put SNHS members in charge of explaining concepts, managing materials, and guiding safe experiments.",
      "Gave younger students space to predict, test, observe, and ask questions at every station.",
    ],
    impact: [
      { value: "150+", label: "Students reached", sub: "Elementary learners" },
      { value: "4", label: "Science areas", sub: "Across every station" },
      { value: "3 hrs", label: "Hands-on learning", sub: "One community evening" },
    ],
    activities: [
      {
        icon: "FlaskConical",
        name: "Lava Lamps",
        concept: "Water Density",
        grades: "Elementary",
        description:
          "Students mixed colored water and oil, observed changes in a water bottle and connected the result to how water behaves.",
      },
      {
        icon: "Zap",
        name: "Balloon Fingerprinting",
        concept: "Forensics",
        grades: "Elementary",
        description:
          "Members helped students look for their enlarged fingerprints on a balloon after filling it up with air",
      },
      {
        icon: "Layers",
        name: "Pig Lungs",
        concept: "Anatomy",
        grades: "Elementary",
        description:
          "Participants get to blow up pig lungs and see how they inflate and deflate",
      },
      {
        icon: "Cog",
        name: "Engineering challenges",
        concept: "Design and iteration",
        grades: "Elementary",
        description:
          "Students get to experiment with an airplane simulator.",
      },
    ],
    learningObjectives: [
      "Practice making observations and explaining evidence.",
      "Recognize that science is collaborative, creative, and accessible.",
      "Build confidence asking questions and testing predictions.",
    ],
    skills: ["Science communication", "Mentoring", "Lab safety", "Team coordination"],
    timeline: [
      {
        label: "Planning",
        description: "Members selected age-appropriate experiments and prepared materials for each station.",
      },
      {
        label: "Setup",
        description: "The center became a working lab with clearly organized, supervised activity zones.",
      },
      {
        label: "Event",
        description: "Student rotated through demonstrations, builds, and guided experiments.",
      },
      {
        label: "Wrap-up",
        description:
          "Teams reset materials, cleaned stations, and reflected on the explanations that worked best.",
      },
    ],
    lessonsLearned: [
      "The clearest explanations begin with a question, not a lecture.",
      "Short, repeatable station instructions help volunteers spend more time talking with students.",
      "Hands-on moments are most memorable when students can predict the outcome first.",
    ],
    relatedEventIds: ["elementary-science-lab-night-25-26", "egg-drop-24-25"],
    ctaText:
      "Explore more student-led experiments, outreach nights, and moments of discovery from the chapter.",
  },
  {
    id: "elementary-science-lab-night-25-26",
    title: "Elementary Science Lab Night",
    status: "published",
    category: "Outreach",
    schoolYear: "2025-26",
    featured: true,
    date: { month: "FEB", day: "27", year: 2026 },
    time: {
      display: "5:00 - 7:00 PM",
      start: "5:00 PM",
      end: "7:00 PM",
      duration: "2 hours",
    },
    location: {
      name: "Center Grove Innovation Center",
      address: "52797 Trojan Ln, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "An expanded hands-on STEM outreach night hosted by SNHS, bringing in more students and an increased variety of overall activities, including fingerprinting, bottle cap rockets, oil-water lava lamps, and engineering-themed stations.",
      summary:
        "Building on the success of the previous year, the 2025–2026 Elementary Science Lab Night welcomed an even larger cohort of local students to the Center Grove Innovation Center. Organized by the Science National Honor Society (SNHS), the expanded evening featured an increased overall variety of student-run stations and interactive experiments—such as fingerprint forensics, bottle cap rockets, and oil-water lava lamps—alongside a broader selection of engineering-focused challenges.",
      purpose:
        "To expand community reach and spark early curiosity and enthusiasm for science and engineering among a larger group of elementary students through accessible, hands-on learning while empowering SNHS members through leadership and outreach.",
      details:
        "Enjoy a variety of station activities led by CGHS Science National Honor Society members, where students can rotate through hands-on experiments and interactive challenges. Each station features a different science topic—encouraging curiosity, problem-solving, and discovery in a fun, engaging way designed for elementary students.",
    },
    primaryImage: "/photos/events/Elementary_Night-25-26/main.jpg",
    gallery: eventGalleries["Elementary_Night-25-26"],
    galleryCaption:
      "A closer look at the experiments, conversations, and student-led stations from the evening.",
    participants: ["Elementary students", "SNHS High School Volunteers"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Welcomed more than 150 elementary students for an evening of hands-on science.",
      "Put SNHS members in charge of explaining concepts, managing materials, and guiding safe experiments.",
      "Gave younger students space to predict, test, observe, and ask questions at every station.",
    ],
    impact: [
      { value: "150+", label: "Students reached", sub: "Elementary learners" },
      { value: "4", label: "Science areas", sub: "Across every station" },
      { value: "3 hrs", label: "Hands-on learning", sub: "One community evening" },
    ],
    activities: [
      {
        icon: "FlaskConical",
        name: "Water Bottle Lava Lamp",
        concept: "Chemistry and Physics",
        grades: "Elementary",
        description:
          "Students mixed oil, water, and food coloring, observed changes in the water bottle, and were able to bring home their own lava lamp.",
      },
      {
        icon: "Zap",
        name: "Fingerprinting on balloons",
        concept: "Forensic Science",
        grades: "Elementary",
        description:
          "Members helped students to make fingerprints on balloons and taught them about types of patterns on fingers and such.",
      },
      {
        icon: "Layers",
        name: "Density towers",
        concept: "Density and prediction",
        grades: "Elementary",
        description:
          "Participants predicted how liquids and objects would layer, then compared the results with their ideas.",
      },
      {
        icon: "Cog",
        name: "Engineering challenges",
        concept: "Design and iteration",
        grades: "Elementary",
        description:
          "Short building challenges encouraged students to test a plan, notice failure points, and improve it.",
      },
    ],
    learningObjectives: [
      "Practice making observations and explaining evidence on a larger scale.",
      "Recognize that science is collaborative, creative, and accessible.",
      "Build confidence asking questions and testing predictions.",
    ],
    skills: ["Science communication", "Mentoring", "Lab safety", "Team coordination"],
    timeline: [
      {
        label: "Planning",
        description: "Members selected age-appropriate experiments and prepared materials for each station.",
      },
      {
        label: "Setup",
        description: "The gym became a working lab with clearly organized, supervised activity zones.",
      },
      {
        label: "Event",
        description: "Student groups rotated through demonstrations, builds, and guided experiments.",
      },
      {
        label: "Wrap-up",
        description:
          "Teams reset materials, cleaned stations, and reflected on the explanations that worked best.",
      },
    ],
    lessonsLearned: [
      "The clearest explanations begin with a question, not a lecture.",
      "Short, repeatable station instructions help volunteers spend more time talking with students.",
      "Hands-on moments are most memorable when students can predict the outcome first.",
    ],
    relatedEventIds: ["elementary-science-lab-night-24-25", "egg-drop-25-26"],
    ctaText:
      "Explore more student-led experiments, outreach nights, and moments of discovery from the chapter.",
  },
  {
    id: "earth-day-cleaning-25-26",
    title: "Earth Day Cleaning",
    status: "published",
    category: "Community",
    schoolYear: "2025-26",
    featured: false,
    date: { month: "APR", day: "22", year: 2026 },
    time: {
      display: "3:00 - 4:30 PM",
      start: "3:00 PM",
      end: "4:30 PM",
      duration: "1.5 hours",
    },
    location: {
      name: "Center Grove Campus",
      address: "2717 S Morgantown Road, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "An environmental cleanup event hosted by SNHS where members split into teams to collect trash across the Center Grove campus, including athletic fields, parking lots, and school perimeters..",
      summary:
        "For Earth Day in the 2025–2026 school year, members of the Science National Honor Society (SNHS) mobilized into teams for a focused, member-led cleanup to beautify the Center Grove campus. Volunteers fanned out across the grounds to pick up litter and clear debris from high-traffic and athletic areas, including the tennis courts, football practice fields, parking lots, baseball fields, and the entire outer perimeter of the school.",
      purpose:
        "To foster environmental stewardship, enhance the cleanliness of the school grounds, and bring society members together for a hands-on contribution to sustainability and community service.",
      details:
        "Enjoy a collaborative campus cleanup led by student volunteers split into teams to cover high-traffic areas across the Center Grove grounds. Participants work together to collect litter from athletic facilities, parking lots, and campus perimeters—encouraging teamwork, environmental responsibility, and community pride in a fun, impactful way designed for students.",
    },
    primaryImage: "/photos/events/Earth_Day_Cleaning-25-26/main.jpg",
    gallery: eventGalleries["Earth_Day_Cleaning-25-26"],
    galleryCaption:
      "A look at the teams, cleanup routes, and outdoor spaces Science NHS members served on Earth Day.",
    participants: ["Science NHS members"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Members worked in small teams to cover more of the campus efficiently.",
      "Cleanup routes focused on outdoor areas used regularly by students and visitors.",
      "The event connected environmental science with direct service to the school community.",
      "Students practiced taking responsibility for shared spaces through simple, visible action.",
    ],
    impact: [
      { value: "1", label: "Campus served", sub: "Shared outdoor spaces" },
      { value: "90 min", label: "Service window", sub: "After school cleanup" },
      { value: "4", label: "Team zones", sub: "Covered by members" },
    ],
    activities: [
      {
        icon: "Users",
        name: "Cleanup teams",
        concept: "Environmental stewardship",
        grades: "High school",
        description:
          "Members split into groups, followed assigned routes, and removed litter from common outdoor areas.",
      },
      {
        icon: "Layers",
        name: "Waste sorting",
        concept: "Resource awareness",
        grades: "High school",
        description:
          "Students identified materials that could be recycled or disposed of responsibly during the cleanup.",
      },
    ],
    learningObjectives: [
      "Help keep our school campus clean and litter-free.",
      "Work together in teams to tackle a shared chore.",
      "Take pride in caring for our environment.",
    ],
    skills: ["Teamwork", "Environmental stewardship", "Community service", "Logistics"],
    timeline: [
      {
        label: "Briefing",
        description: "Members reviewed safety expectations, cleanup areas, and supplies.",
      },
      {
        label: "Cleanup",
        description: "Teams worked through assigned campus zones and collected visible litter.",
      },
      {
        label: "Wrap-up",
        description: "Groups returned supplies, disposed of collected materials, and reset the area.",
      },
    ],
    lessonsLearned: [
      "Small groups can make a visible difference when each team has a clear route.",
      "Outdoor service works best when supplies and disposal points are planned in advance.",
      "Environmental action feels more meaningful when students can see the immediate result.",
    ],
    relatedEventIds: ["earth-day-planting-24-25", "fall-fest-table-25-26"],
    ctaText:
      "Explore more Science NHS service projects that connect science, stewardship, and community care.",
  },
  {
    id: "earth-day-planting-24-25",
    title: "Earth Day Planting",
    status: "published",
    category: "Community",
    schoolYear: "2024-25",
    featured: false,
    date: { month: "APR", day: "22", year: 2025 },
    time: {
      display: "3:00 - 4:30 PM",
      start: "3:00 PM",
      end: "4:30 PM",
      duration: "1.5 hours",
    },
    location: {
      name: "Center Grove Campus",
      address: "2717 S Morgantown Road, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "Members celebrated Earth Day by planting around campus and caring for outdoor spaces that support a healthier, more welcoming school environment.",
      summary:
        "A hands-on planting project where Science NHS members used service to support campus sustainability.",
      purpose:
        "To give members a practical way to connect environmental science with campus improvement and long-term care for shared outdoor spaces.",
      details:
        "Students prepared planting areas, placed new plants, watered them in, and discussed how small habitat improvements support pollinators, soil health, and school pride.",
    },
    primaryImage: "/photos/events/Earth_Day_Planting-24-25/main.jpg",
    gallery: eventGalleries["Earth_Day_Planting-24-25"],
    galleryCaption:
      "Scenes from the planting work, outdoor preparation, and Earth Day service around campus.",
    participants: ["Science NHS members"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Members prepared outdoor areas and added plants to improve shared campus spaces.",
      "The project linked Earth Day to a visible, lasting improvement at school.",
      "Students practiced care routines that help new plantings survive beyond the event.",
      "The work encouraged members to think about pollinators, soil, and local habitat health.",
    ],
    impact: [
      { value: "1", label: "Campus project", sub: "Earth Day planting" },
      { value: "4", label: "Planting areas", sub: "Prepared by members" },
      { value: "1.5 hrs", label: "Hands-on service", sub: "After school" },
    ],
    activities: [
      {
        icon: "Layers",
        name: "Site preparation",
        concept: "Soil and habitat care",
        grades: "High school",
        description:
          "Members cleared and prepared planting areas so new plants had room and support to establish.",
      },
      {
        icon: "HeartHandshake",
        name: "Planting and watering",
        concept: "Sustainable service",
        grades: "High school",
        description:
          "Students placed plants, watered them in, and learned why follow-up care matters after planting.",
      },
    ],
    learningObjectives: [
      "Understand how planting projects can support campus sustainability.",
      "Practice service skills connected to environmental care.",
      "Recognize the importance of preparation and follow-up in habitat projects.",
    ],
    skills: ["Environmental care", "Teamwork", "Campus service"],
    timeline: [
      {
        label: "Plan",
        description: "Members identified planting areas and gathered basic supplies.",
      },
      {
        label: "Prepare",
        description: "Teams cleared the area and arranged plants before placing them.",
      },
      {
        label: "Plant",
        description: "Students planted, watered, and cleaned up the outdoor spaces.",
      },
    ],
    lessonsLearned: [
      "Planting projects depend on good preparation before anyone starts digging.",
      "Sustainability work is strongest when students plan for care after the event.",
      "A small campus project can make environmental service feel concrete.",
    ],
    relatedEventIds: ["earth-day-cleaning-25-26", "fall-fest-table-25-26"],
    ctaText:
      "Explore more projects where Science NHS members turn environmental ideas into service.",
  },
  {
    id: "egg-drop-24-25",
    title: "Science NHS Egg Drop",
    status: "published",
    category: "Community",
    schoolYear: "2024-25",
    featured: false,
    date: { month: "Sep", day: "25", year: 2024 },
    time: {
      display: "3:00 PM",
      start: "3:00 PM",
    },
    location: {
      name: "Room 131 and Band Tower",
      address: "2717 S Morgantown Road, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "An engineering challenge hosted by SNHS where members designed protective contraptions for eggs and tested them by dropping them from the band tower.",
      summary:
        "During the 2024–2025 school year, members of the Science National Honor Society (SNHS) put their physics and engineering skills to the test in an annual egg drop challenge. Participants engineered and built custom protective contraptions designed to withstand high-impact falls, gathering at the band tower to put their designs to the ultimate test.",
      purpose:
        "To foster collaborative problem-solving, applied physics knowledge, and creative engineering among society members through an exciting, high-stakes egg survival challenge.",
      details:
        "Enjoy a collaborative engineering challenge led by CGHS Science National Honor Society members, where students work in teams to design, build, and test protective contraptions for a high-stakes egg drop from the band tower. Each design tackles physics and mechanics concepts to keep the egg safe—encouraging teamwork, innovation, problem-solving, and discovery in a fun, engaging way designed for members.",
    },
    primaryImage: "/photos/events/Egg_Drop-24-25/3.jpg",
    gallery: eventGalleries["Egg_Drop-24-25"],
    galleryCaption:
      "A record of the builds, team decisions, and tower-drop tests from the engineering challenge.",
    participants: ["High school students"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Teams designed protective devices with limited time and materials.",
      "Every build was tested from the band tower so design choices produced immediate evidence.",
      "Students connected structure, cushioning, force, and impact to a visible result.",
      "The event gave members a low-stakes way to practice engineering design and iteration.",
    ],
    statistics: [
      { value: "3", label: "Tower levels", sub: "Progressively harder drops" },
      { value: "1", label: "Protected payload", sub: "Each team's egg" },
      { value: "1", label: "Design cycle", sub: "Build, test, explain" },
    ],
    activities: [
      {
        icon: "Cog",
        name: "Protective device design",
        concept: "Engineering constraints",
        grades: "High school",
        description:
          "Teams chose how to combine limited materials into a structure that could absorb impact and protect the egg.",
      },
      {
        icon: "Rocket",
        name: "Band tower testing",
        concept: "Forces and impact",
        grades: "High school",
        description:
          "Students tested designs from increasing heights and used the results to explain what worked.",
      },
    ],
    learningObjectives: [
      "Use basic physics to build a safe egg holder.",
      "Test out ideas and fix them when they break",
      "Work as a team to solve an engineering problem.",
    ],
    skills: ["Engineering design", "Teamwork", "Critical thinking", "Applied physics"],
    timeline: [
      {
        label: "Rules",
        description: "Teams reviewed the materials, time limit, and success criteria.",
      },
      {
        label: "Build",
        description: "Students designed and assembled protective devices around their eggs.",
      },
      {
        label: "Test",
        description: "Each design was dropped from the tower and evaluated by the result.",
      },
      {
        label: "Reflect",
        description: "Teams compared design choices and discussed the physics behind successful builds.",
      },
    ],
    lessonsLearned: [
      "Clear design priorities help teams avoid wasting time during a short build.",
      "A stable structure and a cushioning strategy need to work together.",
      "The best explanations connect the test result back to a specific design choice.",
    ],
    relatedEventIds: ["egg-drop-25-26", "elementary-science-lab-night-24-25"],
    ctaText:
      "Explore more Science NHS events where students test ideas through hands-on design.",
  },
  {
    id: "egg-drop-25-26",
    title: "Science NHS Egg Drop",
    status: "published",
    category: "Community",
    schoolYear: "2025-26",
    featured: false,
    date: { month: "Sep", day: "25", year: 2025 },
    time: {
      display: "3:00 PM",
      start: "3:00 PM",
    },
    location: {
      name: "Room 131 and Band Tower",
      address: "2717 S Morgantown Road, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "An egg drop engineering challenge hosted by SNHS where members worked in teams to build protective contraptions and test them from the band tower.",
      summary:
        "During the 2025–2026 school year, members of the Science National Honor Society (SNHS) teamed up to build contraptions that would keep an egg safe from a high fall. Working together to design and test their ideas, members brought their projects to the band tower to see whose egg would survive the drop..",
      purpose:
        "To give members a chance to work together, use physics and engineering skills, and have fun building and testing their designs.",
      details:
        "Enjoy a collaborative engineering challenge led by CGHS Science National Honor Society members, where students work in teams to design, build, and test protective contraptions for a high-stakes egg drop from the band tower. Each design tackles physics and mechanics concepts to keep the egg safe—encouraging teamwork, innovation, problem-solving, and discovery in a fun, engaging way designed for members.",
    },
    primaryImage: "/photos/events/Egg_Drop-25-26/main.jpg",
    gallery: eventGalleries["Egg_Drop-25-26"],
    galleryCaption:
      "From first sketches to the final tower test, see how teams built, adjusted, and put their ideas on the line.",
    participants: ["High school students"],
    highlights: [
      "Teams designed under real constraints: limited time, limited materials, and one fragile payload.",
      "Every prototype was tested from the school band tower, with higher levels increasing the difficulty.",
      "Students applied force, impact, structure, and energy-transfer concepts to a visible outcome.",
      "The winning design protected its egg through the highest successful drop.",
    ],
    statistics: [
      { value: "3", label: "Tower levels", sub: "Increasing challenge" },
      { value: "1", label: "Shared goal", sub: "Protect the egg" },
      { value: "1", label: "Final test", sub: "Designs under pressure" },
    ],
    activities: [
      {
        icon: "Cog",
        name: "Constraint-based prototyping",
        concept: "Engineering design",
        grades: "High school",
        description:
          "Teams chose how to distribute a limited set of materials around the egg, balancing cushioning and structure.",
      },
      {
        icon: "Rocket",
        name: "Tower drop testing",
        concept: "Forces and impact",
        grades: "High school",
        description:
          "Each device moved through increasingly difficult drops, turning design choices into immediate evidence.",
      },
    ],
    learningObjectives: [
      "Build better designs based on past tests.",
      "Problem-solve together to absorb shock.",
      "Have fun testing physics in the real world.",
    ],
    skills: ["Engineering design", "Teamwork", "Prototyping", "Analytical reasoning"],
    timeline: [
      {
        label: "Brief",
        description: "Teams received the rules, available materials, time limit, and success criteria.",
      },
      {
        label: "Build",
        description: "Students sketched, assembled, and refined a protective structure around the egg.",
      },
      {
        label: "Drop",
        description: "Devices were tested from progressively higher levels of the band tower.",
      },
      {
        label: "Review",
        description: "Teams compared results and connected the strongest designs to the physics behind them.",
      },
    ],
    lessonsLearned: [
      "A simple structure with a clear purpose can outperform a complicated one.",
      "Teams make stronger choices when they agree on the main failure risk before building.",
      "Testing makes abstract ideas about force and impact immediate and memorable.",
    ],
    relatedEventIds: ["egg-drop-24-25", "elementary-science-lab-night-25-26"],
    ctaText:
      "Explore more hands-on challenges where Science NHS members put ideas to the test.",
  },
  {
    id: "icecream-day-24-25",
    title: "Ice Cream Day",
    status: "published",
    category: "Internal",
    schoolYear: "2024-25",
    featured: false,
    date: { month: "MAY", day: "9", year: 2025 },
    time: {
      display: "3:00 - 4:00 PM",
      start: "3:00 PM",
      end: "4:00 PM",
      duration: "1 hour",
    },
    location: {
      name: "Room 131",
      address: "2717 S Morgantown Road, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "Members closed out the school year with an ice cream social that gave the chapter time to celebrate service, welcome reflection, and recognize the people behind the year's events.",
      summary:
        "A relaxed member gathering built around appreciation, reflection, and chapter community.",
      purpose:
        "To give members a low-pressure space to celebrate the year, strengthen relationships, and reflect on the outreach and service work completed by the chapter.",
      details:
        "Students gathered after school for ice cream, conversation, and informal reflection. The meeting helped members celebrate shared work while building momentum for future Science NHS activities.",
    },
    primaryImage: "/photos/events/IceCream_Day-24-25/main.jpg",
    gallery: eventGalleries["IceCream_Day-24-25"],
    galleryCaption:
      "A quiet chapter moment focused on celebration, conversation, and closing the year together.",
    participants: ["Science NHS members"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Members celebrated a year of outreach, service, and hands-on science activities.",
      "The gathering created space for informal reflection after a busy chapter calendar.",
      "Students strengthened chapter community outside of a formal service event.",
      "The event helped recognize the effort members put into planning and volunteering.",
    ],
    statistics: [
      { value: "1", label: "Chapter gathering", sub: "End-of-year celebration" },
      { value: "1 hr", label: "Community time", sub: "After school" },
      { value: "4", label: "Shared themes", sub: "Service, science, reflection, appreciation" },
    ],
    activities: [
      {
        icon: "Users",
        name: "Member social",
        concept: "Chapter community",
        grades: "High school",
        description:
          "Members spent time together outside of a formal event role, building stronger connections across the chapter.",
      },
      {
        icon: "GraduationCap",
        name: "Year reflection",
        concept: "Leadership growth",
        grades: "High school",
        description:
          "Students looked back on the events they supported and the skills they developed through service.",
      },
    ],
    learningObjectives: [
      "Recognize the value of reflection after sustained service work.",
      "Build chapter community through informal connection.",
      "Celebrate member contributions to Science NHS events.",
    ],
    skills: ["Reflection", "Community building", "Leadership appreciation"],
    timeline: [
      {
        label: "Gather",
        description: "Members met after school and shared refreshments.",
      },
      {
        label: "Reflect",
        description: "Students talked about favorite events and lessons from the year.",
      },
      {
        label: "Close",
        description: "The chapter wrapped up with appreciation for member service.",
      },
    ],
    lessonsLearned: [
      "Celebration helps students see service as something shared, not just scheduled.",
      "Informal gatherings can strengthen teamwork for future events.",
      "Reflection makes the impact of a full year easier to remember.",
    ],
    relatedEventIds: ["speaker-panel-24-25", "egg-drop-24-25"],
    ctaText:
      "Explore more Science NHS moments that build community inside the chapter.",
  },
  {
    id: "speaker-panel-24-25",
    title: "Speaker Panel",
    status: "published",
    category: "Community",
    schoolYear: "2024-25",
    featured: false,
    date: { month: "OCT", day: "20", year: 2025 },
    time: {
      display: "3:00 - 4:00 PM",
      start: "3:00 PM",
      end: "4:00 PM",
      duration: "1 hour",
    },
    location: {
      name: "Innovation Center",
      address: "2797 Trojan Lane, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "A career speaker panel hosted by SNHS featuring professionals in surgery, chemistry, analytics research, and engineering.",
      summary:
        "The Science National Honor Society (SNHS) hosted a speaker panel that brought in professionals from various STEM fields to share their experiences with students. The panel featured a surgical oncologist, a chemistry professor, a director of analytical research, a software engineer, and a lead engineer who discussed their careers and answered questions.",
      purpose:
        "To help students learn about different STEM career paths and hear firsthand advice from working professionals in science and technology fields.",
      details:
        "Enjoy an interactive speaker panel led by CGHS Science National Honor Society members, where students can listen to professionals share insights from their careers. Each speaker brings a different background—encouraging curiosity, learning, and future career exploration in a fun, engaging way designed for students.",
    },
    primaryImage: "/photos/events/Speaker_Panel-24-25/main.jpg",
    gallery: eventGalleries["Speaker_Panel-24-25"],
    galleryCaption:
      "A record of the panel conversation, student questions, and career-focused chapter learning.",
    participants: ["Science NHS members", "Guest speakers"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Students heard directly from guests with science-related experience.",
      "The panel connected classroom science to college and career decisions.",
      "Members asked questions about preparation, challenges, and opportunities in STEM.",
      "The event helped students imagine multiple possible science pathways.",
    ],
    impact: [
      { value: "1", label: "Panel discussion", sub: "Career-focused chapter event" },
      { value: "1 hr", label: "Conversation", sub: "Questions and speaker insights" },
      { value: "3", label: "STEM themes", sub: "Academics, careers, service" },
    ],
    activities: [
      {
        icon: "Users",
        name: "Panel conversation",
        concept: "STEM pathways",
        grades: "High school",
        description:
          "Guests shared experiences and helped students connect scientific interests to future opportunities.",
      },
      {
        icon: "GraduationCap",
        name: "Student Q&A",
        concept: "Career readiness",
        grades: "High school",
        description:
          "Members asked questions about preparation, decision-making, and what science work looks like beyond school.",
      },
    ],
    learningObjectives: [
      "Identify different ways science can connect to future study and work.",
      "Practice asking thoughtful questions in a professional setting.",
      "Reflect on personal interests within STEM pathways.",
    ],
    skills: ["Professional communication", "Career exploration", "Active listening"],
    timeline: [
      {
        label: "Welcome",
        description: "Members and speakers were introduced and the panel focus was framed.",
      },
      {
        label: "Discussion",
        description: "Panelists shared experiences and answered prepared questions.",
      },
      {
        label: "Q&A",
        description: "Students asked follow-up questions and connected the discussion to their goals.",
      },
    ],
    lessonsLearned: [
      "Students benefit from hearing more than one possible STEM path.",
      "Prepared questions make panel conversations more useful.",
      "Career events are strongest when students can connect advice to choices they face now.",
    ],
    relatedEventIds: ["middle-night-25-26", "icecream-day-24-25"],
    ctaText:
      "Explore more Science NHS events that connect students with science beyond the classroom.",
  },
  {
    id: "fall-fest-table-25-26",
    title: "Fall Fest Table",
    status: "published",
    category: "Community",
    schoolYear: "2025-26",
    featured: false,
    date: { month: "OCT", day: "3", year: 2025 },
    time: {
      display: "9:00 - 12:00 PM",
      start: "9:00 AM",
      end: "12:00 PM",
      duration: "3 hours",
    },
    location: {
      name: "Center Grove Fall Fest",
      address: "2717 S Morgantown Road, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "Science NHS participated in a Fall Fest table with approachable science activities, member conversations, and a friendly presence for families exploring school clubs and community groups.",
      summary:
        "A community table where members made Science NHS visible, welcoming, and hands-on.",
      purpose:
        "To represent Science NHS at a community event, connect with families, and show that science outreach can be friendly, interactive, and student-led.",
      details:
        "Members set up a table, welcomed visitors, shared information about the chapter, and offered simple activities or conversations that helped families engage with science in a casual setting.",
    },
    primaryImage: "/photos/events/Fall_Fest_Table-25-26/main.JPG",
    gallery: eventGalleries["Fall_Fest_Table-25-26"],
    galleryCaption:
      "A look at the table setup, student volunteers, and family interactions from Fall Fest.",
    participants: ["Community families", "Science NHS members"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Members represented Science NHS at a larger community event.",
      "The table gave families a friendly way to learn about the chapter.",
      "Student volunteers practiced outreach in a busy, informal environment.",
      "The event helped make science visible outside a traditional classroom setting.",
    ],
    impact: [
      { value: "3 hrs", label: "Community presence", sub: "Fall Fest table" },
      { value: "1", label: "Outreach station", sub: "Student-led" },
      { value: "2", label: "Audience groups", sub: "Families and students" },
    ],
    activities: [
      {
        icon: "Users",
        name: "Community table",
        concept: "Public outreach",
        grades: "All ages",
        description:
          "Members greeted visitors, answered questions, and shared what Science NHS does throughout the year.",
      },
      {
        icon: "FlaskConical",
        name: "Simple science engagement",
        concept: "Accessible science",
        grades: "All ages",
        description:
          "Volunteers used approachable demonstrations or conversation prompts to invite families into science.",
      },
    ],
    learningObjectives: [
      "Practice welcoming public-facing communication.",
      "Represent the chapter clearly and professionally.",
      "Connect science outreach to a broader community event.",
    ],
    skills: ["Outreach", "Public communication", "Team staffing"],
    timeline: [
      {
        label: "Setup",
        description: "Members prepared the table, materials, and welcome area.",
      },
      {
        label: "Festival",
        description: "Volunteers staffed the table and interacted with families.",
      },
      {
        label: "Cleanup",
        description: "Students packed up materials and reset the space.",
      },
    ],
    lessonsLearned: [
      "A clear table setup helps visitors understand the chapter quickly.",
      "Short explanations work best in a busy community setting.",
      "Outreach can be effective even when interactions are brief.",
    ],
    relatedEventIds: ["earth-day-cleaning-25-26", "middle-night-25-26"],
    ctaText:
      "Explore more community-facing events where Science NHS members bring science into public spaces.",
  },
  {
    id: "morning-meetings-graham-cracker-houses-25-26",
    title: "Morning Meetings: Graham Cracker Houses",
    status: "published",
    category: "Internal",
    schoolYear: "2025-26",
    featured: false,
    date: { month: "DEC", day: "10", year: 2025 },
    time: {
      display: "7:30 - 8:00 AM",
      start: "7:30 AM",
      end: "8:00 AM",
      duration: "45 minutes",
    },
    location: {
      name: "Room 552",
      address: "2717 S Morgantown Road, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "Members used a morning meeting to build graham cracker houses, mixing creativity, structure, and chapter community into a short engineering-style challenge.",
      summary:
        "A playful morning build that turned a chapter meeting into a quick design challenge.",
      purpose:
        "To strengthen chapter community while giving members a light, hands-on way to practice planning, structure, and iteration before the school day.",
      details:
        "Students worked with simple materials to build graham cracker houses, balancing creativity with structural stability. The activity encouraged collaboration, quick decisions, and a relaxed chapter atmosphere.",
    },
    primaryImage: "/photos/events/Morning_Meetings-Graham-Cracker-Houses-25-26/main.jpg",
    gallery: eventGalleries["Morning_Meetings-Graham-Cracker-Houses-25-26"],
    galleryCaption:
      "A photo record of the morning build, member teams, and graham cracker structures.",
    participants: ["Science NHS members"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Members turned a morning meeting into a creative build challenge.",
      "Teams balanced structure, design, and limited time.",
      "The activity gave students a relaxed way to collaborate before school.",
      "The meeting connected engineering habits with a seasonal chapter tradition.",
    ],
    statistics: [
      { value: "45 min", label: "Build window", sub: "Before school" },
      { value: "1", label: "Design challenge", sub: "Graham cracker houses" },
      { value: "3", label: "Core skills", sub: "Plan, build, iterate" },
    ],
    activities: [
      {
        icon: "Wrench",
        name: "Structure build",
        concept: "Stability and design",
        grades: "High school",
        description:
          "Members assembled graham cracker houses and adjusted their designs as materials shifted or structures failed.",
      },
      {
        icon: "Users",
        name: "Team collaboration",
        concept: "Creative problem-solving",
        grades: "High school",
        description:
          "Small groups made quick decisions, divided tasks, and helped each other improve their builds.",
      },
    ],
    learningObjectives: [
      "Practice quick design decisions under time constraints.",
      "Use simple materials to think about stability and structure.",
      "Build chapter community through a shared creative activity.",
    ],
    skills: ["Creativity", "Collaboration", "Structural thinking", "Iteration"],
    timeline: [
      {
        label: "Materials",
        description: "Members gathered supplies and formed small teams.",
      },
      {
        label: "Build",
        description: "Teams assembled and adjusted graham cracker houses.",
      },
      {
        label: "Share",
        description: "Members compared designs and cleaned up before class.",
      },
    ],
    lessonsLearned: [
      "Even playful builds reward planning before assembly starts.",
      "Simple materials make structure and balance easy to see.",
      "Short creative meetings can strengthen chapter participation.",
    ],
    relatedEventIds: ["pancake-day-25-26", "egg-drop-25-26"],
    ctaText:
      "Explore more chapter meetings where Science NHS members build community through hands-on work.",
  },
] satisfies Event[];
