// Official Salesforce Administrator (ADM-201) exam guide domains and weights.
// Double-check the exact current weighting on Trailhead before your exam date,
// in case Salesforce revises the blueprint.
const CATEGORIES = [
  { id: "config", name: "Configuration and Setup", weight: 20, icon: "⚙️" },
  { id: "objects", name: "Object Manager & Lightning App Builder", weight: 20, icon: "🧩" },
  { id: "sales", name: "Sales and Marketing Applications", weight: 12, icon: "💼" },
  { id: "service", name: "Service and Support Applications", weight: 11, icon: "🎧" },
  { id: "productivity", name: "Productivity and Collaboration", weight: 7, icon: "🤝" },
  { id: "data", name: "Data and Analytics Management", weight: 14, icon: "📊" },
  { id: "automation", name: "Workflow/Process Automation", weight: 16, icon: "🔀" },
];

// Suggested learning order for the Adventure Map: foundational/heavier domains
// first, lighter ones last. Independent from CATEGORIES' exam-guide order above.
const STAGE_ORDER = ["config", "objects", "automation", "data", "sales", "service", "productivity"];

// Companion characters. Pick one to accompany you through the Adventure Map —
// your companion's portrait and level stay with you; its coaching message
// after each quiz just adapts to how you scored.
const CHARACTERS = [
  {
    id: "astro",
    name: "Astro",
    role: "The Explorer",
    tagline: "Charts new territory and treats every wrong answer as a data point, not a defeat.",
    icon: `<svg viewBox="0 0 100 100"><path d="M50 8 L68 55 L50 92 L32 55 Z" fill="#ff6d00"/><circle cx="50" cy="45" r="14" fill="#fff"/><circle cx="50" cy="45" r="8" fill="#1565c0"/><path d="M32 55 L15 70 L28 62 Z" fill="#ffab40"/><path d="M68 55 L85 70 L72 62 Z" fill="#ffab40"/></svg>`
  },
  {
    id: "codey",
    name: "Codey",
    role: "The Builder",
    tagline: "Loves taking Flows and automations apart to see exactly how they fit together.",
    icon: `<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="34" fill="#6d4c41"/><circle cx="26" cy="28" r="12" fill="#6d4c41"/><circle cx="74" cy="28" r="12" fill="#6d4c41"/><circle cx="38" cy="52" r="6" fill="#fff"/><circle cx="62" cy="52" r="6" fill="#fff"/><circle cx="38" cy="52" r="2.5" fill="#212121"/><circle cx="62" cy="52" r="2.5" fill="#212121"/><path d="M40 68 Q50 76 60 68" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
  },
  {
    id: "cloudy",
    name: "Cloudy",
    role: "The Connector",
    tagline: "Always thinking about how people, records, and permissions flow through the org.",
    icon: `<svg viewBox="0 0 100 100"><path d="M25 65 Q10 65 10 50 Q10 36 25 36 Q28 20 46 20 Q62 20 66 34 Q82 34 82 52 Q82 65 68 65 Z" fill="#00a1e0"/><circle cx="38" cy="48" r="4" fill="#fff"/><circle cx="58" cy="48" r="4" fill="#fff"/><path d="M40 58 Q50 52 60 58" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`
  },
  {
    id: "einstein",
    name: "Einstein",
    role: "The Strategist",
    tagline: "Sees the big picture on exam day, but never skips the fine print.",
    icon: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#f4b400"/><path d="M30 45 Q40 30 50 45 Q60 30 70 45" stroke="#3e2723" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="38" cy="58" r="5" fill="#3e2723"/><circle cx="62" cy="58" r="5" fill="#3e2723"/><path d="M35 72 Q50 82 65 72" stroke="#3e2723" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`
  }
];

// Persistent level tiers (independent of a single quiz attempt's score-based rank).
const LEVEL_TITLES = [
  { minLevel: 1, title: "Scout" },
  { minLevel: 4, title: "Explorer" },
  { minLevel: 7, title: "Adventurer" },
  { minLevel: 10, title: "Ranger" },
  { minLevel: 14, title: "Mountaineer" },
  { minLevel: 18, title: "Expeditioner" },
  { minLevel: 23, title: "Legend" }
];

// Step-by-step study plan for the Salesforce Administrator (ADM-201) exam.
// Exam logistics (length, timing, passing score) reflect the typical current
// format — always confirm the exact numbers on the official Trailhead
// Certification exam guide before you schedule, since Salesforce can revise them.
const ROADMAP = [
  {
    phase: 0,
    title: "Set up your practice space",
    tab: "Notes",
    summary: "Get a free hands-on environment before you dive into content — this app teaches concepts, but you also need to click around a real org.",
    items: [
      "Sign up for a free Trailhead Playground or Developer Edition org if you don't already have one you can experiment in.",
      "Create a Trailhead account (if you don't have one) — some concepts click faster after a matching hands-on Trailhead module.",
      "Pick your companion in the Adventure tab and take a look at the map — that's your path through all 7 exam domains."
    ]
  },
  {
    phase: 1,
    title: "Learn each domain's foundations",
    tab: "Notes",
    summary: "Work through the Notes tab one domain at a time, heaviest-weighted first (Configuration & Setup and Object Manager are 20% each).",
    items: [
      "Read every topic's bullet points in the Notes tab for a domain before moving to Flashcards for it.",
      "For anything unfamiliar, pause and look it up hands-on in your practice org or on Trailhead — reading alone won't build muscle memory for a click-heavy tool.",
      "Don't rush Configuration & Setup and Object Manager — together they're 40% of the exam."
    ]
  },
  {
    phase: 2,
    title: "Drill active recall with Flashcards",
    tab: "Flashcards",
    summary: "Flip through the Flashcards for a domain until you can answer most of them without hesitating, then mark the rest as 'still learning'.",
    items: [
      "Filter Flashcards by category and go through the full deck for the domain you just read about.",
      "Use the 'Still learning' / 'Got it' buttons honestly — the point is to surface what you don't know yet, not to feel good.",
      "Revisit the 'Needs Review' filter every few days until it's empty for that domain."
    ]
  },
  {
    phase: 3,
    title: "Clear each stage on the Adventure Map",
    tab: "Adventure",
    summary: "Take the category quiz for that domain in the Adventure tab. Aim for 70%+ to clear the stage and unlock the next one.",
    items: [
      "Don't memorize answers — read every explanation, even on questions you got right.",
      "If a stage doesn't clear on the first try, go back to Notes/Flashcards for just the topics you missed, not the whole domain.",
      "Clear all 7 stages at least once before moving to full simulations."
    ]
  },
  {
    phase: 4,
    title: "Attack your weak spots",
    tab: "Adventure",
    summary: "Every miss quietly goes into your Review Mistakes bank. Clear it out instead of letting it pile up.",
    items: [
      "Run the 'Review Mistakes' quiz whenever it has questions in it — it disappears from the bank once you answer a question correctly again.",
      "Check your per-category best scores on the map — anything under 70% is worth another pass through Notes for that domain.",
      "Repeat category quizzes (they reshuffle each time) until you're consistently scoring 80%+."
    ]
  },
  {
    phase: 5,
    title: "Simulate the real exam",
    tab: "Adventure",
    summary: "The real ADM-201 exam is typically ~60 scored multiple-choice/multiple-select questions in 105 minutes, needing roughly 65% correct to pass.",
    items: [
      "Run the Mixed quiz mode (a random cross-domain set) repeatedly in your final week, timing yourself at roughly 1.5–2 minutes per question.",
      "Simulate real conditions once or twice: no notes open, no pausing, answer every question even when unsure (there's no penalty for guessing on the real exam).",
      "Confirm the current fee, question count, and passing score on the official Salesforce Certification site before you register — these details are periodically revised."
    ]
  },
  {
    phase: 6,
    title: "Exam week and exam day",
    tab: "Roadmap",
    summary: "Logistics matter as much as knowledge in the final stretch.",
    items: [
      "Schedule the exam (online proctored or a testing center) once your weakest domain is consistently scoring 80%+.",
      "The night before: light review only — skim Notes for your two weakest domains, don't cram new material.",
      "On exam day: read every question twice, flag uncertain ones and return to them, and manage your time so you're not rushing the last 10 questions.",
      "If you don't pass: it's not a one-shot deal. Review your score report by domain, and go straight back to the weakest ones in this app."
    ]
  }
];

const NOTES = [
  {
    cat: "config",
    title: "Configuration and Setup",
    points: [
      "Company Information stores org-wide details: fiscal year start, default locale/language, currency, business hours, and holidays.",
      "Single Currency vs Multi-Currency orgs (multi-currency lets each record use its own currency and adds a Conversion Rate table).",
      "A user record requires a unique username (email format) and exactly one Profile; users are never deleted, only deactivated or frozen.",
      "Roles control visibility up the hierarchy; Profiles set baseline object/field/app permissions; Permission Sets and Permission Set Groups add extra, additive-only access on top of a Profile.",
      "Delegated Administration lets specific non-admin users manage a scoped set of users/roles and custom objects without full admin rights.",
      "Login Hours (Profile-level) block login entirely outside allowed times; Login IP Ranges (Profile-level) block login from outside the range; Trusted IP Ranges (org-wide) don't block login but skip extra identity verification.",
      "Permission Set Licenses grant access to specific add-on features/products not included in a user's base license.",
      "Field-Level Security always overrides Page Layout field visibility — a field hidden by FLS never shows on any layout.",
      "Field History Tracking covers up to 20 fields per object, retained according to the org's data retention policy.",
      "Sandboxes: Developer (small, config/code only), Developer Pro (larger storage), Partial Copy (config + a data sample), Full (complete copy of production, longest refresh interval).",
      "Deployment tools: Change Sets (point-and-click, same Salesforce instance only), Metadata API / Salesforce CLI (scriptable, any org), Packages (versioned, reusable)."
    ]
  },
  {
    cat: "objects",
    title: "Object Manager & Lightning App Builder",
    points: [
      "Relationship types: Lookup (loose, independent security, no cascade delete by default), Master-Detail (tight, inherits parent security, cascade delete, supports Roll-Up Summary fields), Many-to-Many (a junction object with two Master-Detail relationships), Hierarchical (User object only, e.g. Manager field).",
      "Roll-Up Summary fields only work across Master-Detail relationships and are capped at 25 per object.",
      "Record Types let one object present different picklist values and Page Layouts for different business processes (e.g., Individual vs Business Accounts).",
      "Schema Builder gives a visual, drag-and-drop canvas of objects, fields, and relationships.",
      "Dynamic Forms place individual fields directly on a Lightning record page, each with its own visibility filter, instead of an all-or-nothing Page Layout section.",
      "Dynamic Actions show/hide individual quick actions on a record page based on filter criteria, without separate layouts per scenario.",
      "Lightning App Builder builds Lightning Pages (Home, App, Record) which can be activated/assigned to specific apps, profiles, or record types.",
      "Compact Layouts control which fields appear in the highlights panel of a record, consistently across Lightning Experience and the Salesforce Mobile App.",
      "Custom Apps group related tabs/objects in the App Launcher; AppExchange packages can be Unmanaged (fully editable, no upgrade path) or Managed (upgradeable, some components locked)."
    ]
  },
  {
    cat: "sales",
    title: "Sales and Marketing Applications",
    points: [
      "Lead Conversion creates an Account and a Contact, and optionally an Opportunity; Lead Assignment Rules route new/imported Leads by criteria; Web-to-Lead captures leads from external web forms.",
      "Opportunities track Stage, Amount, and Close Date; Sales Path highlights key fields/guidance per stage.",
      "Opportunity Products (Line Items), tied to a Price Book, let a single Opportunity carry multiple priced products; Schedules support revenue/quantity scheduling over time.",
      "Campaigns track marketing initiatives; Campaign Members and Campaign Influence attribute Leads/Opportunities back to the campaigns that influenced them; Campaign Hierarchies roll up child campaign metrics into a parent.",
      "Duplicate Management uses Matching Rules (define what counts as a duplicate) plus Duplicate Rules (define the action: block, alert, or report).",
      "Collaborative Forecasting rolls up Opportunity data into forecasts that managers can review and adjust; Quotes generate a formal, shareable proposal document from Opportunity Products."
    ]
  },
  {
    cat: "service",
    title: "Service and Support Applications",
    points: [
      "Cases can arrive from multiple Case Origins (Email, Web, Phone); Case Assignment Rules route new cases, Escalation Rules escalate based on time/criteria, and Auto-Response Rules send automatic replies.",
      "Support Processes, paired with Page Layouts and Record Types, let different case types follow their own status lifecycle and appearance.",
      "Salesforce Knowledge stores reusable Articles organized by Data Categories, so agents (and customers) can find relevant content by topic.",
      "Omni-Channel routes any type of real-time work (cases, chats, leads) to the best available, capacity-appropriate agent using Queues and Routing Configurations.",
      "Entitlements and Milestones enforce SLAs, such as guaranteed first-response or resolution times, and can trigger escalation when a milestone is at risk."
    ]
  },
  {
    cat: "productivity",
    title: "Productivity and Collaboration",
    points: [
      "Chatter provides feeds, @mentions, Groups, and following records/people for internal collaboration.",
      "Activities (Tasks and Events) show up on a record's Activity Timeline; recurring tasks/events and reminders are supported.",
      "Email integrations (Outlook, Gmail, Einstein Activity Capture) let users log emails/events to records directly from their inbox without manual entry.",
      "Quip embeds live, collaborative documents, spreadsheets, or checklists directly onto Salesforce records.",
      "Compact Layouts (see Object Manager notes) also drive what a user sees first on mobile, since mobile relies on the same record page framework as desktop Lightning."
    ]
  },
  {
    cat: "data",
    title: "Data and Analytics Management",
    points: [
      "Data Import Wizard: point-and-click, up to 50,000 records, supports insert/update/upsert, no delete — good for simple standard-object imports.",
      "Data Loader: handles up to 5 million records, supports insert/update/upsert/delete/hard delete/export — needed for custom objects, complex relationships, or large volumes.",
      "External ID fields (marked unique/external ID) enable Upsert operations that match on a value from another system instead of the Salesforce record ID.",
      "Deleted records sit in the Recycle Bin for 15 days before permanent deletion (subject to storage limits).",
      "Report formats: Tabular (simple list), Summary (grouped with subtotals), Matrix (grouped by rows AND columns), Joined (multiple report blocks in one report).",
      "Cross Filters filter based on the presence/absence of related records (e.g., Accounts WITHOUT Opportunities); Bucket Fields group values into custom categories on the fly without changing the underlying data.",
      "Dynamic Dashboards can run as the viewing user, so each person only sees data they personally have access to, instead of the dashboard owner's access.",
      "Reports and Dashboards live in folders whose sharing settings (View/Edit/Manage) control who can see or modify them, and can be scheduled to refresh/email automatically."
    ]
  },
  {
    cat: "automation",
    title: "Workflow/Process Automation",
    points: [
      "Flow Builder is the current standard automation tool: Screen Flow (guided user interaction), Record-Triggered Flow (before-save or after-save), Scheduled Flow (runs in bulk on a schedule), Autolaunched Flow (no user interaction), Platform Event-Triggered Flow (reacts to real-time events).",
      "Workflow Rules and Process Builder are legacy tools, retired for new builds — Salesforce recommends migrating existing automation to Flow.",
      "Approval Processes route records through one or more Approval Steps, each with its own entry criteria and assigned approver(s) (a user, the owner's manager, or a queue), plus actions on approve/reject/recall.",
      "Order of execution (simplified): system validation rules run first, then before-save Flows/Apex triggers, then the record saves, then after-save Flows/Apex triggers, then legacy Workflow Rules, then any Processes/Flows those trigger, then assignment/escalation rules.",
      "Common automation actions across tools: Email Alerts, Field Updates, Task creation, and Outbound Messages (sends data to an external endpoint)."
    ]
  }
];

const FLASHCARDS = [
  // Configuration and Setup
  { id: "f001", cat: "config", q: "What are the three Organization-Wide Default (OWD) options?", a: "Private, Public Read Only, and Public Read/Write." },
  { id: "f002", cat: "config", q: "Can Sharing Rules make access more restrictive than OWD?", a: "No — Sharing Rules can only open up (widen) access, never restrict it." },
  { id: "f003", cat: "config", q: "What wins when Field-Level Security and a Page Layout disagree about a field?", a: "Field-Level Security always wins; a hidden field never shows on any layout." },
  { id: "f004", cat: "config", q: "What is required on every user record?", a: "A unique username (email format) and exactly one Profile." },
  { id: "f005", cat: "config", q: "Can you delete a Salesforce user?", a: "No, users can only be deactivated (or frozen) — never deleted." },
  { id: "f006", cat: "config", q: "What's the difference between a Profile and a Permission Set?", a: "Every user has exactly one Profile (baseline access); Permission Sets/Permission Set Groups grant additional, additive-only access on top of it." },
  { id: "f007", cat: "config", q: "Which sandbox type includes a complete copy of production data and takes the longest to refresh?", a: "Full Sandbox." },
  { id: "f008", cat: "config", q: "Which sandbox type is smallest and includes only configuration/metadata, no data?", a: "Developer Sandbox." },
  { id: "f009", cat: "config", q: "What tool deploys metadata via script/CLI across any org, not just same-instance?", a: "Metadata API / Salesforce CLI." },
  { id: "f010", cat: "config", q: "What grants implicit access upward to a user's managers?", a: "The Role Hierarchy." },
  { id: "f011", cat: "config", q: "What blocks a user from logging in during certain hours, even with correct credentials?", a: "Login Hours, set at the Profile level." },
  // Object Manager & Lightning App Builder
  { id: "f012", cat: "objects", q: "Which relationship type supports Roll-Up Summary fields?", a: "Master-Detail relationships only." },
  { id: "f013", cat: "objects", q: "What happens to child records in a Master-Detail relationship when the parent is deleted?", a: "They are cascade-deleted along with the parent." },
  { id: "f014", cat: "objects", q: "What lets an admin place a single field directly on a Lightning record page with its own visibility rule?", a: "Dynamic Forms." },
  { id: "f015", cat: "objects", q: "What lets an admin show/hide a quick action on a record page based on criteria?", a: "Dynamic Actions." },
  { id: "f016", cat: "objects", q: "What's the difference between an Unmanaged and a Managed package from AppExchange?", a: "Unmanaged packages are fully editable with no upgrade path; Managed packages are upgradeable but have some locked components." },
  { id: "f017", cat: "objects", q: "What relationship type must be used to build a many-to-many relationship?", a: "A junction object with two Master-Detail relationships, one to each object." },
  { id: "f018", cat: "objects", q: "What relationship field type is only available on the User object?", a: "A Hierarchical relationship (e.g., a Manager field)." },
  { id: "f019", cat: "objects", q: "What feature lets one object have different picklist values and Page Layouts depending on business process?", a: "Record Types." },
  { id: "f020", cat: "objects", q: "What is the maximum number of Roll-Up Summary fields per object?", a: "25." },
  { id: "f021", cat: "objects", q: "What tool visually displays objects and their relationships for editing?", a: "Schema Builder." },
  { id: "f022", cat: "objects", q: "Which relationship type inherits security/sharing from its parent record?", a: "Master-Detail — child records inherit the parent's sharing; Lookup relationships have independent security." },
  // Sales and Marketing
  { id: "f023", cat: "sales", q: "What does converting a Lead typically create?", a: "An Account, a Contact, and optionally an Opportunity." },
  { id: "f024", cat: "sales", q: "What tool captures leads directly from an external website form?", a: "Web-to-Lead." },
  { id: "f025", cat: "sales", q: "What routes new or imported Leads to the correct owner/queue automatically?", a: "Lead Assignment Rules." },
  { id: "f026", cat: "sales", q: "What lets an Opportunity include multiple priced products?", a: "Opportunity Products (Line Items) tied to a Price Book." },
  { id: "f027", cat: "sales", q: "What feature attributes Lead/Opportunity credit back to the Campaigns that influenced them?", a: "Campaign Influence." },
  { id: "f028", cat: "sales", q: "What rolls up statistics from related child campaigns into one parent campaign?", a: "Campaign Hierarchy." },
  // Service and Support
  { id: "f029", cat: "service", q: "What routes any type of real-time work (cases, chats, leads) to the best available agent?", a: "Omni-Channel, using Queues and Routing Configurations." },
  { id: "f030", cat: "service", q: "What enforces SLAs like first-response time on a Case?", a: "Entitlements and Milestones." },
  { id: "f031", cat: "service", q: "Where are reusable, categorized help articles stored?", a: "Salesforce Knowledge, organized by Data Categories." },
  { id: "f032", cat: "service", q: "What automatically escalates a Case that meets time/criteria conditions?", a: "Escalation Rules." },
  { id: "f033", cat: "service", q: "What automatically emails a customer as soon as their case is created?", a: "Auto-Response Rules." },
  { id: "f034", cat: "service", q: "What combination lets different case types follow their own lifecycle, statuses, and layout?", a: "Support Processes paired with Record Types and Page Layouts." },
  // Productivity and Collaboration
  { id: "f035", cat: "productivity", q: "What lets users collaborate around a shared topic or project inside Salesforce?", a: "Chatter Groups." },
  { id: "f036", cat: "productivity", q: "What shows a record's related Tasks and Events in one place?", a: "The Activity Timeline." },
  { id: "f037", cat: "productivity", q: "What integration embeds live collaborative documents directly on Salesforce records?", a: "Quip." },
  { id: "f038", cat: "productivity", q: "What controls which fields show in a record's highlights panel on desktop and mobile?", a: "Compact Layouts." },
  // Data and Analytics Management
  { id: "f039", cat: "data", q: "What is the maximum number of records the Data Import Wizard supports per import?", a: "50,000 records." },
  { id: "f040", cat: "data", q: "Which data tool supports delete, hard delete, and up to 5 million records?", a: "Data Loader." },
  { id: "f041", cat: "data", q: "What field type enables an Upsert operation against an external system's ID?", a: "An External ID field (marked as unique/external ID)." },
  { id: "f042", cat: "data", q: "How long do deleted records stay in the Recycle Bin?", a: "15 days, before permanent deletion (subject to storage limits)." },
  { id: "f043", cat: "data", q: "What are the four standard report formats?", a: "Tabular, Summary, Matrix, and Joined." },
  { id: "f044", cat: "data", q: "What does a Cross Filter do in a report?", a: "Filters records based on the presence or absence of related records (e.g., Accounts WITHOUT Opportunities)." },
  { id: "f045", cat: "data", q: "What lets a dashboard component show data based on each viewer's own access?", a: "Setting the dashboard/component to run as a Dynamic Dashboard (viewer's access)." },
  { id: "f046", cat: "data", q: "What combination of rules identifies and handles duplicate records?", a: "Matching Rules (define a duplicate) plus Duplicate Rules (define the action: block, alert, or report)." },
  // Workflow/Process Automation
  { id: "f047", cat: "automation", q: "What is the current recommended tool for building automation in Salesforce?", a: "Flow Builder (Workflow Rules and Process Builder are legacy/retired for new builds)." },
  { id: "f048", cat: "automation", q: "Name the four common automation action types across Salesforce tools.", a: "Email Alerts, Field Updates, Tasks, and Outbound Messages." },
  { id: "f049", cat: "automation", q: "What kind of Flow guides a user through screens to collect input?", a: "A Screen Flow." },
  { id: "f050", cat: "automation", q: "What triggers a Record-Triggered Flow?", a: "A record being created, updated, or deleted." },
  { id: "f051", cat: "automation", q: "What kind of Flow runs in bulk on a schedule instead of reacting to a single record edit?", a: "A Scheduled Flow." },
  { id: "f052", cat: "automation", q: "What defines who approves a record at each stage of an Approval Process?", a: "Approval Steps, each with its own entry criteria and assigned approver(s)." },
  { id: "f053", cat: "automation", q: "What kind of Flow runs entirely in the background with no screens?", a: "An Autolaunched Flow." },
  { id: "f054", cat: "automation", q: "What should legacy Workflow Rules and Process Builder automations eventually be migrated to?", a: "Flow (Flow Builder), since those legacy tools are retired for new automation." },
  { id: "f055", cat: "automation", q: "What lets a Flow react to real-time messages published across systems?", a: "A Platform Event-Triggered Flow." }
];

const QUIZ = [
  // Configuration and Setup (15)
  { id: "q001", cat: "config", q: "An admin needs to prevent all users from seeing Opportunities except the owner and their managers, then selectively open access to the Finance team. What should they configure first?", options: ["Set the Opportunity Org-Wide Default to Private", "Create a Sharing Rule for the Finance team", "Remove the Opportunity object from the Finance profile", "Create a Permission Set restricting Opportunity access"], answer: 0, explanation: "OWD is the baseline. Set it to Private first, then use a Sharing Rule to open access to Finance — sharing rules can only widen access beyond OWD, so OWD must be restrictive first." },
  { id: "q002", cat: "config", q: "A field is hidden via Field-Level Security for the Sales profile, but a custom Page Layout has that field marked as visible. What happens?", options: ["The field is visible because Page Layout settings override FLS", "The field is hidden because FLS always overrides Page Layout visibility", "The field is visible only in Salesforce Classic", "Salesforce throws a configuration error"], answer: 1, explanation: "Field-Level Security always wins over Page Layout field settings — if FLS hides a field, no layout can override that." },
  { id: "q003", cat: "config", q: "A user should be able to deactivate other users and reassign their records, but should not have full System Administrator access. What is the best solution?", options: ["Give them the System Administrator profile", "Set up Delegated Administration", "Create a Sharing Rule granting admin access", "Add them to the role hierarchy above all users"], answer: 1, explanation: "Delegated Administration lets specific non-admin users manage users/roles and certain custom objects without granting full admin rights." },
  { id: "q004", cat: "config", q: "Which statement about Permission Sets is correct?", options: ["They can revoke access granted by a Profile", "Each user can only have one Permission Set", "They are additive — they only grant, never remove, access", "They replace the need for a Profile"], answer: 2, explanation: "Permission Sets (and Permission Set Groups) are purely additive on top of the user's Profile; they cannot remove access." },
  { id: "q005", cat: "config", q: "Which sandbox type includes a complete copy of production data and takes the longest to refresh?", options: ["Developer Sandbox", "Developer Pro Sandbox", "Partial Copy Sandbox", "Full Sandbox"], answer: 3, explanation: "Full Sandbox copies all production data and metadata, and has the longest refresh interval of the sandbox types." },
  { id: "q006", cat: "config", q: "Which setting completely blocks a user from logging in outside a defined time window, even with correct credentials?", options: ["Login Hours", "Login IP Ranges", "Trusted IP Ranges", "Session Timeout"], answer: 0, explanation: "Login Hours (set on the Profile) restrict when a user can log in at all; outside those hours, login is blocked entirely." },
  { id: "q007", cat: "config", q: "What is the difference between Login IP Ranges and Trusted IP Ranges?", options: ["Login IP Ranges block login outside the range; Trusted IP Ranges don't block login but skip extra identity verification", "They are identical features", "Trusted IP Ranges block login; Login IP Ranges only log activity", "Login IP Ranges apply org-wide only; Trusted IP Ranges apply per profile only"], answer: 0, explanation: "Login IP Ranges (Profile-level) strictly block access from outside the range. Trusted IP Ranges (org-wide) don't block login but do skip additional identity verification when logging in from within the range." },
  { id: "q008", cat: "config", q: "What is a Permission Set License used for?", options: ["To grant access to specific add-on features/products not included in a user's base license", "To replace a Profile entirely", "To assign a Role to a user", "To increase storage limits"], answer: 0, explanation: "Permission Set Licenses grant access to specific features/products (e.g., certain add-ons) that aren't included in the user's base user license." },
  { id: "q009", cat: "config", q: "A new employee needs the exact same object/field/app access as an existing employee in the same job function. What is the fastest correct way to set this up?", options: ["Manually recreate every permission from scratch", "Assign the same Profile (and any Permission Sets) the existing employee has", "Temporarily grant System Administrator access", "Clone the existing employee's user record, including login history"], answer: 1, explanation: "Assigning the same Profile and Permission Set(s) as an existing user with the same job function is the standard, fastest way to replicate access." },
  { id: "q010", cat: "config", q: "Which statement about Roles is correct?", options: ["Roles control object-level CRUD permissions", "Roles determine what data a user can see through the role hierarchy and reporting structure", "Every user must have a unique Role", "Roles override Org-Wide Defaults"], answer: 1, explanation: "Roles primarily control visibility through the hierarchy (and reporting), not object/field CRUD permissions — that's the Profile/Permission Set's job." },
  { id: "q011", cat: "config", q: "What should an admin do before deactivating a user who owns many records and is the sole approver on active Approval Processes?", options: ["Nothing — deactivation is always safe", "Reassign their open records and approval responsibilities first", "Simply delete the user account", "Change their password"], answer: 1, explanation: "Best practice is to reassign ownership of records and approval responsibilities before deactivating, since a deactivated user can no longer act as an approver or be assigned new records." },
  { id: "q012", cat: "config", q: "Which statement about the Salesforce Mobile App admin settings is true?", options: ["Compact Layouts control the fields shown in the highlights panel on mobile and in Lightning", "Mobile settings require a separate license from desktop", "Page Layouts don't apply on mobile", "Reports cannot be viewed on mobile"], answer: 0, explanation: "Compact Layouts define which fields display in the record highlights panel, used both in Lightning Experience and the Salesforce Mobile App." },
  { id: "q013", cat: "config", q: "What does Field History Tracking allow, and what is a key limitation?", options: ["It tracks changes on unlimited fields, forever", "It tracks changes on up to 20 fields per object, retained per the org's data retention policy", "It tracks changes on any field automatically with no setup", "It only tracks changes made via API"], answer: 1, explanation: "Field History Tracking is limited to a set number of fields per object (up to 20 for most objects) and is retained per the org's history retention policy." },
  { id: "q014", cat: "config", q: "What happens to a user's records and permissions when the user is frozen (rather than deactivated)?", options: ["Records are automatically transferred to their manager", "The user cannot log in, but existing permissions and record ownership remain unchanged", "The user's records are deleted", "The user's role is automatically removed"], answer: 1, explanation: "Freezing blocks login immediately without changing any permission or ownership setup — useful for an immediate lockout before a full offboarding process." },
  { id: "q071", cat: "config", q: "What does Salesforce require most orgs to enforce for every direct UI login, as part of its security baseline?", options: ["Multi-Factor Authentication (MFA)", "IP Range restrictions on every profile", "A minimum of two Roles per user", "Field-Level Security on every custom field"], answer: 0, explanation: "Salesforce requires Multi-Factor Authentication (MFA) for direct UI logins as part of its baseline security requirements for customers." },

  // Object Manager & Lightning App Builder (15)
  { id: "q015", cat: "objects", q: "A roll-up summary field needs to sum an amount from child records onto a parent. What relationship is required?", options: ["Lookup", "Master-Detail", "Hierarchical", "Many-to-Many without a junction object"], answer: 1, explanation: "Roll-Up Summary fields only work across Master-Detail relationships." },
  { id: "q016", cat: "objects", q: "Which relationship type should be used to model a many-to-many relationship between two custom objects?", options: ["A single Lookup relationship", "A single Master-Detail relationship", "A junction object with two Master-Detail relationships", "A Hierarchical relationship"], answer: 2, explanation: "Many-to-many relationships are modeled using a junction object with a Master-Detail relationship to each of the two related objects." },
  { id: "q017", cat: "objects", q: "What is unique about a Hierarchical relationship field?", options: ["It can only be used on the User object, letting a user reference another user (e.g., their manager)", "It cascades deletes like Master-Detail", "It supports roll-up summaries", "It can only be created on custom objects"], answer: 0, explanation: "Hierarchical relationships are a special lookup type available only on the User object (commonly used for the Manager field)." },
  { id: "q018", cat: "objects", q: "An admin needs different picklist values and a different Page Layout for 'Individual' vs 'Business' Accounts. What should they use?", options: ["Two separate custom objects", "Record Types", "Two separate Profiles", "Validation Rules"], answer: 1, explanation: "Record Types let a single object present different picklist value sets and Page Layouts depending on business process." },
  { id: "q019", cat: "objects", q: "What is the maximum number of Roll-Up Summary fields allowed per object?", options: ["10", "25", "50", "Unlimited"], answer: 1, explanation: "Salesforce limits Roll-Up Summary fields to 25 per object." },
  { id: "q020", cat: "objects", q: "Which tool provides a visual, drag-and-drop way to view and modify object relationships across the org?", options: ["Schema Builder", "Object Manager list view", "Data Loader", "Report Builder"], answer: 0, explanation: "Schema Builder gives a visual canvas of objects, fields, and relationships that can be edited directly." },
  { id: "q021", cat: "objects", q: "What does a Dynamic Action allow an admin to do that a standard Page Layout action cannot?", options: ["Show/hide a specific quick action on a record page based on filter criteria", "Create a new custom object", "Change field-level security", "Modify sharing rules"], answer: 0, explanation: "Dynamic Actions let quick actions on a Lightning record page appear conditionally, based on filters, without needing multiple layouts." },
  { id: "q022", cat: "objects", q: "What is a key benefit of using Dynamic Forms instead of a traditional Page Layout for fields?", options: ["Each field can have its own visibility filter directly on the Lightning record page", "Dynamic Forms work in Salesforce Classic", "Dynamic Forms remove the need for Field-Level Security", "Dynamic Forms are required for all custom objects"], answer: 0, explanation: "Dynamic Forms let individual fields be placed on a Lightning page with their own component-level visibility rules, rather than an all-or-nothing Page Layout section." },
  { id: "q023", cat: "objects", q: "Where would an admin build a custom Lightning Home Page seen only by the Sales team?", options: ["Object Manager", "Lightning App Builder, then assign the page to a specific app/profile", "Setup > Company Information", "Data Loader"], answer: 1, explanation: "Lightning App Builder is used to build Home/App/Record pages, which can then be activated for specific apps, profiles, or record types." },
  { id: "q024", cat: "objects", q: "What happens to related child records when a Lookup-related parent record is deleted (default behavior)?", options: ["Child records are always deleted too", "Child records are typically NOT automatically deleted, based on the field's delete-behavior setting", "Child records automatically get a new parent", "The delete is always blocked"], answer: 1, explanation: "Lookup relationships don't cascade-delete by default; admins choose per-field whether deleting the parent clears the lookup, blocks deletion, or (in some cases) also deletes children." },
  { id: "q025", cat: "objects", q: "What determines whether a custom object's records inherit sharing/security from their parent record?", options: ["Whether the relationship to the parent is Master-Detail (inherits security) or Lookup (independent security)", "The object's label", "The number of fields on the object", "Whether Chatter is enabled"], answer: 0, explanation: "Master-Detail child records inherit OWD/sharing from their parent; Lookup-related records have independent security controlled by their own OWD/sharing settings." },
  { id: "q026", cat: "objects", q: "Which feature lets an admin package and distribute custom objects, fields, and Apex code to another org, with the ability to push upgrades later?", options: ["Change Sets", "A Managed Package", "Data Export", "Mass Transfer Records"], answer: 1, explanation: "Managed Packages support versioned upgrades pushed to subscriber orgs, unlike Change Sets (metadata moves within the org's own environments) or Unmanaged Packages (no upgrade path)." },
  { id: "q027", cat: "objects", q: "What controls which fields appear in a record's highlights panel, consistently on desktop and mobile?", options: ["Compact Layout", "Report Type", "Sharing Rule", "Escalation Rule"], answer: 0, explanation: "Compact Layouts define the fields shown in the highlights panel/summary area of a record, used both in Lightning Experience and the Salesforce Mobile App." },
  { id: "q028", cat: "objects", q: "An admin wants a quick action button to appear only when a Case's Status is 'Escalated'. What feature enables this on a Lightning record page?", options: ["Dynamic Actions with filter criteria", "A new Profile", "A Sharing Rule", "A Roll-Up Summary field"], answer: 0, explanation: "Dynamic Actions let quick actions show or hide based on filter criteria evaluated against the record, such as its Status field." },
  { id: "q072", cat: "objects", q: "An admin wants the 'Reason Lost' picklist to only show values relevant to the selected 'Industry' picklist on the same record. What should they configure?", options: ["A Field Dependency (controlling and dependent picklist fields)", "A Roll-Up Summary field", "A Master-Detail relationship", "A Validation Rule with no picklist logic"], answer: 0, explanation: "Field Dependencies let a dependent picklist show only a filtered subset of values based on the value chosen in a controlling field." },

  // Sales and Marketing Applications (12)
  { id: "q029", cat: "sales", q: "What does converting a Lead typically create?", options: ["Only a Contact", "An Account, a Contact, and optionally an Opportunity", "A Case and a Task", "A Campaign Member record"], answer: 1, explanation: "Lead conversion creates an Account and Contact, and can optionally create an Opportunity." },
  { id: "q030", cat: "sales", q: "What does a Lead Assignment Rule do?", options: ["Automatically routes new/imported Leads to the correct owner or queue based on criteria", "Converts Leads into Opportunities", "Merges duplicate Leads", "Sends an automatic email to the Lead"], answer: 0, explanation: "Assignment Rules evaluate criteria (like region or lead source) to route Leads to the right owner or queue." },
  { id: "q031", cat: "sales", q: "Which feature lets an Opportunity include multiple products with quantities and prices?", options: ["Opportunity Products (Line Items) with a Price Book", "Campaign Members", "Case Milestones", "Data Loader"], answer: 0, explanation: "Opportunity Products (Line Items), tied to a Price Book, let a single Opportunity include multiple line-item products with quantity/price." },
  { id: "q032", cat: "sales", q: "What is the purpose of Campaign Influence?", options: ["To track which Campaigns contributed to a Lead or Opportunity", "To assign Leads to sales reps", "To calculate sales tax on an Opportunity", "To schedule email sends"], answer: 0, explanation: "Campaign Influence attributes credit for Leads/Opportunities back to the Campaign(s) that influenced them, helping measure marketing ROI." },
  { id: "q033", cat: "sales", q: "What does a Campaign Hierarchy allow a marketer to do?", options: ["Roll up metrics like budget and responses from child campaigns into a parent campaign", "Prevent duplicate campaigns automatically", "Automatically assign leads to campaigns", "Restrict campaign visibility by role"], answer: 0, explanation: "Campaign Hierarchies let related campaigns (e.g., a webinar series) roll up aggregate statistics to a parent campaign." },
  { id: "q034", cat: "sales", q: "A sales rep needs a step-by-step guide of what to do at each Opportunity Stage. Which feature provides this?", options: ["Path (Sales Path)", "Chatter Groups", "Data Loader", "Report Subscriptions"], answer: 0, explanation: "Sales Path (Path) highlights key fields and shows guidance/best practices for the current stage of a record like an Opportunity." },
  { id: "q035", cat: "sales", q: "What is used to forecast future sales based on Opportunity data?", options: ["Collaborative Forecasting", "Knowledge Articles", "Omni-Channel Routing", "Field History Tracking"], answer: 0, explanation: "Collaborative Forecasting rolls up Opportunity data (by close date, stage, forecast category) into a forecast that sales managers can adjust and review." },
  { id: "q036", cat: "sales", q: "What is the primary purpose of a Quote on an Opportunity?", options: ["To generate a formal, shareable proposal of products and pricing for a customer", "To replace the need for Products/Price Books", "To automatically close the Opportunity", "To track internal approval only"], answer: 0, explanation: "Quotes let sales reps generate a formal document with product, pricing, and terms to send to a customer, synced from Opportunity Products." },
  { id: "q073", cat: "sales", q: "How many Standard Price Books can an org have, and how do custom Price Books relate to it?", options: ["Exactly one Standard Price Book; custom Price Books list a subset/variant of those products at different prices", "Unlimited Standard Price Books, one per region", "Zero — only custom Price Books exist", "One Standard Price Book per Opportunity record type"], answer: 0, explanation: "Every org has exactly one Standard Price Book holding the base list price for each product; custom Price Books reference those products at their own prices (e.g., per region or discount tier)." },
  { id: "q074", cat: "sales", q: "What does the Forecast Category on an Opportunity Stage typically drive?", options: ["How that Opportunity's amount rolls up into Collaborative Forecasting (e.g., Pipeline, Best Case, Commit, Closed)", "The Opportunity's Record Type", "The Price Book assigned to the Opportunity", "The Case Escalation Rule applied"], answer: 0, explanation: "Each Opportunity Stage maps to a Forecast Category, which determines how its amount is bucketed and rolled up in Collaborative Forecasting." },
  { id: "q075", cat: "sales", q: "What does an Opportunity Contact Role represent?", options: ["A person's role/influence in the buying decision for that specific Opportunity", "The Contact's Profile in Salesforce", "The Contact's Role in the org's Role Hierarchy", "A Permission Set assigned to the Contact"], answer: 0, explanation: "Contact Roles capture how a specific Contact is involved in an Opportunity (e.g., Decision Maker, Influencer), separate from Salesforce user Roles or Profiles." },
  { id: "q076", cat: "sales", q: "Why would an admin mark a product as 'Active: false' in the Product catalog?", options: ["To prevent it from being added to new Opportunities/Quotes while keeping historical records intact", "To permanently delete all historical references to it", "To automatically remove it from every existing Opportunity", "To hide it from Reports entirely"], answer: 0, explanation: "Deactivating a product blocks it from being added going forward, without breaking or deleting existing Opportunity Products that already reference it." },

  // Service and Support Applications (12)
  { id: "q037", cat: "service", q: "What is the purpose of an Entitlement in Service Cloud?", options: ["To track marketing campaign ROI", "To enforce SLAs like guaranteed response times on Cases", "To assign Leads to the correct owner", "To restrict which profiles can view Knowledge articles"], answer: 1, explanation: "Entitlements (with Milestones) enforce service-level agreements, such as first-response time commitments on Cases." },
  { id: "q038", cat: "service", q: "Which routing feature sends any type of incoming work (case, chat, lead) to the best available, most qualified agent in real time?", options: ["Assignment Rules", "Escalation Rules", "Omni-Channel", "Auto-Response Rules"], answer: 2, explanation: "Omni-Channel uses Queues and Routing Configurations to route real-time work items to available, qualified agents." },
  { id: "q039", cat: "service", q: "What is the purpose of a Case Escalation Rule?", options: ["Automatically escalate a case (e.g., reassign or notify) when it meets time/criteria conditions", "Convert a Case into a Lead", "Merge duplicate Cases", "Assign a new Case to a queue only"], answer: 0, explanation: "Escalation Rules watch for cases that meet certain criteria/age and automatically take action, such as reassigning or notifying a manager." },
  { id: "q040", cat: "service", q: "Which feature automatically sends an acknowledgment email to a customer as soon as their case is created?", options: ["Auto-Response Rules", "Escalation Rules", "Assignment Rules", "Web-to-Case only, with no rule needed"], answer: 0, explanation: "Auto-Response Rules send an automatic reply based on criteria, such as the case's origin or a Web-to-Case submission." },
  { id: "q041", cat: "service", q: "What lets multiple business units follow different case lifecycles with their own picklist values and layouts?", options: ["Support Processes combined with Record Types", "A single global Page Layout", "Chatter Groups", "Duplicate Rules"], answer: 0, explanation: "Support Processes (paired with Record Types and Page Layouts) let different case types follow their own status/lifecycle and appearance." },
  { id: "q042", cat: "service", q: "What organizes Knowledge Articles so agents and customers can find relevant content by topic?", options: ["Data Categories", "Campaign Hierarchies", "Report Folders", "Permission Set Groups"], answer: 0, explanation: "Data Categories classify Knowledge Articles (e.g., by product or topic) to make them easier to browse and filter." },
  { id: "q043", cat: "service", q: "What does a Milestone typically track within an Entitlement?", options: ["A required step/deadline in the case lifecycle, like 'First Response' or 'Resolution' time", "The Case's origin channel", "The number of related Contacts", "The Case's record type"], answer: 0, explanation: "Milestones represent required steps/timeframes (e.g., first response, resolution) that must be met per the SLA defined by the Entitlement." },
  { id: "q044", cat: "service", q: "What's the benefit of routing work through Omni-Channel instead of manual case assignment?", options: ["It automatically routes any type of work in real time to the best available, capacity-appropriate agent", "It replaces the need for Profiles", "It only works for phone calls", "It disables Queues"], answer: 0, explanation: "Omni-Channel routes different work item types in real time based on agent availability/capacity/skills, which manual assignment can't do dynamically." },
  { id: "q077", cat: "service", q: "What is the key difference between Web-to-Case and Email-to-Case?", options: ["Web-to-Case creates Cases from a website form submission; Email-to-Case creates Cases from inbound emails", "They are the same feature with two names", "Email-to-Case requires Omni-Channel; Web-to-Case does not", "Web-to-Case only works in Salesforce Classic"], answer: 0, explanation: "Web-to-Case generates Cases from a public web form, while Email-to-Case generates Cases from emails sent to a designated support address." },
  { id: "q078", cat: "service", q: "Before a Knowledge Article is visible to customers, what must typically happen to it?", options: ["It must be authored, go through any review workflow, and then be Published", "It must be converted from a Case first", "It must be assigned a Price Book", "It must have a Roll-Up Summary field"], answer: 0, explanation: "Knowledge Articles move through Draft, optional review, and then must be explicitly Published before they are visible to the intended audience (internal or external)." },
  { id: "q079", cat: "service", q: "Which routing configuration determines how many concurrent work items (chats, cases) an individual agent can be assigned via Omni-Channel?", options: ["Agent capacity, set through a Routing Configuration and the agent's Presence Status", "The agent's Profile license type only", "A Sharing Rule on the Case object", "The Support Process assigned to the Case"], answer: 0, explanation: "Omni-Channel Routing Configurations (paired with Presence Statuses and capacity settings) control how much/what type of work an agent can be routed at once." },
  { id: "q080", cat: "service", q: "What is the main purpose of a Case Assignment Rule?", options: ["To automatically set the owner (user or queue) of a new or edited Case based on criteria", "To publish a Knowledge Article automatically", "To enforce SLA response times", "To merge duplicate Cases"], answer: 0, explanation: "Case Assignment Rules evaluate criteria (like case origin or type) to automatically set the correct owner or queue for incoming Cases." },

  // Productivity and Collaboration (12)
  { id: "q045", cat: "productivity", q: "What is the main purpose of Chatter Groups?", options: ["To let users collaborate and share updates around a shared topic or project", "To assign case ownership", "To control field-level security", "To build reports"], answer: 0, explanation: "Chatter Groups (public, private, or unlisted) let users collaborate, post updates, and share files around a topic or project." },
  { id: "q046", cat: "productivity", q: "Which feature lets a sales rep log an email sent from Outlook or Gmail directly onto a related Salesforce record?", options: ["Email integration (e.g., Einstein Activity Capture or the Outlook/Gmail integrations)", "Data Loader", "Chatter Free", "Omni-Channel"], answer: 0, explanation: "Salesforce's email integrations let reps log emails and events directly onto related records without manual data entry." },
  { id: "q047", cat: "productivity", q: "What appears in a record's Activity Timeline?", options: ["Tasks and Events related to that record", "Field history changes only", "Report subscriptions", "Sharing rule details"], answer: 0, explanation: "The Activity Timeline shows upcoming and past Tasks and Events (calls, meetings, to-dos) tied to a record." },
  { id: "q048", cat: "productivity", q: "What does the Quip integration primarily add to Salesforce records?", options: ["Embedded collaborative documents, spreadsheets, or checklists directly on a record", "A replacement for Chatter", "A new report type", "A new sharing model"], answer: 0, explanation: "Quip lets teams embed live, collaborative documents directly onto records — useful for things like account plans or deal rooms." },
  { id: "q049", cat: "productivity", q: "Which admin setting controls what appears in the highlights panel at the top of a record page on both desktop and mobile?", options: ["Compact Layout", "Report Type", "Sharing Rule", "Escalation Rule"], answer: 0, explanation: "Compact Layouts define the fields shown in the highlights panel/summary area, consistently across Lightning and the mobile app." },
  { id: "q081", cat: "productivity", q: "What is the difference between a Global Action and an Object-Specific Quick Action?", options: ["A Global Action can be used anywhere (like the mobile nav bar) without needing a relationship to a specific record; an Object-Specific Action is tied to one object", "They are identical in every way", "Object-Specific Actions can only delete records", "Global Actions require Omni-Channel to be enabled"], answer: 0, explanation: "Global Actions (e.g., 'Log a Call', 'New Case') aren't tied to a particular record and can appear in places like the mobile Global Actions menu; Object-Specific Actions are scoped to a single object's records." },
  { id: "q082", cat: "productivity", q: "What does a Kanban view add to a standard List View?", options: ["A visual, drag-and-drop board grouped by a picklist field (e.g., Stage or Status)", "Field-Level Security controls", "A scheduled email of the list", "Roll-up summary totals"], answer: 0, explanation: "Kanban view presents list view records as draggable cards grouped by a picklist field, letting users update status/stage by dragging a card between columns." },
  { id: "q083", cat: "productivity", q: "By default, what does Salesforce Global Search look through?", options: ["Most standard and custom searchable fields/objects a user has access to, ranked by relevance", "Only the object currently open", "Only Chatter posts", "Only records the user personally owns"], answer: 0, explanation: "Global Search scans across the searchable objects/fields a user has access to (subject to search settings), returning ranked results across the org, not just one object." },
  { id: "q084", cat: "productivity", q: "What is a key advantage of Notes (Enhanced Notes) over the legacy Notes & Attachments related list?", options: ["A single Note can be created once and related/attached to multiple records", "Notes can only be seen by System Administrators", "Notes replace the need for Chatter entirely", "Notes cannot include any formatted text"], answer: 0, explanation: "Enhanced Notes support rich text and can be associated with multiple records, unlike the older, more limited Notes & Attachments related list." },
  { id: "q085", cat: "productivity", q: "What is the core difference between a Task and an Event in Salesforce Activities?", options: ["A Task is a to-do item with a due date; an Event has a specific start/end time, often synced with a calendar", "They are exactly the same object under different labels", "Only Events can be related to Opportunities", "Only Tasks appear on the Activity Timeline"], answer: 0, explanation: "Tasks represent to-dos with due dates (e.g., 'Follow up by Friday'), while Events represent scheduled time blocks with a defined start and end, typically shown on a calendar." },
  { id: "q086", cat: "productivity", q: "What triggers a Chatter notification to a specific user through an @mention?", options: ["Typing @ followed by the user's name in a Chatter post or comment", "Editing any field on a record they follow", "Assigning them a new Task automatically", "Adding them to a Public Group"], answer: 0, explanation: "@mentioning a user in a Chatter post or comment notifies that specific person directly, regardless of whether they already follow the record." },
  { id: "q087", cat: "productivity", q: "How can an admin customize which Global Actions appear in the Salesforce Mobile App's navigation, separately from desktop?", options: ["Through the Salesforce Mobile App settings / Mobile Navigation menu configuration", "Only by writing Apex code", "By changing Field-Level Security", "Mobile Global Actions cannot be customized separately from desktop"], answer: 0, explanation: "The Salesforce Mobile App's navigation menu and available global actions can be configured specifically for mobile through the Mobile App settings in Setup." },

  // Data and Analytics Management (13)
  { id: "q050", cat: "data", q: "Which tool should be used to import 200,000 records into a custom object with complex relationships, including some deletes?", options: ["Data Import Wizard", "Data Loader", "Web-to-Lead", "Mass Transfer Records"], answer: 1, explanation: "Data Loader supports much larger volumes (up to 5 million records) and supports delete operations, unlike the Data Import Wizard (50,000 record limit, no delete)." },
  { id: "q051", cat: "data", q: "Which report format groups data by both rows and columns?", options: ["Tabular", "Summary", "Matrix", "Joined"], answer: 2, explanation: "Matrix reports group by rows AND columns, ideal for comparing two dimensions (e.g., Stage vs. Owner)." },
  { id: "q052", cat: "data", q: "An admin wants a report showing Accounts that have NO related Opportunities. What should they use?", options: ["A standard filter", "A bucket field", "A cross filter", "A joined report"], answer: 2, explanation: "Cross filters let you filter based on the presence or absence of related records, such as Accounts WITHOUT Opportunities." },
  { id: "q053", cat: "data", q: "What determines whether a dashboard component shows data based on the logged-in viewer's own record access?", options: ["Setting the running user to a specific fixed user", "Making it a Dynamic Dashboard (run as viewer)", "Adding a Dashboard Filter", "Changing the report's folder sharing"], answer: 1, explanation: "Dynamic Dashboards run as the viewer, so each user only sees data they have access to, rather than the dashboard owner's access." },
  { id: "q054", cat: "data", q: "A duplicate Contact keeps getting created when reps enter the same person twice. What combination of features should the admin configure?", options: ["A Validation Rule and a Workflow Rule", "A Matching Rule and a Duplicate Rule", "A Sharing Rule and a Permission Set", "A Page Layout and a Record Type"], answer: 1, explanation: "Matching Rules define what counts as a duplicate; Duplicate Rules define what action to take (block, alert, or report) when a match is found." },
  { id: "q055", cat: "data", q: "What is the maximum number of days a deleted record stays recoverable in the Recycle Bin?", options: ["7 days", "15 days", "30 days", "90 days"], answer: 1, explanation: "Deleted records remain in the Recycle Bin for 15 days before being permanently purged (subject to storage limits)." },
  { id: "q056", cat: "data", q: "A field needs to be used as the match key for an Upsert operation against an external system. What must that field be?", options: ["A required field", "A formula field", "An External ID field", "A roll-up summary field"], answer: 2, explanation: "External ID fields (marked unique/external ID) are what Upsert operations use to match incoming records to existing Salesforce records." },
  { id: "q057", cat: "data", q: "What is the difference between a Report and a Dashboard?", options: ["A Report returns detailed record data; a Dashboard visually represents data from one or more reports", "They are the same thing", "A Dashboard can only show one report's data as a table", "Reports cannot be scheduled, only Dashboards"], answer: 0, explanation: "Reports pull and organize record data; Dashboards visualize that report data as charts/gauges/tables, often combining several reports." },
  { id: "q058", cat: "data", q: "What does a Bucket Field do in a report?", options: ["Groups field values into custom categories on the fly, without changing the underlying data", "Deletes duplicate records", "Restricts report visibility by role", "Converts a Tabular report into a Matrix report automatically"], answer: 0, explanation: "Bucket fields let you group ranges/values (e.g., deal sizes into Small/Medium/Large) directly within a report, without altering the source data." },
  { id: "q059", cat: "data", q: "Which report format allows combining multiple, differently-structured report blocks into a single report?", options: ["Tabular", "Summary", "Matrix", "Joined"], answer: 3, explanation: "Joined reports let you combine multiple report blocks (potentially from different report types) side by side in one report." },
  { id: "q088", cat: "data", q: "An admin needs a report that relates Accounts to a custom object with no standard report type available. What should they create?", options: ["A Custom Report Type", "A Bucket Field", "A Cross Filter", "A Sharing Rule"], answer: 0, explanation: "Custom Report Types let an admin define new relationships/fields available for reporting when no standard report type covers the needed objects." },
  { id: "q089", cat: "data", q: "How can a sales manager automatically receive a report by email every Monday morning?", options: ["Set up a Report Subscription with a schedule", "Add the report to a Dashboard only", "Enable Field History Tracking on the report", "Create a Bucket Field on the report"], answer: 0, explanation: "Report Subscriptions let users schedule a report to be emailed automatically on a recurring basis, optionally only when specific conditions are met." },
  { id: "q090", cat: "data", q: "Which Data Loader capability is NOT available in the standard Data Import Wizard?", options: ["Deleting records in bulk", "Importing Leads", "Importing Contacts and Accounts together", "Mapping fields during import"], answer: 0, explanation: "Data Loader can insert, update, upsert, delete, and hard delete records in bulk; the Data Import Wizard cannot delete records at all." },

  // Workflow/Process Automation (13)
  { id: "q060", cat: "automation", q: "Which automation tool is currently recommended by Salesforce for new automation builds?", options: ["Workflow Rules", "Process Builder", "Flow Builder", "Approval Processes"], answer: 2, explanation: "Flow Builder is the current standard; Workflow Rules and Process Builder are legacy and being retired for new automation." },
  { id: "q061", cat: "automation", q: "In the simplified order of execution, what happens immediately after system validation rules run on a new record?", options: ["Legacy Workflow Rules fire", "Before-save Flows and Apex triggers run", "The record is committed to the database", "Approval Processes are triggered"], answer: 1, explanation: "After validation rules pass, before-save Flows/Apex triggers run, then the record saves, then after-save automation (Flows/triggers, then legacy Workflow Rules) executes." },
  { id: "q062", cat: "automation", q: "What is a Screen Flow used for?", options: ["Guiding a user through a series of screens to collect input and take action", "Running automatically on a schedule with no user interaction", "Triggering only when a record is deleted", "Replacing Approval Processes entirely"], answer: 0, explanation: "Screen Flows present a guided, interactive series of screens for a user to enter data and trigger actions." },
  { id: "q063", cat: "automation", q: "What triggers a Record-Triggered Flow?", options: ["A record being created, updated, or deleted", "A scheduled time only, with no relation to records", "A user manually launching it from the App Launcher", "A user logging in"], answer: 0, explanation: "Record-Triggered Flows run automatically when a record is created, updated, or deleted (before-save or after-save)." },
  { id: "q064", cat: "automation", q: "What can a Scheduled Flow do that a Record-Triggered Flow cannot?", options: ["Run in bulk against a batch of records at a specific time/frequency, independent of any single record being edited", "Show screens to a user", "React instantly the moment a field changes", "Delete a custom object"], answer: 0, explanation: "Scheduled Flows run in bulk on a defined schedule (e.g., nightly), rather than reacting to an individual record edit like Record-Triggered Flows." },
  { id: "q065", cat: "automation", q: "In an Approval Process, what determines who needs to approve a record next?", options: ["Approval Steps, each with their own entry criteria and assigned approver(s)", "The record's Page Layout", "The user's Role only, with no additional configuration", "The Org-Wide Default"], answer: 0, explanation: "Approval Processes are built from one or more Approval Steps, each defining criteria and who approves at that step." },
  { id: "q066", cat: "automation", q: "What action type can an Approval Process (or Flow) use to notify someone automatically?", options: ["Email Alert", "Roll-Up Summary Field", "Sharing Rule", "Data Category"], answer: 0, explanation: "Email Alerts are a standard automation action (used in Approval Processes, Flow, and legacy Workflow Rules) to automatically send an email based on a template." },
  { id: "q067", cat: "automation", q: "Why might an admin choose an Autolaunched Flow over a Screen Flow?", options: ["When the flow needs to run entirely in the background with no user interaction", "When the flow must show input screens to a user", "When the flow needs to run only inside Experience Cloud", "When no logic/conditions are needed"], answer: 0, explanation: "Autolaunched Flows run without any screens/user interaction — ideal for background logic invoked by other automation, Apex, or record triggers." },
  { id: "q068", cat: "automation", q: "What happens to existing Workflow Rules and Process Builder processes as Salesforce continues shifting automation to Flow?", options: ["They are immediately and automatically deleted", "They continue to run, but Salesforce recommends migrating them to Flow since they are legacy/retired for new builds", "They are converted automatically with zero admin involvement", "They stop working without warning"], answer: 1, explanation: "Existing legacy automation keeps running, but Salesforce recommends migrating Workflow Rules and Process Builder logic to Flow, since those legacy tools are retired for building anything new." },
  { id: "q069", cat: "automation", q: "What is a common reason to use a Platform Event-Triggered Flow?", options: ["To react to real-time messages/events published across systems in an event-driven architecture", "To build a Page Layout", "To create a Custom Report Type", "To assign Field-Level Security"], answer: 0, explanation: "Platform Event-Triggered Flows listen for Platform Events, enabling event-driven automation, including integration with external systems." },
  { id: "q070", cat: "automation", q: "A validation rule and a before-save Record-Triggered Flow both apply to the same record save. Which runs first?", options: ["The before-save Flow always runs before validation rules", "Validation rules run first; if they pass, before-save flows/triggers run next, then the record saves", "They always run at exactly the same time", "Validation rules never apply to Flow-created records"], answer: 1, explanation: "In the simplified order of execution, system validation rules run first; only if they pass does the record proceed to before-save Flows/Apex triggers and then save." },
  { id: "q091", cat: "automation", q: "What is the purpose of a Fault Path in Flow Builder?", options: ["To define what the Flow should do if an element (like a data operation) fails, instead of crashing silently", "To schedule when the Flow runs", "To add a new screen component", "To assign a Permission Set"], answer: 0, explanation: "Fault Paths let a Flow gracefully handle errors from elements like Create/Update/Delete Records, e.g., by sending a notification or logging the failure, instead of failing with no explanation." },
  { id: "q092", cat: "automation", q: "Which Flow element would an admin use to retrieve existing records from Salesforce to use later in the Flow's logic?", options: ["A Get Records element", "A Screen element", "A Decision element only", "A Loop element only"], answer: 0, explanation: "The Get Records element queries Salesforce for existing records matching specified criteria, making them available to use in later Flow elements like Decisions or Loops." },

  // Match-type questions: one per domain, term -> definition via dropdown.
  { id: "m01", cat: "config", type: "match", q: "Match each Configuration & Setup term to its definition.",
    pairs: [
      { term: "Org-Wide Default (OWD)", definitionId: "d1" },
      { term: "Sharing Rule", definitionId: "d2" },
      { term: "Permission Set", definitionId: "d3" },
      { term: "Field-Level Security", definitionId: "d4" },
      { term: "Full Sandbox", definitionId: "d5" },
      { term: "Delegated Administration", definitionId: "d6" }
    ],
    definitions: [
      { id: "d1", text: "The baseline level of record access before any sharing rules are applied." },
      { id: "d2", text: "A rule that can only widen record access beyond the OWD, never restrict it further." },
      { id: "d3", text: "Grants additional, purely additive access on top of a user's Profile." },
      { id: "d4", text: "Always overrides Page Layout field visibility — a hidden field never shows on any layout." },
      { id: "d5", text: "The sandbox type with a complete copy of production data and the longest refresh interval." },
      { id: "d6", text: "Lets specific non-admin users manage a scoped set of users/roles without full admin rights." }
    ],
    explanation: "These six concepts come up constantly in both the exam and real day-to-day administration."
  },
  { id: "m02", cat: "objects", type: "match", q: "Match each Object Manager & Lightning App Builder term to its definition.",
    pairs: [
      { term: "Master-Detail Relationship", definitionId: "d1" },
      { term: "Lookup Relationship", definitionId: "d2" },
      { term: "Record Type", definitionId: "d3" },
      { term: "Roll-Up Summary Field", definitionId: "d4" },
      { term: "Compact Layout", definitionId: "d5" },
      { term: "Schema Builder", definitionId: "d6" }
    ],
    definitions: [
      { id: "d1", text: "The child inherits security from the parent, and it supports Roll-Up Summary fields." },
      { id: "d2", text: "Loosely couples two objects with independent security and no cascade delete by default." },
      { id: "d3", text: "Lets one object show different picklist values and Page Layouts for different business processes." },
      { id: "d4", text: "Aggregates values from child records onto a parent; only works across Master-Detail relationships." },
      { id: "d5", text: "Controls which fields appear in a record's highlights panel, on both desktop and mobile." },
      { id: "d6", text: "A visual, drag-and-drop canvas for viewing and editing objects, fields, and relationships." }
    ],
    explanation: "Relationship type is one of the most heavily tested concepts on the real exam."
  },
  { id: "m03", cat: "sales", type: "match", q: "Match each Sales and Marketing term to its definition.",
    pairs: [
      { term: "Lead Conversion", definitionId: "d1" },
      { term: "Opportunity Contact Role", definitionId: "d2" },
      { term: "Campaign Influence", definitionId: "d3" },
      { term: "Sales Path", definitionId: "d4" },
      { term: "Price Book", definitionId: "d5" },
      { term: "Collaborative Forecasting", definitionId: "d6" }
    ],
    definitions: [
      { id: "d1", text: "Creates an Account and a Contact, and optionally an Opportunity." },
      { id: "d2", text: "Captures a person's influence in the buying decision for one specific Opportunity." },
      { id: "d3", text: "Attributes credit for Leads/Opportunities back to the campaigns that influenced them." },
      { id: "d4", text: "Highlights key fields and best-practice guidance for the current stage of a record." },
      { id: "d5", text: "Holds the list price (or a custom variant) for products added to an Opportunity." },
      { id: "d6", text: "Rolls up Opportunity data into a forecast that sales managers can review and adjust." }
    ],
    explanation: "These terms cover the core of how Opportunities and Campaigns work together."
  },
  { id: "m04", cat: "service", type: "match", q: "Match each Service and Support term to its definition.",
    pairs: [
      { term: "Entitlement", definitionId: "d1" },
      { term: "Omni-Channel", definitionId: "d2" },
      { term: "Case Escalation Rule", definitionId: "d3" },
      { term: "Knowledge Article", definitionId: "d4" },
      { term: "Web-to-Case", definitionId: "d5" },
      { term: "Milestone", definitionId: "d6" }
    ],
    definitions: [
      { id: "d1", text: "Enforces SLAs, like guaranteed first-response or resolution times, on Cases." },
      { id: "d2", text: "Routes any type of real-time work to the best available, capacity-appropriate agent." },
      { id: "d3", text: "Automatically escalates a case that meets certain time or criteria conditions." },
      { id: "d4", text: "Reusable content organized by Data Categories, so agents and customers can find it by topic." },
      { id: "d5", text: "Creates a Case automatically from a public website form submission." },
      { id: "d6", text: "A required step or deadline, like first response, tracked within an Entitlement." }
    ],
    explanation: "SLA enforcement (Entitlements/Milestones) and routing (Omni-Channel) are the two biggest Service Cloud themes on the exam."
  },
  { id: "m05", cat: "productivity", type: "match", q: "Match each Productivity and Collaboration term to its definition.",
    pairs: [
      { term: "Chatter Group", definitionId: "d1" },
      { term: "Quick Action", definitionId: "d2" },
      { term: "Enhanced Notes", definitionId: "d3" },
      { term: "Kanban View", definitionId: "d4" },
      { term: "Global Search", definitionId: "d5" },
      { term: "Activity Timeline", definitionId: "d6" }
    ],
    definitions: [
      { id: "d1", text: "Lets users collaborate and share updates around a shared topic or project." },
      { id: "d2", text: "A button that can be Global (used anywhere) or Object-Specific (tied to one record type)." },
      { id: "d3", text: "Lets a single note be created once and related to multiple records." },
      { id: "d4", text: "A drag-and-drop board grouped by a picklist field, like Stage or Status." },
      { id: "d5", text: "Scans across most searchable objects/fields a user has access to, ranked by relevance." },
      { id: "d6", text: "Shows upcoming and past Tasks and Events tied to a record." }
    ],
    explanation: "This domain is the lightest-weighted (7%), but these six features still show up on the exam."
  },
  { id: "m06", cat: "data", type: "match", q: "Match each Data and Analytics Management term to its definition.",
    pairs: [
      { term: "Data Loader", definitionId: "d1" },
      { term: "External ID Field", definitionId: "d2" },
      { term: "Matrix Report", definitionId: "d3" },
      { term: "Cross Filter", definitionId: "d4" },
      { term: "Bucket Field", definitionId: "d5" },
      { term: "Custom Report Type", definitionId: "d6" }
    ],
    definitions: [
      { id: "d1", text: "Handles up to 5 million records and supports insert/update/upsert/delete/export." },
      { id: "d2", text: "A field marked unique/external ID, used to match records during an Upsert operation." },
      { id: "d3", text: "Groups report data by both rows and columns at the same time." },
      { id: "d4", text: "Filters based on the presence or absence of related records, like Accounts without Opportunities." },
      { id: "d5", text: "Groups field values into custom categories on the fly, without changing the underlying data." },
      { id: "d6", text: "Exposes object relationships for reporting when no standard report type covers them." }
    ],
    explanation: "Knowing exactly when to reach for Data Loader vs. the Import Wizard, or which report format to use, is a recurring exam theme."
  },
  { id: "m07", cat: "automation", type: "match", q: "Match each Workflow/Process Automation term to its definition.",
    pairs: [
      { term: "Flow Builder", definitionId: "d1" },
      { term: "Record-Triggered Flow", definitionId: "d2" },
      { term: "Scheduled Flow", definitionId: "d3" },
      { term: "Fault Path", definitionId: "d4" },
      { term: "Approval Process", definitionId: "d5" },
      { term: "Get Records Element", definitionId: "d6" }
    ],
    definitions: [
      { id: "d1", text: "The current Salesforce-recommended tool for building new automation." },
      { id: "d2", text: "Runs automatically when a record is created, updated, or deleted." },
      { id: "d3", text: "Runs in bulk against a batch of records at a set time or frequency." },
      { id: "d4", text: "Defines what a Flow should do if an element, like a data operation, fails." },
      { id: "d5", text: "Built from one or more steps, each with its own entry criteria and assigned approver(s)." },
      { id: "d6", text: "Retrieves existing Salesforce records for use later in a Flow's logic." }
    ],
    explanation: "Flow terminology is the single most heavily tested vocabulary on the current exam."
  }
];
