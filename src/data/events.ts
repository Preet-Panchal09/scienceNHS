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
    date: { month: "FEB", day: "14", year: 2025 },
    time: {
      display: "5:00 - 8:00 PM",
      start: "5:00 PM",
      end: "8:00 PM",
      duration: "3 hours",
    },
    location: {
      name: "CG Elementary Gymnasium",
      address: "5355 S Morgantown Rd, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "SNHS members transform the elementary school gymnasium into a working science lab - hosting 150+ elementary students through hands-on experiments in polymer science, chemical reactions, density, and engineering.",
      summary:
        "A student-led evening of approachable experiments that turns elementary curiosity into confident scientific thinking.",
      purpose:
        "To foster a love for science in younger students and bridge the gap between elementary curiosity and high school rigor through engaging, hands-on experiences.",
      details:
        "SNHS members manage interactive stations including polymer slime making, chemical reaction demonstrations, and density tower experiments. Members guide students through the scientific method, encouraging them to make observations and draw conclusions in a safe, supervised environment.",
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
        name: "Polymer slime lab",
        concept: "Polymer science",
        grades: "Elementary",
        description:
          "Students mixed materials, observed changes in texture, and connected the result to how polymers behave.",
      },
      {
        icon: "Zap",
        name: "Reaction demonstrations",
        concept: "Chemical change",
        grades: "Elementary",
        description:
          "Members helped students look for visible evidence of a reaction and describe what changed.",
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
    date: { month: "FEB", day: "14", year: 2026 },
    time: {
      display: "5:00 - 8:00 PM",
      start: "5:00 PM",
      end: "8:00 PM",
      duration: "3 hours",
    },
    location: {
      name: "CG Elementary Gymnasium",
      address: "5355 S Morgantown Rd, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "SNHS members transform the elementary school gymnasium into a working science lab - hosting 150+ elementary students through hands-on experiments in polymer science, chemical reactions, density, and engineering.",
      summary:
        "A student-led evening of approachable experiments that turns elementary curiosity into confident scientific thinking.",
      purpose:
        "To foster a love for science in younger students and bridge the gap between elementary curiosity and high school rigor through engaging, hands-on experiences.",
      details:
        "SNHS members manage interactive stations including polymer slime making, chemical reaction demonstrations, and density tower experiments. Members guide students through the scientific method, encouraging them to make observations and draw conclusions in a safe, supervised environment.",
    },
    primaryImage: "/photos/events/Elementary_Night-25-26/main.jpg",
    gallery: eventGalleries["Elementary_Night-25-26"],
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
        name: "Polymer slime lab",
        concept: "Polymer science",
        grades: "Elementary",
        description:
          "Students mixed materials, observed changes in texture, and connected the result to how polymers behave.",
      },
      {
        icon: "Zap",
        name: "Reaction demonstrations",
        concept: "Chemical change",
        grades: "Elementary",
        description:
          "Members helped students look for visible evidence of a reaction and describe what changed.",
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
        "Science NHS members marked Earth Day by cleaning shared outdoor spaces, removing litter, and helping make the school campus more welcoming for students and visitors.",
      summary:
        "A service-focused Earth Day cleanup that turned environmental responsibility into visible action around campus.",
      purpose:
        "To connect science stewardship with everyday service by improving local outdoor spaces and reminding students that small environmental actions add up.",
      details:
        "Members worked in teams to collect litter, sort recyclable materials when possible, and reset high-traffic areas around campus. The event emphasized care for the local environment, teamwork, and practical community service.",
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
      "Connect environmental responsibility to local service.",
      "Recognize how shared spaces are affected by everyday choices.",
      "Practice efficient teamwork during a short service project.",
    ],
    skills: ["Environmental stewardship", "Service leadership", "Team coordination"],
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
        "Students applied engineering and physics concepts in a hands-on competition. With limited materials and time, teams had to think critically, test ideas, and work together to solve a real-world design problem.",
      summary:
        "A hands-on engineering challenge where members designed, tested, and explained protective devices under real constraints.",
      purpose:
        "Teams were given a small set of materials and a limited amount of time to design a device that would protect an egg during a three-level tower drop. Success required planning, creativity, problem-solving, and an understanding of forces, impact, and structural design.",
      details:
        "Each team tested its design by dropping it from the tower, with higher levels increasing the challenge. The team whose egg survived the highest drop without breaking took home the winning prize.",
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
      "Apply engineering design ideas to a physical challenge.",
      "Connect force, impact, and structure to a test result.",
      "Practice explaining why a prototype succeeded or failed.",
    ],
    skills: ["Engineering design", "Collaboration", "Problem-solving", "Evidence-based reasoning"],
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
        "Students applied engineering and physics concepts in a hands-on competition. With limited materials and time, teams had to think critically, test ideas, and work together to solve a real-world design problem.",
      summary:
        "A fast-moving engineering challenge where teams turn a few simple materials into a carefully reasoned protection system.",
      purpose:
        "Teams were given a small set of materials and a limited amount of time to design a device that would protect an egg during a three-level tower drop. Success required planning, creativity, problem-solving, and an understanding of forces, impact, and structural design.",
      details:
        "Each team tested its design by dropping it from the tower, with higher levels increasing the challenge. The team whose egg survived the highest drop without breaking took home the winning prize.",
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
      "Apply force and energy-transfer concepts to a physical design.",
      "Make tradeoffs when time and materials are limited.",
      "Use test results to explain why a structure succeeded or failed.",
    ],
    skills: ["Prototyping", "Structural reasoning", "Collaboration", "Decision-making"],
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
    id: "middle-night-25-26",
    title: "Middle Night",
    status: "published",
    category: "Outreach",
    schoolYear: "2025-26",
    featured: false,
    date: { month: "JAN", day: "28", year: 2026 },
    time: {
      display: "5:00 - 7:00 PM",
      start: "5:00 PM",
      end: "7:00 PM",
      duration: "2 hours",
    },
    location: {
      name: "Center Grove Middle School",
      address: "4900 W Stones Crossing Rd, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "Science NHS members brought approachable demonstrations and student-led science conversations to middle school families, helping younger students picture themselves in future science classes.",
      summary:
        "A middle school outreach night focused on curiosity, confidence, and peer-to-peer science mentoring.",
      purpose:
        "To connect middle school students with high school science role models and make advanced science feel accessible before students enter high school.",
      details:
        "Members prepared short demonstrations, answered student questions, and helped families explore the kinds of science activities and pathways available through Center Grove.",
    },
    primaryImage: "/photos/events/main.jpg",
    gallery: eventGalleries["Middle_Night-25-26"],
    galleryCaption:
      "The photo record for this outreach night is still being prepared.",
    participants: ["Middle school students", "Families", "High school volunteers"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Members served as approachable high school science role models for younger students.",
      "Demonstrations emphasized observation, questions, and confidence rather than memorization.",
      "Families had a chance to see how Science NHS connects learning with outreach.",
      "The event helped bridge middle school curiosity with high school opportunities.",
    ],
    impact: [
      { value: "2 hrs", label: "Outreach time", sub: "Evening family event" },
      { value: "3", label: "Audience groups", sub: "Students, families, volunteers" },
      { value: "1", label: "Science pathway", sub: "Middle to high school" },
    ],
    activities: [
      {
        icon: "FlaskConical",
        name: "Demonstration stations",
        concept: "Hands-on science",
        grades: "Middle school",
        description:
          "Members used quick demonstrations to help students notice patterns, ask questions, and connect science to everyday experiences.",
      },
      {
        icon: "GraduationCap",
        name: "Student mentoring",
        concept: "Science pathways",
        grades: "Middle school",
        description:
          "High school volunteers talked with younger students about future classes, clubs, and ways to stay involved in science.",
      },
    ],
    learningObjectives: [
      "Make high school science feel approachable for younger students.",
      "Practice peer mentoring and science communication.",
      "Encourage students to connect curiosity with future opportunities.",
    ],
    skills: ["Science communication", "Mentoring", "Public speaking"],
    timeline: [
      {
        label: "Setup",
        description: "Members prepared demonstration materials and table areas.",
      },
      {
        label: "Outreach",
        description: "Families rotated through demonstrations and conversations.",
      },
      {
        label: "Reset",
        description: "Volunteers cleaned up materials and reflected on questions students asked.",
      },
    ],
    lessonsLearned: [
      "Younger students engage quickly when demonstrations invite prediction.",
      "Peer mentors can make future classes feel less intimidating.",
      "Short explanations work best when families are moving between stations.",
    ],
    relatedEventIds: ["elementary-science-lab-night-25-26", "speaker-panel-24-25"],
    ctaText:
      "Explore more outreach events where Science NHS members help younger students see themselves in science.",
  },
  {
    id: "pancake-day-25-26",
    title: "Pancake Day",
    status: "published",
    category: "Internal",
    schoolYear: "2025-26",
    featured: false,
    date: { month: "FEB", day: "25", year: 2026 },
    time: {
      display: "7:30 - 8:15 AM",
      start: "7:30 AM",
      end: "8:15 AM",
      duration: "45 minutes",
    },
    location: {
      name: "Room 131",
      address: "2717 S Morgantown Road, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "Members gathered before school for a pancake breakfast that mixed chapter community with a quick reset before spring service and outreach events.",
      summary:
        "A morning member meeting centered on food, connection, and chapter momentum.",
      purpose:
        "To build community among members and create an inviting morning meeting that kept students connected to the chapter between larger events.",
      details:
        "Students shared breakfast, heard chapter updates, and used the meeting to reconnect before upcoming service and outreach projects. The event kept participation light, warm, and easy to join.",
    },
    primaryImage: "/photos/events/main.jpg",
    gallery: eventGalleries["Pancake_Day-25-26"],
    galleryCaption:
      "The photo record for this morning meeting is still being prepared.",
    participants: ["Science NHS members"],
    organizers: ["Center Grove Science NHS"],
    highlights: [
      "Members started the day with a low-pressure chapter gathering.",
      "The meeting helped keep students connected between larger service events.",
      "Breakfast made the morning meeting more welcoming and social.",
      "Chapter updates were shared in a relaxed setting.",
    ],
    statistics: [
      { value: "45 min", label: "Morning meeting", sub: "Before school" },
      { value: "1", label: "Chapter reset", sub: "Spring semester" },
      { value: "3", label: "Focus areas", sub: "Food, updates, connection" },
    ],
    activities: [
      {
        icon: "Users",
        name: "Breakfast gathering",
        concept: "Chapter community",
        grades: "High school",
        description:
          "Members shared breakfast and used the time to reconnect before the school day began.",
      },
      {
        icon: "GraduationCap",
        name: "Chapter updates",
        concept: "Member engagement",
        grades: "High school",
        description:
          "Officers and members reviewed upcoming opportunities and ways to stay involved.",
      },
    ],
    learningObjectives: [
      "Strengthen member connection through informal chapter time.",
      "Keep members informed about upcoming opportunities.",
      "Make morning meetings feel welcoming and easy to attend.",
    ],
    skills: ["Community building", "Organization", "Member engagement"],
    timeline: [
      {
        label: "Breakfast",
        description: "Members arrived, ate together, and settled into the meeting.",
      },
      {
        label: "Updates",
        description: "The chapter reviewed upcoming events and service needs.",
      },
      {
        label: "Dismissal",
        description: "Students cleaned up and headed to the school day.",
      },
    ],
    lessonsLearned: [
      "Food can make a short morning meeting feel more welcoming.",
      "Frequent, simple gatherings help sustain member energy.",
      "A relaxed setting makes chapter updates easier for students to absorb.",
    ],
    relatedEventIds: ["morning-meetings-graham-cracker-houses-25-26", "icecream-day-24-25"],
    ctaText:
      "Explore more Science NHS meetings that keep the chapter connected between events.",
  },
  {
    id: "speaker-panel-24-25",
    title: "Speaker Panel",
    status: "published",
    category: "Community",
    schoolYear: "2024-25",
    featured: false,
    date: { month: "NOV", day: "20", year: 2024 },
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
        "Science NHS hosted a speaker panel where students heard from science-focused guests about academic paths, careers, research, and the everyday problem-solving behind STEM work.",
      summary:
        "A career-connected discussion that helped members see science beyond the classroom.",
      purpose:
        "To expose members to real science pathways and give students a chance to ask practical questions about classes, careers, research, and service.",
      details:
        "Panelists shared their experiences, answered student questions, and connected scientific thinking to college, career, and community contexts. Members practiced listening, asking thoughtful questions, and reflecting on possible futures in STEM.",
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
      display: "5:00 - 8:00 PM",
      start: "5:00 PM",
      end: "8:00 PM",
      duration: "3 hours",
    },
    location: {
      name: "Center Grove Fall Fest",
      address: "2717 S Morgantown Road, Greenwood, IN 46143",
    },
    descriptions: {
      short:
        "Science NHS hosted a Fall Fest table with approachable science activities, member conversations, and a friendly presence for families exploring school clubs and community groups.",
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
      display: "7:30 - 8:15 AM",
      start: "7:30 AM",
      end: "8:15 AM",
      duration: "45 minutes",
    },
    location: {
      name: "Room 131",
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
