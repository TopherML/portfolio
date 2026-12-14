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
    "[TODO: two sentences about you and your mission.] I'm running five businesses at once, " +
    "each built on the same reusable playbook. The templates behind them are open source, " +
    "so you can start your own with the same foundation.",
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

  // Each business gets its own progress page at yourdomain.com/<slug>/
  //   slug:        the folder name of its page (lowercase, dashes). Keep it once shared.
  //   status:      "Idea" | "Building" | "Launched"
  //   about:       a short paragraph shown at the top of its progress page
  //   url:         its own website, if it ever gets one (leave "" until then)
  //   waitlistUrl: link to a signup form (Tally, Google Forms...). "" hides the button.
  // To add a sixth business: copy a block below, then copy the business-five folder
  // to a folder named after the new slug and empty its updates.md.
  businesses: [
    {
      slug: "hydroponics",
      name: "[TODO] Hydroponics",
      pitch: "Hydroponic growing systems that make fresh food easy to grow anywhere.",
      status: "Building",
      about: "[TODO] A few sentences on the problem, who it's for, and where things stand.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: ["Hardware", "AgTech"],
    },
    {
      slug: "business-two",
      name: "[TODO] Business two",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      about: "[TODO] A few sentences on the problem, who it's for, and where things stand.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: [],
    },
    {
      slug: "business-three",
      name: "[TODO] Business three",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      about: "[TODO] A few sentences on the problem, who it's for, and where things stand.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: [],
    },
    {
      slug: "business-four",
      name: "[TODO] Business four",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      about: "[TODO] A few sentences on the problem, who it's for, and where things stand.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: [],
    },
    {
      slug: "business-five",
      name: "[TODO] Business five",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      about: "[TODO] A few sentences on the problem, who it's for, and where things stand.",
      url: "",
      waitlistUrl: "",                 // [TODO]
      tags: [],
    },
  ],

  // Open-source templates. These always show. Any other public repo of yours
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
