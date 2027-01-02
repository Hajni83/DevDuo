import type { SiteDictionary } from "../types";

export const enSite: SiteDictionary = {
  meta: {
    default_title: "DEV DUO | AI automation and custom software for SMEs",
    title_template: "%s | DEV DUO",
    description:
      "AI automation, custom software and websites for small and medium-sized businesses. We start with one well-defined process, and you talk to the developers.",
    short_description:
      "AI automation and custom software for small and medium-sized businesses: less manual admin, more time for the work that matters.",
    keywords: [
      "AI automation",
      "AI automation for SMEs",
      "business process automation",
      "admin automation",
      "quote request processing",
      "custom software development",
      "system integration",
      "custom web application",
      "website development",
    ],
    twitter_title: "DEV DUO | AI automation and custom software for SMEs",
    agencies_title: "White-label web development for agencies",
    agencies_description:
      "White-label development capacity for agencies. We never contact your end client, and the source code is yours at any time. Next.js, React, Node.js.",
    service_type: "White-label web development",
    service_audience: "Marketing and web agencies",
    privacy_description:
      "The devduo.eu privacy policy: the data controller, the categories of data processed, the legal bases, retention periods and your rights as a data subject.",
    terms_description:
      "DEV DUO general terms and conditions: the scope of services, how contracts are formed, fees, copyright and complaint handling.",
    imprint_description:
      "Details of the operator of devduo.eu: name, registered seat, tax number, registration number and contact details.",
  },
  shell: {
    nav: {
      services: "Services",
      about: "About",
      portfolio: "Work",
      contact: "Contact",
      cta: "Talk to us",
      home: "Home",
      privacy_policy: "Privacy Policy",
      terms_of_service: "Terms & Conditions",
      imprint: "Imprint",
      agencies: "For agencies",
      language_switch: "Switch to Hungarian",
      menu_open: "Open menu",
      menu_close: "Close menu",
    },
    footer: {
      description:
        "AI automation, custom software and websites for small and medium-sized businesses.",
      nav_title: "Navigation",
      connect_title: "Contact",
      built_with: "Built with",
      by: "by DevDuo",
      copyright: "DevDuo Studio. All rights reserved.",
    },
  },
  home: {
    hero: {
      badge: "Business solutions for smaller companies",
      title_part1: "Less manual admin, ",
      title_gradient: "more time ",
      title_part2: "for the work that matters.",
      description:
        "We build AI automation and custom software for small and medium-sized businesses. We look at where most of the time goes, then start with one well-defined process.",
      cta_primary: "Let us look at your process",
      cta_secondary: "Our work",
      avatar_alt_first: "Hajnalka Maró, software developer",
      avatar_alt_second: "József Tar, software engineer",
      first_name: "Hajnalka Maró",
      first_role: "Software developer",
      second_name: "József Tar",
      second_role: "Software engineer",
    },
    calculator: {
      badge: "Work it out",
      title_part1: "How much time ",
      title_accent: "could you win back?",
      form_title: "What does manual work cost you?",
      requests: "Quote requests per week",
      minutes: "Manual work per request",
      hourly_cost: "Cost of one working hour",
      share: "Share that can be automated",
      unit_requests: "",
      unit_minutes: "min",
      unit_hours: "hours",
      week_title: "One colleague’s week, hour by hour",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      freed: "Time freed up",
      remaining: "Manual work that stays",
      other: "All other work",
      result_title: "What you could get back in a year",
      result_hours: "of working time for something else",
      result_value: "the yearly value of that time",
      note: "It starts with sample numbers, so set your own. Based on 48 working weeks, without the price of the solution. An estimate, not a promise.",
    },
    audience: {
      badge: "Who it is for",
      title_part1: "Built for ",
      title_accent: "smaller companies",
      items: [
        {
          title: "Wholesale and manufacturing",
          desc: "Orders and quote requests arriving by email",
          result: "Quotes go out sooner",
        },
        {
          title: "Engineering offices",
          desc: "Putting together plans, technical data and quotes",
          result: "More time left for design",
        },
        {
          title: "Property management",
          desc: "Resident reports, letters and invoices",
          result: "Fewer lost reports",
        },
        {
          title: "Private clinics",
          desc: "Appointments, callbacks and questions",
          result: "Fewer calls at the front desk",
        },
      ],
    },
    about: {
      badge: "About us",
      title_part1: "What you get ",
      title_accent: "when you work with us",
      description1:
        "You do not fill in a form and receive something weeks later. You know where the project stands, what is happening and why. Two of us work on it, so there is always a specific person to ask.",
      description2:
        "Handover does not end the work. If you have a question, need a change, or the system grows, we are reachable. You do not get a support desk. You get the people who wrote the code.",
      reasons_title: "Why work with us",
      reasons: [
        {
          title: "Predictable deadlines",
          desc: "Estimates are given in writing and delivery runs in two week cycles. If a slip is coming, you hear about it in advance, not on the due date.",
        },
        {
          title: "Direct contact with the developers",
          desc: "No project management layer between the question and the answer. You talk to the person doing the work.",
        },
        {
          title: "Code and accounts you can take with you",
          desc: "We hand over the source code and the accounts whenever you ask. We do not require exclusivity and we do not withhold access.",
        },
        {
          title: "Reachable after handover",
          desc: "We keep answering once the project ships. Bug fixing terms are set out in our terms and conditions, not promised verbally.",
        },
      ],
    },
    services: {
      badge: "What we build",
      title_part1: "What your company ",
      title_accent: "gains from it",
      // Az előnyök sorrendje kötött: a Services komponens ehhez rendeli a szolgáltatásokat.
      groups: [
        { title: "Saves time", desc: "Less typing, copying and searching." },
        { title: "Brings in revenue", desc: "Easier to ask, order and get things done with you." },
        { title: "Prevents downtime", desc: "The system your work relies on keeps running." },
      ],
      items: [
        {
          title: "AI automation",
          desc: "Incoming emails, quote requests and documents processed without retyping. The AI prepares the data sheet or the reply, and your colleague makes the decision.",
        },
        {
          title: "Connecting your systems",
          desc: "Linking invoicing, webshop, customer records and ERP, so the same data does not have to be entered more than once.",
        },
        {
          title: "Custom software and client portals",
          desc: "Login protected interfaces with their own admin area, for when off-the-shelf software does not match how the company works.",
        },
        {
          title: "Websites",
          desc: "Fast presentation sites for companies and organisations that work well on phones, in several languages if needed.",
        },
        {
          title: "Work on existing systems",
          desc: "We take over running projects: bug fixing, new features, performance work and updates.",
        },
        {
          title: "Operations",
          desc: "Updates, monitoring and incident handling after handover. Terms are set in a separate maintenance agreement.",
        },
      ],
    },
    example: {
      badge: "In practice",
      title_part1: "The path of ",
      title_accent: "a quote request",
      manual_title: "Today, by hand",
      manual_steps: [
        "Read the email",
        "Open the drawing",
        "Retype the data",
        "Look for missing data",
        "Write the reply",
      ],
      automated_title: "Automated: your colleague checks and decides",
      email_title: "Incoming email",
      email_subject: "Subject: Quote request, support bracket",
      email_body:
        "Hi! We would like a quote for 40 support brackets based on the attached drawing, delivered by the end of January.",
      email_file: "bracket-drawing.pdf",
      sheet_title: "Data sheet, prepared by the AI",
      sheet_rows: [
        { label: "Client", value: "Sample Ltd." },
        { label: "Product", value: "Support bracket" },
        { label: "Quantity", value: "40" },
        { label: "Deadline", value: "31 January" },
      ],
      sheet_missing: { label: "Material", value: "missing" },
      reply_title: "Reply, waiting for approval",
      reply_body:
        "Thank you for your request! We need one more detail for the quote: what material should the bracket be made of?",
      reply_approve: "Approve",
      reply_edit: "Edit",
      note: "Illustrative example with made-up data.",
    },
    process: {
      badge: "How we work",
      title_part1: "How we will ",
      title_accent: "work with you",
      steps: [
        {
          number: "1",
          title: "Consultation",
          desc: "We start by understanding the task, then propose a solution. A short call is enough to establish what is needed and agree on the direction.",
        },
        {
          number: "2",
          title: "Development",
          desc: "We plan and build, and progress stays visible throughout. If something changes, you hear about it at the time, not at handover.",
        },
        {
          number: "3",
          title: "Testing",
          desc: "We review the work before handover. We check it on phones, tablets and desktop browsers.",
        },
        {
          number: "4",
          title: "Launch",
          desc: "We put the system live and show you how to run it. We stay reachable afterwards.",
        },
      ],
    },
    background: {
      badge: "Professional background",
      title_part1: "Where the ",
      title_accent: "experience comes from",
      description:
        "There are two of us, with more than 20 years of development experience between us. That experience was built during previous employment, on projects we worked on as developers.",
      items: [
        "OTP",
        "K&H",
        "Porsche",
        "Austrian and Danish clients",
        "Public sector projects",
      ],
    },
    portfolio: {
      badge: "Selected work",
      title_part1: "Our ",
      title_accent: "work",
      projects: [
        {
          title: "Dikorn",
          category: "Website",
          description:
            "A bilingual website for a korfball workshop in Dunakeszi, Hungary: team, measurements, research and innovation in one place.",
        },
        {
          title: "VibeVaults",
          category: "Our own SaaS product",
          description:
            "A feedback collection widget for agencies. Authentication, permissions, real time features and subscription management.",
        },
        {
          title: "Tar Engineering",
          category: "Industrial website",
          description:
            "A bilingual site for a machine manufacturing company, built on Nuxt.js.",
        },
      ],
    },
    contact: {
      badge: "Get in touch",
      title_part1: "Let us talk ",
      title_accent: "about the work",
      description:
        "Tell us briefly which task takes up the most time, or what you would like to build. You can also reach us by phone.",
      email_label: "Email us",
      avatar_alt_first: "Hajnalka Maró on LinkedIn",
      avatar_alt_second: "József Tar on LinkedIn",
      write_to_first: "Contact me",
      write_to_second: "Or me",
      linkedin_label: "LinkedIn",
      success: {
        title: "Message sent",
        body: "Thank you for your message. We will get back to you shortly.",
        again: "Send another message",
      },
      errors: {
        missing_fields: "Please fill in every field.",
        send_failed:
          "We could not send your message. Please try again, or email us directly at hajnalka@devduo.eu",
        server_error: "Server error. Please try again later.",
        network: "Network error. Please try again.",
      },
      form: {
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
        choose: "Select one",
        submit: "Send message",
        sending: "Sending...",
        options: [
          "AI automation",
          "Custom software or portal",
          "Connecting systems",
          "Website",
          "Existing project or operations",
          "Agency partnership",
          "Other",
        ],
        privacy_notice_before:
          "By submitting this form you acknowledge that we process the data you provide in order to answer your enquiry. Details: ",
        privacy_notice_link: "Privacy Policy",
        privacy_notice_after: ".",
      },
    },
  },
  agencies: {
    hero: {
      badge: "For agencies",
      title_part1: "Development capacity ",
      title_accent: "on a white label basis",
      description:
        "DEV DUO works as a development subcontractor for marketing and web agencies. We do the engineering. The client relationship and the brand stay with the agency.",
      cta_primary: "Talk to us about a task",
      cta_secondary: "Common questions",
    },
    split: {
      badge: "Division of work",
      title_part1: "What the agency does, ",
      title_accent: "and what we do",
      yours_title: "The agency handles",
      yours: [
        "Client relationship and communication",
        "Brand and visual identity",
        "Design and user experience",
        "Pricing and proposals",
        "Running the project towards the client",
      ],
      ours_title: "We handle",
      ours: [
        "Development and code quality",
        "Technical decisions and architecture",
        "Delivery on the agreed schedule",
        "Testing before launch",
        "Operations and bug fixing",
      ],
    },
    scope: {
      badge: "Scope",
      title_part1: "What we take on ",
      title_accent: "and what we do not",
      yes_title: "We take on",
      yes: [
        "Development in Next.js, React and TypeScript",
        "Node.js backends with PostgreSQL and Supabase",
        "System integration and custom API work",
        "Work on existing codebases",
        "Extra developer capacity on a running project",
      ],
      no_title: "We do not take on",
      no: [
        "Development inside WordPress",
        "Development inside WooCommerce",
      ],
      note: "We do build a separate application or API layer alongside an existing WordPress site. The WordPress install stays where it is, and the new functionality runs next to it as its own system.",
    },
    whitelabel: {
      badge: "White label",
      title_part1: "How the ",
      title_accent: "white label partnership works",
      items: [
        {
          title: "We have no contact with your client",
          desc: "All communication goes through the agency. We do not email or call the end client.",
        },
        {
          title: "We do not use the work as a reference",
          desc: "Joint work does not appear on our website or in our portfolio, and there is no built by line in the footer of the finished site.",
        },
        {
          title: "We do not approach your client",
          desc: "We will not go to the agency's client with an offer of our own, during the engagement or after it.",
        },
        {
          title: "NDA as standard",
          desc: "We sign a non-disclosure agreement before work starts. You do not have to ask for it.",
        },
      ],
    },
    process: {
      badge: "Getting started",
      title_part1: "How a ",
      title_accent: "development project starts",
      steps: [
        {
          number: "1",
          title: "We take the brief",
          desc: "We receive the task and the design. If anything is missing for the estimate, we come back with the questions in one go rather than in pieces.",
        },
        {
          number: "2",
          title: "Estimate in writing",
          desc: "You get an estimate in days and a delivery date, in writing. It forms part of the proposal rather than a verbal indication.",
        },
        {
          number: "3",
          title: "Two week delivery cycles",
          desc: "Every two weeks we hand over a working state you can test. You do not see the result for the first time at the end.",
        },
        {
          number: "4",
          title: "Handover",
          desc: "We hand over the source code, the accounts and the documentation. The agency schedules the launch.",
        },
      ],
      highlight:
        "If the estimate looks like slipping by more than 20 percent, you hear about it as soon as we know. Not when the invoice arrives.",
      lead_time: "Typical lead time to start is one week from the order.",
    },
    ownership: {
      badge: "Ownership",
      title_part1: "The code and the accounts ",
      title_accent: "belong to the agency",
      items: [
        "We hand over the source code whenever you ask, including mid project.",
        "Accounts and access credentials are handed over in full.",
        "We do not require exclusivity. The agency can move to another developer at any time.",
        "Further development does not depend on us being involved.",
      ],
    },
    team: {
      badge: "Who we are",
      title_part1: "Who you will ",
      title_accent: "work with",
      members: [
        {
          name: "Hajnalka Maró",
          role: "Software developer",
          alt: "Hajnalka Maró, software developer",
        },
        {
          name: "József Tar",
          role: "Software engineer",
          alt: "József Tar, software engineer",
        },
      ],
      linkedin_label: "Open LinkedIn profile",
    },
    faq: {
      badge: "Common questions",
      title_part1: "Common questions ",
      title_accent: "about white label work",
      items: [
        {
          q: "Will you appear in front of my client?",
          a: "No. We have no contact with the end client, and joint work does not go on our website as a reference. There is no built by line in the footer of the finished site either.",
        },
        {
          q: "What happens if the estimate slips?",
          a: "If the estimate looks like slipping by more than 20 percent, we tell you as soon as we know. That gives the agency time to talk to the client. The slip does not show up on the invoice first.",
        },
        {
          q: "Who talks to the end client?",
          a: "The agency does. Every question and every piece of feedback reaches us through the agency, and our answers go back the same way.",
        },
        {
          q: "What about bugs after launch?",
          a: "For six months after handover we fix operational defects attributable to us at no charge. The exact terms are set out in section 12 of our terms and conditions.",
        },
        {
          q: "How much capacity can you commit?",
          a: "Thirty hours per week per developer, so sixty hours a week between the two of us. The hours committed to a given project are set in the proposal.",
        },
        {
          q: "How is this different from hiring a freelancer?",
          a: "A freelancer delivers tasks. A partner is accountable for the technical outcome: we fit into the agency's process, we make and hold our own estimates, and we hand over maintainable code that someone else can pick up.",
        },
      ],
    },
    cta: {
      title: "Talk to us about a specific task",
      description:
        "You do not need a finished brief. A short call is enough to establish whether we can help and whether we have capacity for it.",
      primary: "Send us a message",
      // secondary_before: "Or email us directly: ",
    },
  },
  case_studies: {
    badge: "Case study",
    back_label: "Back to our work",
    visit_label: "Visit the site",
    task_title: "The brief",
    features_title: "What the system contains",
    result_title: "The outcome",
    tech_title: "Technical implementation",
    items: {
      dikorn: {
        title: "Dikorn",
        category: "Website",
        summary:
          "A bilingual website for a korfball workshop in Dunakeszi, Hungary, bringing its team, measurements, research and innovation together in one place.",
        task: [
          "DIKORN (Dunakeszi International Korfball Research Network) is an open, international sports science and professional network working to develop korfball.",
          "The site speaks to parents and players looking for a training session, and to professionals interested in the research. All of it is available in Hungarian and in English.",
        ],
        features: [
          {
            title: "Mars42 challenge",
            desc: "The sprints run at training add up, and a route shows how far the team has got on the 1,392 kilometres between Dunakeszi and Drachten.",
          },
          {
            title: "Research material",
            desc: "An overview of the research topics, with the first study available to download as a PDF.",
          },
          {
            title: "KORFPROOF board game",
            desc: "A downloadable board game about preventing injuries, alongside 12 areas with exercises and advice.",
          },
          {
            title: "Team and training times",
            desc: "When and where each age group trains, from U9 to korfball for parents.",
          },
          {
            title: "Privacy",
            desc: "The site uses no cookies or visitor analytics, and the map only loads on click.",
          },
        ],
        result: [
          "The site is built and live at dikorn.hu, in Hungarian and in English.",
        ],
        tech: [] as string[],
      },
      "vibe-vaults": {
        title: "Vibe-Vaults",
        category: "Our own SaaS product",
        summary:
          "Our own SaaS product: a feedback collection widget for agencies, with authentication, permissions and subscription management.",
        task: [
          "Vibe-Vaults is our own product, not client work. We initiated it, designed it and we operate it.",
          "It is an embeddable feedback widget that agencies place on the sites they build. Incoming feedback lands in a shared management interface.",
        ],
        features: [
          {
            title: "Authentication and permissions",
            desc: "User accounts, sign in and role based access control.",
          },
          {
            title: "Real time features",
            desc: "Incoming feedback appears in the interface immediately, without reloading the page.",
          },
          {
            title: "Management interface",
            desc: "A single view where feedback can be reviewed and worked through.",
          },
          {
            title: "Subscription management",
            desc: "Handling of subscription plans inside the product.",
          },
        ],
        result: [
          "The product is built and available at vibe-vaults.com.",
          "It stacks several layers on top of each other: authentication, permissions, real time updates, a management interface and subscription handling. For an agency, that is the useful signal here. It shows we can carry a multi layered application through to completion, not only a presentation site.",
        ],
        // The technical implementation points are filled in by hand. While the
        // array is empty, the section does not render.
        tech: [] as string[],
      },
      "tar-engineering": {
        title: "Tar Engineering",
        category: "Industrial website",
        summary:
          "A bilingual presentation site for a machine manufacturing company, built on Nuxt.js.",
        task: [
          "Tar Engineering is a machine manufacturing company. The brief was a bilingual presentation website, available in Hungarian and in English.",
        ],
        features: [] as { title: string; desc: string }[],
        result: [
          "The site is built and live at tarengineering.hu. The content is available in both languages, and the implementation is built on Nuxt.js.",
        ],
        tech: [] as string[],
      },
    },
  },
};
