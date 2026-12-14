// ============================================================
//  EDIT THIS FILE to change what the site says.
//  Everything marked [TODO] is a placeholder waiting for real details.
//  Adding a sixth business = copy one { ... } block in `businesses`.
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
  goatcounterCode: "",                 // [TODO]
  links: [
    { label: "GitHub", url: "https://github.com/TopherML" },
    // { label: "LinkedIn", url: "https://linkedin.com/in/..." },
    // { label: "X", url: "https://x.com/..." },
  ],

  // status: "Idea" | "Building" | "Launched"
  businesses: [
    {
      name: "[TODO] Hydroponics",
      pitch: "Hydroponic growing systems that make fresh food easy to grow anywhere.",
      status: "Building",
      url: "",
      tags: ["Hardware", "AgTech"],
    },
    {
      name: "[TODO] Business two",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      url: "",
      tags: [],
    },
    {
      name: "[TODO] Business three",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      url: "",
      tags: [],
    },
    {
      name: "[TODO] Business four",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      url: "",
      tags: [],
    },
    {
      name: "[TODO] Business five",
      pitch: "[TODO] One line on what it does and who it's for.",
      status: "Idea",
      url: "",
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
