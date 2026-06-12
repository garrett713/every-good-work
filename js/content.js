/* ============================================================
   Every Good Work Ministries — Editable Content
   ============================================================
   
   ALL text on the website lives here. Edit the text between
   the quotes, save, and refresh your browser.

   TIPS:
   - Keep the quote marks and commas intact.
   - If your text has an apostrophe ('), use a backslash: it\'s
     OR wrap the whole string in double quotes instead.
   - See the PROJECTS section below for how to add new photos.
   
   ============================================================ */

const SITE_CONTENT = {

  // ─────────────────────────────────────────────────────────
  // NAVIGATION
  // ─────────────────────────────────────────────────────────
  nav: {
    logoText: "Every Good Work",
    links: [
      { label: "Mission", href: "#mission" },
      { label: "Projects", href: "#projects" },
      { label: "Give", href: "#give" },
      { label: "Partner", href: "#partner" },
      { label: "Contact", href: "#contact" }
    ]
  },

  // ─────────────────────────────────────────────────────────
  // HERO SECTION
  // ─────────────────────────────────────────────────────────
  hero: {
    title: "Every Good Work",
    subtitle: "Community Changing Project",
    body: "A nonprofit committed to meeting real needs through practical service, genuine relationships, and strong community partnerships. We step in where help is needed and take responsibility to make sure people are truly cared for.",
    buttonText: "Support the Mission",
    buttonLink: "#partner",
    image: "images/hero.jpg"
  },

  // ─────────────────────────────────────────────────────────
  // MISSION SECTION
  // ─────────────────────────────────────────────────────────
  mission: {
    heading: "Our Mission",
    pullquote: "At Every Good Work, our mission is to meet real needs in our communities through practical service, genuine love, and faithful action.",
    body: "We believe people are deeply valuable because they are made in the image of God. That means no person is disposable, invisible, or beyond care. In a world that often becomes selfish, performative, and quick to look away, we want to be people who show up \u2014 humbly, consistently, and sincerely. Every Good Work exists not just to talk about problems, but to help change communities by serving the people in them. Whether the need is physical, relational, emotional, or spiritual, we want to step in with compassion, integrity, and real help. Not for attention. Not to build our name. But because people matter. Our name is inspired by Titus 3, which calls believers to devote themselves to good works that meet urgent needs. That vision shapes everything we want to be: people who live out their faith through action, who serve without pretending, and who care without agenda. We are here for all people from every walk of life. The overlooked, the struggling, the hurting, and the forgotten. We believe real community is built when people stop living only for themselves and begin carrying one another\u2019s burdens. Every Good Work is committed to being authentic in how we serve, intentional in how we love, and practical in how we help. We want to be a presence that strengthens communities, restores dignity, and reminds people they are not alone.",
    image: "images/mission.jpg"
  },

  // ─────────────────────────────────────────────────────────
  // PROJECTS SECTION — Visual Photo Stream
  // ─────────────────────────────────────────────────────────
  //
  // This is a VISUAL GALLERY — no descriptions, no titles
  // on individual photos. Just a clean stream of work
  // happening in the community, grouped by project.
  //
  // ─── HOW TO ADD NEW PHOTOS ───
  // 1. Drop your new photos into the images/ folder.
  // 2. Add the filename to the photos array below.
  // 3. Photos display in the order listed here.
  //
  // ─────────────────────────────────────────────────────────

  projects: {
    heading: "Projects",
    closingNote: "These are just a few of the projects happening in the community. We don\u2019t photograph every job\u2014we\u2019d rather be fully present with people than stop to document it.",

    // Photos grouped by project, displayed as a flowing stream.
    // Each group is shown in order. The lightbox lets visitors
    // click through all photos in a group.
    groups: [
      {
        label: "Skirting Replacement",
        photos: [
          "images/skirting-01-before.jpg",
          "images/skirting-02-before.jpg",
          "images/skirting-03-working.jpg",
          "images/skirting-04-after.jpg",
          "images/skirting-05-after.jpg"
        ]
      },
      {
        label: "Clothesline Installation",
        photos: [
          "images/clothesline-01-before.jpg",
          "images/clothesline-02-before.jpg",
          "images/clothesline-03-working.jpg",
          "images/clothesline-04-workshop.jpg",
          "images/clothesline-05-finished.jpg",
          "images/clothesline-06-finished.jpg"
        ]
      },
      {
        label: "Grab Bar Installation",
        photos: [
          "images/grabbar-01-before.jpg",
          "images/grabbar-02-after.jpg",
          "images/grabbar-03-after.jpg"
        ]
      }
    ]
  },

  // ─────────────────────────────────────────────────────────
  // GIVE / FINANCIAL SUPPORT SECTION
  // ─────────────────────────────────────────────────────────
  give: {
    heading: "Financial Support",
    body: "Communities don\u2019t change because of ideas\u2014they change when people show up. That\u2019s what your donation does. It puts tools in our hands to repair a porch for someone who can\u2019t do it anymore. It helps us show up with groceries when a family is barely getting by. It allows us to sit down, listen, and mentor someone who feels forgotten. It gives us the ability to step into real situations\u2014right when they happen. No middle layers. No wasted effort. Just people helping people. We don\u2019t believe in empty words or surface-level care. We believe in showing up, doing the work, and standing with people in a way that\u2019s real. Every dollar you give goes directly into action\u2014into tools, materials, resources, and moments that remind people they matter. We\u2019re not here to talk about change. We\u2019re here to live it out. If you believe people are worth showing up for, this is your way to be part of it. Thank you for giving.",

    impactCards: [
      { amount: "$25", description: "Supplies for small acts of service (fixes, clean-ups, care packages)" },
      { amount: "$50", description: "Groceries or essentials for someone in need" },
      { amount: "$100", description: "Materials for a full service project (repairs, outdoor work, etc.)" },
      { amount: "$250+", description: "Helps fund multiple outreach efforts, mentorship, and ongoing support" }
    ],

    givingLive: false,
    donateUrl: "https://your-donate-link-here.com",
    donateButtonText: "Give Now",
    emailCaptureText: "Be the first to know when giving opens"
  },

  // ─────────────────────────────────────────────────────────
  // PARTNER SECTION
  // ─────────────────────────────────────────────────────────
  partner: {
    heading: "Partner With Us",
    body: "Every Good Work is built on partnership. Partnership is not just something we value\u2014it is one of the foundations of our mission. We exist to unite communities, and that cannot happen without businesses and individuals coming together to serve. At Every Good Work, we partner with both people and businesses because every person brings something valuable to the table. Whether you are a skilled carpenter, excavator, mechanic, teacher, cook, business owner, or simply someone willing to work and serve others with a smile, your gifts can make a real difference. We believe every skill, resource, and passion has value when it is used to help others. There are no useless talents when they are placed in the service of people and communities in need. Communities do not change unless people are willing to step up and use what they have for the good of others. That is why we want to partner with you. Your involvement can be as simple as a one-time financial gift, a material donation, or becoming a consistent supporter of our mission. Many people will scroll past and move on, leaving their community unchanged. But you have the opportunity to step up, to get out of your comfort zone, and help change lives. Click the button below to stop watching and start making a difference.",
    buttonText: "Partner With Us",
    buttonLink: "https://docs.google.com/forms/d/e/1FAIpQLSfw4C2NqqUHFTbGYx0IseqBzJ_TyarTMPX3vsHbiQjSt5fJZA/viewform?usp=dialog",
    image: "images/partner.jpg"
  },

  // ─────────────────────────────────────────────────────────
  // CONTACT SECTION
  // ─────────────────────────────────────────────────────────
  contact: {
    heading: "Contact",
    subtext: "We are changing communities and we want you to be a part of it. Please fill out the form below if you have questions, want to donate, volunteer, or have someone on your heart in need of help or support. Thank you for being a part of the change.",
    successMessage: "Thank you for stepping up and changing your community. We will be in touch soon.",
    buttonText: "Send"
  },

  // ─────────────────────────────────────────────────────────
  // FOOTER
  // ─────────────────────────────────────────────────────────
  footer: {
    brand: "Every Good Work Ministries",
    tagline: "Every Good Work Ministries \u2014 Titus 3",
    email: "connect@everygoodworkministries.org",
    partnerLink: "https://docs.google.com/forms/d/e/1FAIpQLSfw4C2NqqUHFTbGYx0IseqBzJ_TyarTMPX3vsHbiQjSt5fJZA/viewform?usp=dialog",
    partnerLinkText: "Partner With Us"
  },

  // ─────────────────────────────────────────────────────────
  // FORMSPREE
  // ─────────────────────────────────────────────────────────
  formspreeId: "REPLACE_WITH_FORM_ID"
};
