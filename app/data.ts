export const site = {
  "domain": "DeveloperOffshore.com",
  "slug": "developeroffshore",
  "brand": "Developer Offshore",
  "primary": "developer offshore staffing",
  "audience": "software teams that need offshore developers without running the whole search alone",
  "angle": "developer pods, sprint support, QA, code review, and timezone overlap",
  "style": "Dark developer console",
  "dark": "#020617",
  "color": "#38bdf8",
  "accent": "#a78bfa",
  "heroImage": "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
  "serviceImage": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  "alt": "software developers collaborating on laptops in modern office",
  "badge": "Dev pods"
} as const;

export const services = [
  {
    "slug": "operations-support",
    "title": "Development Operations Support",
    "desc": "Keep sprint boards, release notes, technical handoffs, and routine delivery checks up to date."
  },
  {
    "slug": "customer-support",
    "title": "Product Support Engineering",
    "desc": "Handle reproducible bug reports, support escalations, log checks, and fixes that need an engineer."
  },
  {
    "slug": "admin-support",
    "title": "Engineering Admin Support",
    "desc": "Take care of ticket cleanup, release documentation, access requests, and other recurring engineering chores."
  },
  {
    "slug": "reporting-and-qa",
    "title": "Reporting and QA",
    "desc": "Run regression checks, verify bugs, record test evidence, and give the team a clear weekly quality report."
  }
] as const;

export type BlogSource = { name: string; url: string; note?: string };

export type BlogSection = { heading: string; body: string[]; bullets?: string[] };

export type BlogModule = { title: string; rows: { label: string; value: string }[] };

export type BlogFaq = { question: string; answer: string };

export type BlogTable = {
  title: string;
  columns: string[];
  rows: string[][];
};

export type BlogChart = {
  title: string;
  categories: { label: string; color: string }[];
  rows: { label: string; values: number[] }[];
  method: string;
  axisLabel?: string;
};

export type BlogGraphic = { title: string; steps: { title: string; note: string }[]; axisLabel?: string };

export type BlogQuote = { text: string; by: string; role: string; sourceUrl: string };

export type BlogLink = { label: string; href: string; note: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  minutes: number;
  datePublished?: string;
  dateModified?: string;
  revision?: string;
  keyTakeaways?: string[];
  sections?: BlogSection[];
  modules?: BlogModule[];
  script?: { title: string; lines: string[] };
  table?: BlogTable;
  chart?: BlogChart;
  graphic?: BlogGraphic;
  quote?: BlogQuote;
  relatedLinks?: BlogLink[];
  faqs?: BlogFaq[];
  sources?: BlogSource[];
};

export const blogPosts: BlogPost[] = [
  {
    "slug": "offshore-shopify-developer-philippines",
    "title": "Offshore Shopify developer in the Philippines",
    "excerpt": "A practical guide for commerce teams maintaining a Shopify storefront. Define the work, evidence, access, review, and handoff needed to reach a storefront change checked against the theme, checkout boundary, and mobile path. Use a role-specific assessment, least-privilege access, named approval boundaries, and a two-week pilot so your team can judge real delivery evidence before widening the assignment.",
    "minutes": 14,
    "datePublished": "2026-07-29",
    "dateModified": "2026-07-29",
    "revision": "2026-07-29-offshore-shopify-developer-philippines-v1",
    "keyTakeaways": [
      "Write a storefront change checked against the theme, checkout boundary, and mobile path as the first measurable result.",
      "Assess candidates in Shopify, Liquid, theme tooling, JavaScript, and approved applications with a small representative task.",
      "Ask for theme preview links, device checks, Lighthouse evidence, changed templates, and rollback notes before expanding scope.",
      "Keep final approval with the commerce lead.",
      "Review editing a live theme or revenue path without a preview and approval gate as an explicit operating risk."
    ],
    "sections": [
      {
        "heading": "Define the result before you offshore Shopify developer in the Philippines",
        "body": [
          "Start with the result, not a list of technologies. For this role, a useful first outcome is a storefront change checked against the theme, checkout boundary, and mobile path, because the buyer can inspect it and decide whether the working method is safe to repeat.",
          "Write the affected user or team, the current condition, the desired condition, and the evidence that closes the ticket. Name the commerce lead as the person who resolves unclear priorities and approves material technical decisions."
        ]
      },
      {
        "heading": "Turn the backlog into a narrow role",
        "body": [
          "Group the first work around theme sections, storefront fixes, app integration support, performance checks, and release notes. A coherent lane lets a candidate show judgment in the actual system instead of claiming broad experience across unrelated tools.",
          "Separate required capability from knowledge that can be learned during onboarding. Mark architecture choices, sensitive data, production changes, and security exceptions as buyer-owned decisions even when the developer prepares the underlying analysis."
        ],
        "bullets": [
          "Choose five to ten representative tickets from one product area.",
          "Label dependencies, acceptance checks, and the reviewer for every ticket.",
          "Remove work that needs undisclosed customer data or unavailable credentials.",
          "Write one stop rule for a decision the developer must escalate."
        ]
      },
      {
        "heading": "Assess the real Shopify, Liquid, theme tooling, JavaScript, and approved applications workflow",
        "body": [
          "Use a short discussion to confirm fundamentals, then use a compensated exercise that resembles one bounded ticket. Provide a sandbox, synthetic records, the relevant conventions, and enough time for the candidate to explain assumptions.",
          "Review how the candidate navigates Shopify, Liquid, theme tooling, JavaScript, and approved applications, handles an incomplete requirement, and checks the result. A polished answer matters less than a traceable path from requirement to implementation, evidence, and handoff."
        ]
      },
      {
        "heading": "Score observable evidence",
        "body": [
          "Score the work against the role rather than comparing personalities. The strongest evidence for this lane includes theme preview links, device checks, Lighthouse evidence, changed templates, and rollback notes, so put those artifacts directly on the scorecard.",
          "Use the same required criteria and scoring anchors for every finalist in the opening. Record one reason for the score and one follow-up question, then let the commerce lead make the final decision from the complete record."
        ],
        "bullets": [
          "Correctness against the stated acceptance checks.",
          "Ability to explain assumptions and identify missing information.",
          "Quality of tests or verification for the changed behavior.",
          "Clarity of the handoff and response to review feedback."
        ]
      },
      {
        "heading": "Plan access around the first task",
        "body": [
          "Grant named access only when a written task requires it. Begin with the smallest repository, project board, documentation, and safe environment that allow the developer to complete the first outcome.",
          "Do not share personal accounts, reusable secrets, or broad organization roles. Record who approved each permission, when it should be reviewed, and how the team will remove it if the assignment changes."
        ]
      },
      {
        "heading": "Use pull requests as the review boundary",
        "body": [
          "Keep each change small enough for a reviewer to understand in one sitting. The pull request should link the ticket, state the behavior changed, list the checks run, identify open assumptions, and call out anything the author did not verify.",
          "The commerce lead should protect the merge and release path until repeated work supports a wider boundary. This is especially important when the central risk is editing a live theme or revenue path without a preview and approval gate."
        ],
        "bullets": [
          "Open a draft early when an assumption affects the design.",
          "Keep generated files and dependency changes visible in the summary.",
          "Show the failing case and passing case when fixing a defect.",
          "Answer review comments in the pull request record."
        ]
      },
      {
        "heading": "Design the Philippines handoff",
        "body": [
          "Agree on a small overlap window for questions that cannot wait, but keep normal progress visible in writing. Before the Philippine workday ends, the developer should update the ticket with completed work, evidence, blockers, and the next proposed action.",
          "The receiving team should reply with decisions during its own day so work can resume without a second discovery cycle. Use both local times only for scheduled meetings and keep UTC on durable technical events such as builds, alerts, and releases."
        ]
      },
      {
        "heading": "Measure the first two weeks",
        "body": [
          "Review finished outcomes, review time, rework, test evidence, and blocked hours. Do not use commits, messages, or online presence as substitutes for useful delivery, because those activity counts can reward fragmentation.",
          "At the end of the pilot, choose whether to keep the same boundary, add one responsibility, or reset the role. Write the reason, the next review date, and the controls that remain unchanged."
        ]
      },
      {
        "heading": "Respond to problems without widening risk",
        "body": [
          "When work stalls, ask for the attempted path, observed evidence, current risk, and smallest decision needed. A concise block note helps the commerce lead answer the real question without taking the whole ticket back.",
          "If the issue involves sensitive data, a credential, an active incident, or an unexpected production effect, stop the normal workflow. Move the details to the approved private process and let the named internal owner decide containment, disclosure, and recovery."
        ]
      },
      {
        "heading": "Scale only after the lane is repeatable",
        "body": [
          "Add backlog or a second contributor only after the first lane produces reviewable work with predictable handoffs. Copy the useful role brief, access request, pull request checklist, and scorecard, then adjust them for the new specialty.",
          "Keep the original business and technical ownership visible as capacity grows. Offshore staffing works best when added contributors increase throughput inside a clear engineering system rather than becoming a substitute for product priority or technical leadership."
        ]
      }
    ],
    "table": {
      "title": "Role launch review table",
      "columns": [
        "Review point",
        "Developer evidence",
        "Buyer decision"
      ],
      "rows": [
        [
          "Outcome",
          "a storefront change checked against the theme, checkout boundary, and mobile path",
          "commerce lead confirms that the result matches the current priority."
        ],
        [
          "Workflow",
          "theme sections, storefront fixes, app integration support, performance checks, and release notes",
          "Reviewer confirms the work fits the repository and delivery process."
        ],
        [
          "Quality",
          "theme preview links, device checks, Lighthouse evidence, changed templates, and rollback notes",
          "Named reviewer accepts the evidence or requests a focused correction."
        ],
        [
          "Risk",
          "editing a live theme or revenue path without a preview and approval gate",
          "commerce lead keeps approval for the exception or sensitive action."
        ]
      ]
    },
    "chart": {
      "title": "Suggested pilot score allocation",
      "categories": [
        {
          "label": "Technical result",
          "color": "#0f8f73"
        },
        {
          "label": "Verification",
          "color": "#2563eb"
        },
        {
          "label": "Handoff",
          "color": "#7c3aed"
        }
      ],
      "rows": [
        {
          "label": "Work sample",
          "values": [
            50,
            30,
            20
          ]
        },
        {
          "label": "First ticket",
          "values": [
            45,
            35,
            20
          ]
        },
        {
          "label": "Pilot review",
          "values": [
            40,
            35,
            25
          ]
        }
      ],
      "method": "Illustrative score allocation for one role. Adjust the weights before interviews, then use the same approved weights for every candidate in that opening."
    },
    "graphic": {
      "title": "A five-step role launch",
      "steps": [
        {
          "title": "Brief",
          "note": "Define a storefront change checked against the theme, checkout boundary, and mobile path and the decisions that stay with the commerce lead."
        },
        {
          "title": "Assess",
          "note": "Use a representative task in Shopify, Liquid, theme tooling, JavaScript, and approved applications."
        },
        {
          "title": "Limit",
          "note": "Open only the accounts and data required for the first task."
        },
        {
          "title": "Review",
          "note": "Inspect theme preview links, device checks, Lighthouse evidence, changed templates, and rollback notes before merge or release."
        },
        {
          "title": "Expand",
          "note": "Add one responsibility after the pilot evidence supports it."
        }
      ]
    },
    "quote": {
      "text": "Least privilege means giving users only those privileges which are essential to perform assigned work.",
      "by": "NIST",
      "role": "access-control guidance",
      "sourceUrl": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
    },
    "relatedLinks": [
      {
        "label": "Plan developer staffing",
        "href": "/contact-us",
        "note": "Share the stack, first outcome, working hours, and review owner. Keep the first conversation tied to a real delivery lane."
      },
      {
        "label": "Review developer services",
        "href": "/services",
        "note": "Match the role to a bounded software delivery lane. Compare the lane with the review time your own team can provide."
      },
      {
        "label": "Use the assessment guide",
        "href": "/blog/hire-software-developers-philippines-assessment-guide",
        "note": "Build the interview and paid exercise around observable work. Record the same evidence for every finalist."
      }
    ],
    "faqs": [
      {
        "question": "What should I prepare before I offshore Shopify developer in the Philippines?",
        "answer": "Prepare a role brief, five to ten representative tickets, the Shopify, Liquid, theme tooling, JavaScript, and approved applications setup, a named reviewer, and written access limits. That gives candidates a concrete picture of the first outcome and how work will be accepted."
      },
      {
        "question": "Should the developer receive production access immediately?",
        "answer": "No. Start with the smallest safe environment and named accounts needed for the first ticket. Add a production permission only when a specific duty requires it and the internal owner approves the exact boundary."
      },
      {
        "question": "How long should the first pilot run?",
        "answer": "Two weeks is a useful first checkpoint when the environment is ready and review time is available. Judge completed outcomes, verification, review response, and handoff quality rather than raw activity."
      }
    ],
    "sources": [
      {
        "name": "NIST SP 800-53 Rev. 5, AC-6 least privilege",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
        "note": "Used for access-boundary guidance."
      },
      {
        "name": "GitHub documentation on protected branches",
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches",
        "note": "Used for review and merge controls."
      },
      {
        "name": "OWASP Code Review Guide",
        "url": "https://owasp.org/www-project-code-review-guide/",
        "note": "Used for secure review framing."
      },
      {
        "name": "GitHub documentation on reviewing pull requests",
        "url": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests",
        "note": "Used for pull request review workflow."
      }
    ]
  }
];

export const stats = [
  {label:'Suggested pilot',value:'14 days',note:'enough time to review real work before adding scope'},
  {label:'First backlog',value:'5-10 tickets',note:'specific tickets make interviews and review easier'},
  {label:'Final code approval',value:'Your tech lead',note:'keep architecture, security, and merge decisions in house'}
] as const;

export const staffingOffer = {
  partner: 'our staffing team',
  promise: 'Get an offshore developer staffing plan based on your backlog, stack, schedule, and review process.',
  fit: [
    'software teams that need extra development capacity but do not want to screen alone',
    'tech leads who can review code but need help finding and managing candidates',
    'companies with a real backlog, documented tools, and clear ownership of technical decisions',
  ],
  included: [
    'a role planning call to turn backlog items into a clear developer brief',
    'candidate matching based on stack, seniority, schedule, and communication needs',
    'onboarding help for repo access, pull requests, testing, updates, and review rules',
    'a manager contact for attendance, fit, and replacement questions',
  ],
  proof: [
    'clear task scope before hiring',
    'a weekly written update',
    'one named contact for problems and escalation',
    'a handoff plan for repos, tickets, credentials, and code review',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which languages, frameworks, repos, ticket boards, and environments will the developer use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality during the first two weeks?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the role', body: 'We turn messy tasks into one clear role with outcomes, tools, limits, and a first-week checklist.' },
  { step: '2', title: 'Meet the candidates', body: 'The staffing team matches developers to your stack, schedule, communication style, and required seniority.' },
  { step: '3', title: 'Run a small pilot', body: 'Start with sample tickets, limited access, daily updates, pull requests, and a scorecard your tech lead can use.' },
  { step: '4', title: 'Add work carefully', body: 'When the first tickets are solid, add more backlog items and adjust the review process based on what you learned.' },
] as const;

export const staffingFitNote = 'The right setup depends on the backlog, stack, seniority, schedule, access, and review time. Send those details so the staffing team can suggest a sensible first role.';
