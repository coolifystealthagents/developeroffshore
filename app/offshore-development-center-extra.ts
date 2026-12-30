export type ArticleExtraFaq = { question: string; answer: string };
export type ArticleExtraBanner = { label: string; href: string; note: string; cta?: string };
export type ArticleExtra = {
  intro?: string[];
  banners?: ArticleExtraBanner[];
  sectionFaqs?: Record<string, ArticleExtraFaq[]>;
};

export const articleExtras: Record<string, ArticleExtra> = {
  "dedicated-development-team": {
    "intro": [
      "A dedicated development team is a group of tech experts who work only on your project. They stay with you for the whole build. You do not share them with other clients.",
      "This guide explains the idea in plain words. It shows what these teams do and how to pick one. It also covers how to lead the team well."
    ],
    "banners": [
      {
        "label": "Plan your dedicated team brief",
        "href": "/contact-us",
        "cta": "Contact Us",
        "note": "Share the goal, first result, skills, and review owner so the next step stays concrete."
      },
      {
        "label": "See how the Next.js service handoff is scoped",
        "href": "/services/next-js-application-development",
        "cta": "See Next.js services",
        "note": "Review the inputs, steps, and checks your team can expect when a partner builds or fixes a web app."
      },
      {
        "label": "Talk through your team plan",
        "href": "/contact-us",
        "cta": "Contact Us",
        "note": "Bring the draft plan, key risks, and review schedule to a focused talk about fit."
      }
    ],
    "sectionFaqs": {
      "FAQ: When to hire a dedicated development team": [
        {
          "question": "When should I hire a dedicated development team?",
          "answer": "Hire one when your work will last a long time and your needs may change. It fits best when you need steady people who learn your product well. It also fits when you need skills you do not have in-house."
        },
        {
          "question": "When is a dedicated team a poor fit?",
          "answer": "It is a poor fit for tiny or one-time tasks with a clear list of steps. A fixed-price project may cost less for that kind of work. You should also skip it if you cannot give clear goals or regular feedback."
        },
        {
          "question": "How big should the team be?",
          "answer": "Start small and grow as the work grows. A small team can ship a first version and learn from it. Add people only when you see a clear need."
        },
        {
          "question": "How long does it take to set up a dedicated team?",
          "answer": "Setup time varies by team and role. As an example, a small team may take two to four weeks to start. That is only an example, not a promise.\n\nA clear plan helps you move faster."
        },
        {
          "question": "How do I keep the cost in check?",
          "answer": "Set a budget and a clear scope at the start. Ask for regular updates on hours and progress. Review the plan often so changes do not pile up."
        }
      ]
    }
  },
  "software-development-outsourcing-company":   {
    "intro": [
      "# Software development outsourcing company",
      "A software development outsourcing company takes on part or all of a product build for another firm. The client keeps the goal, the budget, and the final say on what comes first. The vendor brings the people who write, test, and ship the code.",
      "That sounds simple on a quote. In real life, two firms can charge the same price and still give you very different results. The gap often shows up six months later, when a small flaw grows into a delay.",
      "This guide shows what these firms do and how AI has changed the work. It lists real firms, the gains, the risks, and the questions that spot a weak partner. Every number comes from a public source or is marked as an example."
    ],
    "banners": [
      {
        "label": "Plan your AI-ready software outsourcing brief",
        "href": "/contact-us",
        "cta": "Contact Us",
        "note": "Share the scope, first result, review owner, and AI rules so the next step stays concrete."
      },
      {
        "label": "See how the Next.js service handoff is scoped",
        "href": "/services/next-js-application-development",
        "cta": "See Next.js services",
        "note": "Review the inputs, steps, and checks your team can expect when a team builds or fixes a web app."
      },
      {
        "label": "Compare your vendor shortlist with a delivery team",
        "href": "/contact-us",
        "cta": "Contact Us",
        "note": "Bring the shortlist, scorecard, and test-task plan to a focused talk about fit."
      }
    ],
    "sectionFaqs": {
      "FAQ: How AI impacts software outsourcing decisions": [
        {
          "question": "How does AI impact software outsourcing decisions?",
          "answer": "AI changes the cost and speed of many tasks. A team can write tests, draft code, and sum up notes faster. That can lower the price for simple work and raise the value of strong review.\n\nIt also changes what you should ask a vendor. Ask how they use AI, who checks the output, and which tools are allowed. Ask what data may go into a tool and where it stays."
        },
        {
          "question": "Will AI replace outsourced developers?",
          "answer": "AI can do more of the basic work now. It can draft small parts and spot simple bugs. Still, people set the goal, judge the fit, and own the result.\n\nMost firms still need strong people to plan the work and check it. A vendor with only junior staff and a model may struggle on a hard job. Ask who will review the AI output on your project."
        },
        {
          "question": "How do I check a vendor's AI skills?",
          "answer": "Ask for a live demo on a task like yours. Watch how the team plans the work and checks the output. Ask what a person had to fix after the tool ran.\n\nThen give a small paid task with a clear finish line. Ask the team to show its notes and its review steps. Compare the result with other firms in the same way."
        },
        {
          "question": "What should the contract say about AI tools?",
          "answer": "Name which tools staff may use and what data may go into them. State that the firm may not let a tool train on your code without your written ok. Say who owns the output and who checks it before release.\n\nAdd a rule for logs. Ask the firm to note where an AI tool helped and who reviewed the result. That makes a bug easier to trace later."
        },
        {
          "question": "How do I protect data when a vendor uses AI?",
          "answer": "Limit access to what the team needs for the job. Use named accounts and keep your own keys. Ask how the firm removes access when a person leaves.\n\nAsk if the firm uses public tools or private ones. Public tools may keep or reuse what staff paste into them. A written rule should name what is allowed and what is not."
        }
      ]
    }
  },
  "outsourcing-software-development-companies": {
    "intro": [
      "Outsourcing software development companies are firms that build or extend software for other businesses. You hire them to do work your own team cannot do in time. That work may be a new app, a fix to an old system, or extra hands on a busy project.",
      "This guide shows how these firms work and how to judge them. It lists real companies by region and specialty. It also covers the gains, the risks, and the steps for a safe start."
    ],
    "banners": [
      {
        "label": "Plan your software outsourcing brief",
        "href": "/contact-us",
        "cta": "Contact Us",
        "note": "Share the scope, first result, review owner, and time zone needs so the next step stays concrete."
      },
      {
        "label": "See how the Next.js service handoff is scoped",
        "href": "/services/next-js-application-development",
        "cta": "See Next.js services",
        "note": "Review the inputs, steps, and checks your team can expect when a team builds or fixes a web app."
      },
      {
        "label": "Compare your vendor shortlist with us",
        "href": "/contact-us",
        "cta": "Contact Us",
        "note": "Bring the shortlist, scorecard, and test-task plan to a focused conversation about fit."
      }
    ],
    "sectionFaqs": {
      "FAQ: Choosing an outsourcing software company": [
        {
          "question": "What is an outsourcing software development company?",
          "answer": "It is a firm that builds or supports software for other firms. You pay it to do work your own team cannot do. It may supply one expert, a full team, or a set project."
        },
        {
          "question": "How is outsourcing different from offshoring?",
          "answer": "Outsourcing means an outside firm does the work. Offshoring means the work is done in another country. A firm can be both, because it may have teams in many places."
        },
        {
          "question": "Are big outsourcing companies always better?",
          "answer": "No. A large firm may have more staff, but you might get less attention, and a smaller firm may fit a narrow job. Judge both on proof for work like yours."
        },
        {
          "question": "How do I check an outsourcing company?",
          "answer": "Read its site and ask for recent proof. Talk to past clients and give it a small paid task. Check its team, security habits, and written terms."
        },
        {
          "question": "What should be in the contract?",
          "answer": "Name the scope, dates, price, and payment terms. Say who owns the code and notes. Add rules for data, changes, and ending the deal."
        },
        {
          "question": "What is a safe first step?",
          "answer": "Start with one small paid task with a clear finish line. Use it to test how the firm works. Then decide if a larger phase makes sense."
        },
        {
          "question": "How do I avoid cost surprises?",
          "answer": "Ask what is not included in the quote. Track all changes in writing. Compare the full cost, including your own review time."
        },
        {
          "question": "How do I handle time zones?",
          "answer": "Pick a firm with enough shared hours for hard talks. Written updates help at other times. Try the schedule in a small task before you commit."
        }
      ]
    }
  },
  "staff-augmentation": {
      "intro": [
        "Staff augmentation is a way to add people to your team. You bring in outside workers for a set time. They fill a skill gap or help finish a project.",
        "These workers join your team and do not take over the job. This guide shows how staff augmentation works in software work.",
        "It also covers the tradeoffs and other hiring models. You will also find checks to make before you start."
      ],
      "banners": [
        {
          "label": "Turn your open role into a clear staffing brief",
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
          "label": "Talk through a staff augmentation plan",
          "href": "/contact-us",
          "cta": "Contact Us",
          "note": "Bring the role, time zone needs, and first outcome to a focused staffing conversation."
        }
      ],
      "sectionFaqs": {
        "FAQ: When to choose staff augmentation over dedicated teams": [
          {
            "question": "When is staff augmentation the better choice?",
            "answer": "Pick staff augmentation when you have a clear, short gap. You may need one skill or extra hands for a release. Your own managers must have time to guide the worker each day."
          },
          {
            "question": "When is a dedicated team the better choice?",
            "answer": "Pick a dedicated team for longer work that needs many roles. It helps when you want a group with its own lead and shared habits. You still set the goals, but you guide fewer daily tasks."
          },
          {
            "question": "What's the main day-to-day difference?",
            "answer": "In staff augmentation, workers join under your leads. In a dedicated team, the group has its own lead. It shares updates at milestones, so pick by who owns the daily plan."
          },
          {
            "question": "Can staff augmentation cost less than a dedicated team?",
            "answer": "It can cost less for a short or narrow gap. You pay for fewer seats and less time. Still, compare the full plan, since rates, tools, and manager time all add to the total."
          },
          {
            "question": "What should I check before I sign?",
            "answer": "Check who directs the work and who owns the code and notes. Ask about access limits, time zone overlap, and replacement terms. Check the end date, notice rules, and local pay and hiring rules."
          }
        ]
      }
    },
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
