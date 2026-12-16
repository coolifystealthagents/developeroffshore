export type ArticleExtraFaq = { question: string; answer: string };
export type ArticleExtraBanner = { label: string; href: string; note: string; cta?: string };
export type ArticleExtra = {
  intro?: string[];
  banners?: ArticleExtraBanner[];
  sectionFaqs?: Record<string, ArticleExtraFaq[]>;
};

export const articleExtras: Record<string, ArticleExtra> = {
  "software-development-dedicated-team": {
    "intro": [
      "A software development dedicated team is a group of developers who work only on your project. They are not shared with other clients. You pay for their time, and they become part of your daily work.",
      "This guide shows you how these teams work and how to hire one. It also shows you how to run the team well."
    ],
    "banners": [
      {
        "label": "Turn your team plan into a clear staffing brief",
        "href": "/contact-us",
        "cta": "Contact Us",
        "note": "Share the stack, first outcomes, review owner, and timeline so the next step stays concrete."
      },
      {
        "label": "See how the Next.js service handoff is scoped",
        "href": "/services/next-js-application-development",
        "cta": "See Next.js services",
        "note": "Review the inputs, steps, and checks your team can expect when a team builds or fixes a web app."
      },
      {
        "label": "Talk through a dedicated team",
        "href": "/contact-us",
        "cta": "Contact Us",
        "note": "Bring the roles, time zone needs, and first outcome to a focused staffing conversation."
      }
    ],
    "sectionFaqs": {
      "FAQ: Differences between dedicated teams and other outsourcing models": [
        {
          "question": "What is a dedicated team?",
          "answer": "A dedicated team is a group that works only on your project. You guide the work, and the seller handles pay and team support. The team stays with you for a long-term plan."
        },
        {
          "question": "How is it different from fixed price outsourcing?",
          "answer": "With fixed price work, the seller agrees to a set scope and price. A dedicated team is paid for its time. You can change the plan as you learn more."
        },
        {
          "question": "How is it different from staff augmentation?",
          "answer": "Staff augmentation adds a few people to your own team. You lead them each day. A dedicated team is a full group with its own lead."
        },
        {
          "question": "How is it different from a freelancer?",
          "answer": "A freelancer is one person who often works alone. A dedicated team is a group with shared roles. The team can cover more skills and keep knowledge safe."
        },
        {
          "question": "How is it different from a software shop?",
          "answer": "A software shop often runs a whole project for you. A dedicated team works as your own group. You stay close to the day-to-day work and the plan."
        },
        {
          "question": "How is it different from an in house team?",
          "answer": "An in-house team works on your payroll at your site. A dedicated team works for a seller in another place. It can cost less to start and needs less setup, but you must lead the handoff well."
        },
        {
          "question": "How is it different from a shared team?",
          "answer": "A shared team splits its time across many clients. A dedicated team gives all its time to you. That makes it a better fit when your work needs steady focus."
        },
        {
          "question": "When should I pick a dedicated team?",
          "answer": "Pick a dedicated team when you plan to keep building for a while. It fits long-term work that needs focus and deep skill. For one short task, a freelancer or a fixed price job may fit better.\n\nAsk two questions to decide. Do you have a long plan that will change? Does your work need deep knowledge?\n\nIf you say yes to both, a dedicated team is a strong choice. If not, a smaller job or a single helper may cost less."
        }
      ]
    }
  },
  "offshore-development-center": {
  "intro": [
    "An offshore development center is a team that works for you from another country. It can feel like your own office, even though it sits far away. Many firms use one to build software and keep costs in check.",
    "This guide explains how an ODC works. It covers the benefits, the risks, and the steps to set one up. By the end, you will know whether this plan fits your team."
  ],
  "banners": [
    {
      "label": "Set the first outcome before you pick a site",
      "href": "/contact-us",
      "cta": "Talk through the role",
      "note": "Bring the stack, first outcome, review owner, and timeline to a focused staffing conversation."
    },
    {
      "label": "See how the Next.js service handoff is scoped",
      "href": "/services/next-js-application-development",
      "cta": "See Next.js services",
      "note": "Review the inputs, steps, and checks your team can expect when a team builds or fixes a web app."
    },
    {
      "label": "Turn your ODC plan into a clear staffing brief",
      "href": "/contact-us",
      "cta": "Contact Us",
      "note": "Share your goals, site shortlist, and access rules so the next step stays concrete."
    }
  ],
  "sectionFaqs": {
    "How to choose the right location for an offshore development center": [
      {
        "question": "How do I pick a place for an offshore development center?",
        "answer": "Start with a short list of sites that have the skills you need. Compare each place on time zone, pay, laws, and trips. Run a small test task before you sign, and use proof from the test instead of sales claims."
      },
      {
        "question": "Which site facts should I check first?",
        "answer": "Check the local talent pool for your stack. Check data rules for your users, and check firm setup, tax, and contract rules with local experts. Check trip time and language fit for your team too."
      },
      {
        "question": "Should I choose a nearby site or the cheapest one?",
        "answer": "Low pay can look good on a sheet. But time zones, legal cost, and your own time can erase that gain, so pick the place with the best fit for the work. Add the full cost before you choose."
      },
      {
        "question": "How do I test a new site with low risk?",
        "answer": "Start with one small team and a few real tasks. Set clear checks and a short review cycle, and meet each week to review proof and fix blocks. Grow only when the first proof is strong."
      },
      {
        "question": "When should I look at more than one site?",
        "answer": "Look at two or three sites when the work needs rare skills. A second site can also add backup cover. Compare them with the same task and scorecard, which keeps the choice fair and clear."
      },
      {
        "question": "Where can I find sound data about a site?",
        "answer": "Use first hand sources such as labor sites, data guards, and copyright sites. Read local law notes from public sites, and ask local lawyers for help on your contract. Do not trust one blog post or ad."
      },
      {
        "question": "What should make me pause about a site?",
        "answer": "Pause if the vendor hides cost or who owns the work. Pause if data rules do not fit your users.\n\nAlso pause if no one can say how staff leave or how you exit. Pause if the team cannot show real proof of work."
      }
    ]
  }
},
};
