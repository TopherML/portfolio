// ============================================================
//  EDIT THIS FILE to change what the site says.
//  Everything marked [TODO] is a placeholder waiting for real details.
//  Progress updates for each business live in <slug>/updates.md (one file each).
// ============================================================

window.SITE = {
  name: "Chris",                       // [TODO] your name as you want it shown
  githubUser: "TopherML",
  headline: "I build AI-driven businesses, and share the templates I use to build them.",
  intro:
    "[TODO: two sentences about you and your mission.] I'm building six businesses at once " +
    "on the same reusable playbook, and I share that playbook as open-source templates " +
    "so you can start your own on the same foundation.",
  email: "",                           // [TODO] e.g. hello@yourdomain.com (leave empty to hide)
  newsletterUrl: "",                   // [TODO] optional signup link (Beehiiv, Kit, Mailchimp...)
  // Visitor stats: free GoatCounter account at https://www.goatcounter.com/signup
  // Put the site code you chose here, e.g. "chrisportfolio" for chrisportfolio.goatcounter.com
  goatcounterCode: "christopher",
  links: [
    { label: "GitHub", url: "https://github.com/TopherML" },
    // { label: "LinkedIn", url: "https://linkedin.com/in/..." },
    // { label: "X", url: "https://x.com/..." },
  ],

  // CONFIDENTIALITY: this repo is PUBLIC, including its full edit history. Write
  // teasers only: the problem, the vision, the stage. Never put designs, specs,
  // renders, materials, methods, suppliers or pricing models here before the
  // prototype and patent filings are done. Once pushed, assume it's public forever.
  //
  // Each business gets its own teaser page at yourdomain.com/<slug>/
  //   slug:        the folder name of its page (lowercase, dashes). Keep it once shared.
  //   status:      "Idea" | "Building" | "Launched"
  //   about:       the problem and the vision in plain words (no "how")
  //   url:         its own website, if it ever gets one (leave "" until then)
  //   waitlistUrl: link to a signup form (Tally, Google Forms...). "" hides the button.
  //   color:       green | blue | red | purple | gray | black | undercover (black + rainbow lattice)
  // To add a business: copy a block below, then copy the "other" folder to a folder
  // named after the new slug and empty its updates.md.
  businesses: [
    {
      slug: "hydro",
      name: "Hydro",
      color: "green",
      pitch: "Hydroponic growing systems that make fresh food easy to grow anywhere.",
      status: "Building",
      about: "[TODO] The problem you're solving and who it's for. Say what, never how.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: ["Hardware", "AgTech"],
    },
    {
      slug: "tracker",
      name: "Tracker",
      color: "blue",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      about: "[TODO] The problem you're solving and who it's for. Say what, never how.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: [],
    },
    {
      slug: "passport",
      name: "Passport",
      color: "red",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      about: "[TODO] The problem you're solving and who it's for. Say what, never how.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: [],
    },
    {
      slug: "undercover",
      name: "Undercover",
      color: "undercover",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      about: "[TODO] The problem you're solving and who it's for. Say what, never how.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: [],
    },
    {
      slug: "qt",
      name: "QT",
      color: "purple",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      about: "[TODO] The problem you're solving and who it's for. Say what, never how.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: [],
    },
    {
      slug: "other",
      name: "Other",
      color: "gray",
      pitch: "Smaller ventures and experiments that don't have a home of their own yet.",
      status: "Idea",
      about: "[TODO] The problem you're solving and who it's for. Say what, never how.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: [],
    },
  ],

  // Open source: templates and smaller projects you choose to share. These always show. Any other public repo of yours
  // with the GitHub topic "template" is added automatically, and descriptions
  // and stars are pulled live from GitHub.
  templates: [
    {
      repo: "ai-project-template",
      title: "AI Project Template",
      description:
        "A starter repo for building AI features the right way from day one: versioned prompts, " +
        "one model gateway, evals, logging and CI.",
    },
    {
      repo: "business-kit",
      comingSoon: true,                // not on GitHub yet: set to false once the repo is public
      title: "Business Operating Kit",
      description:
        "Reusable Claude skills for every business: website, marketing, security, payments " +
        "and feature requests, driven by a one-page business profile.",
    },
  ],
};
