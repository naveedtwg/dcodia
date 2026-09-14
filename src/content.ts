export const company = {
  name: "OneOrbit Systems",
  short: "OneOrbit",
  tagline: "Software and AI systems that stay in orbit.",
  location: "Lahore, Pakistan",
  email: "hello@oneorbitsystems.com",
  phoneDisplay: "+92 301 0409987",
  phoneHref: "tel:+923010409987",
  whatsappHref: "https://wa.me/923010409987",
  worktreUrl: "https://welcome.worktre.com/",
  worktreAppUrl: "https://worktre.com/",
  worktreEmail: "info@worktre.com",
} as const;

export const nav = [
  { to: "/services", label: "Services" },
  { to: "/worktre", label: "WorkTre" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    id: "web",
    number: "01",
    title: "Web applications",
    summary:
      "Customer portals, admin systems, and operational dashboards that your team can actually run.",
    points: [
      "Business web apps with auth, roles, and reporting",
      "Public sites that convert visitors into inquiries",
      "APIs and integrations with the tools you already use",
    ],
  },
  {
    id: "ecommerce",
    number: "02",
    title: "Ecommerce systems",
    summary:
      "Storefronts, catalogs, checkout, and the admin behind them — D2C shops and B2B order portals you can actually run.",
    points: [
      "Catalog, cart, checkout, and order management",
      "Inventory, COD, and courier flows for local commerce",
      "Dealer / wholesale portals with price lists and bulk orders",
    ],
  },
  {
    id: "saas",
    number: "03",
    title: "SaaS products",
    summary:
      "From first paying user to a product you can sell. We have done this with WorkTre and apply the same discipline to yours.",
    points: [
      "MVP scope that ships in weeks, not a year of discovery",
      "Billing, onboarding, and tenant-ready architecture",
      "Product design that sales and support can explain",
    ],
  },
  {
    id: "internal",
    number: "04",
    title: "Internal tools & desktop",
    summary:
      "Windows and web tools for attendance, ops, and field teams — the same class of software behind WorkTre.",
    points: [
      "Desktop companions that stay in sync with the cloud",
      "Workforce, HR, and operations workflows",
      "Handover, training, and retainers after launch",
    ],
  },
  {
    id: "ai",
    number: "05",
    title: "AI systems & generation",
    summary:
      "We design and generate AI-powered systems that live inside real software — assistants, document intelligence, and automations you can run, not a slide deck.",
    points: [
      "Custom copilots and assistants wired into your product and data",
      "Generation pipelines for documents, knowledge, code-adjacent modules, and reports",
      "Agent-style workflows with retrieval, tools, and human approval where it matters",
    ],
  },
] as const;

export const buildSystems = [
  {
    id: "storefront",
    title: "Ecommerce storefront",
    text: "Catalog, cart, checkout, and an admin for products, prices, and orders. Built for a team that will run it every day.",
  },
  {
    id: "b2b",
    title: "B2B / dealer portal",
    text: "Logged-in ordering with price lists, credit terms, and bulk carts — for distributors and wholesale, not a pretty brochure shop.",
  },
  {
    id: "inventory",
    title: "Inventory & warehouse",
    text: "Stock by location, receipts, low-stock alerts, and a count you can trust before the next purchase order.",
  },
  {
    id: "fulfillment",
    title: "Order & fulfillment",
    text: "Pick, pack, COD, and courier handoff. Status the customer can see. Exceptions a person can clear.",
  },
  {
    id: "portal",
    title: "Customer / account portal",
    text: "Orders, invoices, tickets, and documents behind login — the app your clients return to after the sale.",
  },
  {
    id: "booking",
    title: "Booking & appointments",
    text: "Calendars, staff, deposits, and reminders. Clinics, salons, trainers, and field visits — not a generic calendar widget.",
  },
  {
    id: "billing",
    title: "Billing & invoicing",
    text: "Quotes, invoices, payments, and ageing. Tie it to orders or retainers so finance is not a second spreadsheet.",
  },
  {
    id: "crm",
    title: "Sales pipeline",
    text: "Leads, follow-ups, and a board your sales team will actually open. Useful when WhatsApp is the current CRM.",
  },
] as const;

export const aiBriefs = [
  {
    title: "HR policy assistant",
    need: "Policies live in PDFs and chat. The same questions come back every week.",
    system:
      "A retrieval assistant on your documents, with citations and a human fallback when it is unsure.",
  },
  {
    title: "Attendance exception drafts",
    need: "Managers spend mornings chasing missing punches, overtime, and shift clashes.",
    system:
      "A daily digest that drafts exception notes from time data — including around WorkTre — for a person to approve.",
  },
  {
    title: "Document intake into your app",
    need: "Invoices, CVs, or forms are retyped by hand into the system you already run.",
    system:
      "A generation pipeline that extracts fields, waits for approval, and writes into your product or ops tool.",
  },
] as const;

export const worktreCase = {
  problem:
    "Growing teams still run attendance, payroll, and HR in spreadsheets and chat.",
  built:
    "A workforce platform with attendance, payroll, HR, and a Windows desktop companion that stays honest when the browser is closed.",
  market:
    "Sold as its own product. Demos and pricing live on welcome.worktre.com — this studio site is the company that builds it.",
} as const;

export const process = [
  {
    step: "01",
    title: "Brief",
    text: "One working session. We pin down users, constraints, and what “done” means before anyone writes code.",
  },
  {
    step: "02",
    title: "Scope",
    text: "A written proposal and statement of work. Fixed milestones. No unpaid trial builds.",
  },
  {
    step: "03",
    title: "Build",
    text: "Weekly demos on a staging URL. AI accelerates generation; you still see working software every week, not a pile of prompts.",
  },
  {
    step: "04",
    title: "Launch",
    text: "Production handover, documentation, and a support window. Retainers if you want us on the orbit.",
  },
] as const;

export const worktreModules = [
  {
    title: "Attendance",
    short: "Time, shifts, overtime",
    text: "Live time tracking, shifts, overtime, time-off, and mobile check-in for office and remote teams.",
  },
  {
    title: "Payroll",
    short: "Pay tied to time data",
    text: "Salary calculations tied to attendance, payslips, tax reporting, and structures that match how you actually pay people.",
  },
  {
    title: "HR",
    short: "Records and onboarding",
    text: "Employee records, documents, onboarding, performance, and org structure in one system.",
  },
  {
    title: "Desktop app",
    short: "Windows companion",
    text: "A Windows companion that keeps attendance honest when the browser is closed — built and shipped by us.",
  },
] as const;

export const projectTypes = [
  "Web application",
  "Ecommerce system",
  "SaaS product / MVP",
  "Internal tool or desktop app",
  "AI system / generation",
  "WorkTre implementation",
  "Something else",
] as const;
