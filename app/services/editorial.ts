export const serviceEditorial: Record<string, { title: string; handoff: string; photo: {src: string; alt: string} }> = {
  "node-js-api-development": {
    "title": "Node.js service contract evidence",
    "handoff": "Include expected response shapes, validation cases and dependency notes in the service change. Keep compatibility decisions with the API owner and document which callers and test environments were checked.",
    "photo": {
      "src": "/service-editorial/node-js-api-development.jpg",
      "alt": "Team member working on node.js service contract evidence"
    }
  },
  "devops-release-support": {
    "title": "A release packet the on-call owner can use",
    "handoff": "Write down the artifact revision, environment, approval gate, health signal and rollback check. If a staged release requires a configuration change, record its dependency and let the authorized operator approve rollout timing.",
    "photo": {
      "src": "/service-editorial/devops-release-support.jpg",
      "alt": "Team member working on a release packet the on-call owner can use"
    }
  },
  "shopify-theme-development": {
    "title": "A preview that covers the actual shopping flow",
    "handoff": "Send the merchant the theme preview and affected storefront templates. Show the product-to-cart flow, checkout handoff and any theme integration that needs approval. Keep publishing and merchant configuration changes with the store owner.",
    "photo": {
      "src": "/service-editorial/shopify-theme-development.jpg",
      "alt": "Team member working on a preview that covers the actual shopping flow"
    }
  },
  "qa-automation-engineering": {
    "title": "A test result that separates failures from test noise",
    "handoff": "Record which commit, environment and fixture were used. Mark failures caused by missing test data separately from product regressions. Send the reviewer reproducible steps and the smallest responsible test case.",
    "photo": {
      "src": "/service-editorial/qa-automation-engineering.jpg",
      "alt": "Team member working on a test result that separates failures from test noise"
    }
  },
  "legacy-application-maintenance": {
    "title": "A contained change for an established application",
    "handoff": "Give the maintainer a narrow diff, a characterization test and notes on affected callers. Keep migration and major architecture choices with the application owner.",
    "photo": {
      "src": "/service-editorial/legacy-application-maintenance.jpg",
      "alt": "Team member working on a contained change for an established application"
    }
  },
  "next-js-application-development": {
    "title": "A Next.js route and API handoff",
    "handoff": "Record the affected route, cache behavior and worker or API contract. Include approved preview checks for the route and any consuming client, with unresolved performance or deployment decisions left to the tech lead.",
    "photo": {
      "src": "/service-editorial/next-js-application-development.jpg",
      "alt": "Team member working on a Next.js route and API handoff"
    }
  },
  "mobile-app-development": {
    "title": "A mobile preview with device and version notes",
    "handoff": "Share the tested OS versions, navigation cases and expected behavior for interruption or stale data. Document release approvals and give your product team a known-issues list.",
    "photo": {
      "src": "/service-editorial/mobile-app-development.jpg",
      "alt": "Team member working on a mobile preview with device and version notes"
    }
  },
  "wordpress-engineering": {
    "title": "An editor-ready preview and restoration notes",
    "handoff": "Show the approved block or template in the staging instance and check the editor view as well as published output. Include affected plugins and rollback notes so the site owner can schedule the release.",
    "photo": {
      "src": "/service-editorial/wordpress-engineering.jpg",
      "alt": "Team member working on an editor-ready preview and restoration notes"
    }
  },
  "data-pipeline-development": {
    "title": "A pipeline change with data checks attached",
    "handoff": "Map field changes and source timestamps, then compare a sample of transformed records with the previous run. Document duplicate, late-arrival and retry behavior and give the data owner the reconciliation results.",
    "photo": {
      "src": "/service-editorial/data-pipeline-development.jpg",
      "alt": "Team member working on a pipeline change with data checks attached"
    }
  },
  "react-frontend-development": {
    "title": "A component change the design and engineering owners can inspect",
    "handoff": "Give the review group a preview with loading, empty, error and keyboard states. Include viewport checks and the affected tokens and props, with release and design sign-off recorded separately.",
    "photo": {
      "src": "/service-editorial/react-frontend-development.jpg",
      "alt": "Team member working on a component change the design and engineering owners can inspect"
    }
  }
};

export const serviceGroups = [
  [
    "application-engineering",
    "Applications and interfaces",
    [
      "next-js-application-development",
      "react-frontend-development",
      "node-js-api-development",
      "mobile-app-development"
    ]
  ],
  [
    "platform-delivery",
    "Commerce and content platforms",
    [
      "shopify-theme-development",
      "wordpress-engineering",
      "legacy-application-maintenance"
    ]
  ],
  [
    "quality-and-operations",
    "Quality and delivery operations",
    [
      "devops-release-support",
      "qa-automation-engineering",
      "data-pipeline-development"
    ]
  ]
] as const;
