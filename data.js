const NOTES = [
  {
    title: "Organization Setup",
    points: [
      "Company Information stores org-wide details: fiscal year start, default locale/language, currency, business hours, and holidays.",
      "Single Currency vs Multi-Currency orgs (multi-currency lets each record use its own currency and adds a Conversion Rate table).",
      "Sandboxes: Developer (small, config/code only), Developer Pro (larger storage), Partial Copy (config + a sample of data), Full (complete copy of production, longest refresh interval).",
      "Deployment tools: Change Sets (point-and-click, same Salesforce instance only), Metadata API / Salesforce CLI (scriptable, any org), Unlocked/Managed Packages (versioned, reusable).",
      "Setup menu and Object Manager are the two main areas admins live in; Lightning Experience vs Salesforce Classic settings live under Setup > User Interface."
    ]
  },
  {
    title: "User Setup & Management",
    points: [
      "Users can never be deleted, only deactivated (frees the license) or frozen (blocks login immediately without changing permissions).",
      "A user record requires: username (must be unique across all of Salesforce, formatted like an email), a Profile, and a license type.",
      "Roles control visibility (up the hierarchy); Profiles control baseline object/field/app permissions and are required (one per user); Permission Sets and Permission Set Groups grant additional, additive-only access on top of a profile.",
      "Delegated Administration lets you assign non-admin users limited rights to manage specific users/roles and custom objects without full admin access.",
      "Login restrictions: Login Hours, Login IP Ranges (blocks outside login), Trusted IP Ranges (skips identity verification instead of blocking)."
    ]
  },
  {
    title: "Security & Access",
    points: [
      "Org-Wide Defaults (OWD) set the baseline/most restrictive access per object: Private, Public Read Only, or Public Read/Write.",
      "Role Hierarchy grants implicit read (or read/write, depending on settings) access upward to a user's managers — it can only widen access, never restrict it below OWD.",
      "Sharing Rules (owner-based or criteria-based) open up access beyond OWD for groups of users; they cannot make access more restrictive.",
      "Field-Level Security (FLS) always wins over Page Layout field settings — if FLS hides a field, no layout can show it.",
      "Permission Sets/Permission Set Groups can only grant access, never remove access a Profile already grants.",
      "Manual Sharing lets a record owner (or someone above in the role hierarchy) share an individual record ad hoc.",
      "Two-Factor Authentication (2FA) and Field History Tracking (up to 20 fields per object, retained per data retention policy) are common exam topics."
    ]
  },
  {
    title: "Standard & Custom Objects",
    points: [
      "Relationship types: Lookup (loose, no cascade delete, independent security/sharing), Master-Detail (tight, cascade delete, child inherits parent's security, roll-up summary fields possible), Many-to-Many (two Master-Detail relationships to a junction object), Hierarchical (special lookup, User object only).",
      "Roll-up summary fields only work across Master-Detail relationships and support COUNT, SUM, MIN, MAX (max 25 per object).",
      "Record Types let you assign different picklist values and Page Layouts to different business processes on the same object.",
      "Page Layouts control which fields/buttons/related lists appear and whether fields are visible/read-only/required at the layout level (but FLS still overrides).",
      "Schema Builder gives a visual, drag-and-drop view of objects and their relationships."
    ]
  },
  {
    title: "Sales & Marketing Applications",
    points: [
      "Lead Conversion creates an Account, a Contact, and (optionally) an Opportunity from a Lead; mapped custom fields carry over if field mapping is configured.",
      "Lead Assignment Rules route new/imported Leads to the right owner or queue based on criteria; Web-to-Lead captures leads from external web forms.",
      "Opportunities track Stage, Amount, Close Date; Sales Path highlights key fields/guidance per stage; Products + Price Books + Schedules support multi-line opportunities and revenue scheduling.",
      "Campaigns track marketing initiatives; Campaign Members and Campaign Influence attribute Leads/Opportunities back to campaigns; Campaign Hierarchies roll up child campaign metrics.",
      "Duplicate Management uses Matching Rules (define what counts as a duplicate) plus Duplicate Rules (define what happens when a match is found: block, alert, or report)."
    ]
  },
  {
    title: "Service & Support Applications",
    points: [
      "Cases can come from multiple Case Origins (Email, Web, Phone); Case Assignment Rules route new cases, Escalation Rules escalate based on time/criteria, Auto-Response Rules send automatic replies.",
      "Support Process + Page Layouts + Record Types let different case types follow different lifecycles.",
      "Salesforce Knowledge stores reusable Articles organized by Data Categories; agents attach relevant articles to cases.",
      "Omni-Channel routes any type of work item (cases, chats, leads) to the most available/qualified agent using Queues and Routing Configurations.",
      "Entitlements and Milestones enforce SLAs (e.g., first response time) and can trigger escalations when time-based milestones are at risk."
    ]
  },
  {
    title: "Productivity & Collaboration",
    points: [
      "Chatter provides feeds, @mentions, Groups, and following records/people for internal collaboration.",
      "Activities (Tasks and Events) appear on the Activity Timeline of related records; Activity Reminders and recurring tasks/events are supported.",
      "Email integrations (Outlook, Gmail) let users log emails to records directly from their inbox; Lightning Email Templates support merge fields and can be shared via folders.",
      "Salesforce Mobile App layouts and Compact Layouts control what fields appear in the highlights panel and on mobile record views.",
      "Quip and Slack integrations extend collaboration directly onto Salesforce records (embedded documents, channels linked to records)."
    ]
  },
  {
    title: "Data Management",
    points: [
      "Data Import Wizard: point-and-click, up to 50,000 records per import, supports insert/update/upsert, no delete, good for simple standard-object imports.",
      "Data Loader: client tool (or CLI), handles up to 5 million records, supports insert/update/upsert/delete/hard delete/export, required for custom objects with complex relationships or very large volumes.",
      "External ID fields (marked unique/external ID) enable Upsert operations that match on a value from another system instead of the Salesforce record ID.",
      "Mass Transfer Records / Mass Delete Records tools in Setup handle bulk ownership changes or bulk deletes without a data tool.",
      "Deleted records go to the Recycle Bin and are recoverable for 15 days before permanent deletion (subject to storage limits).",
      "Duplicate and Matching Rules (see Sales section) are also central to keeping imported data clean."
    ]
  },
  {
    title: "Analytics: Reports & Dashboards",
    points: [
      "Report Formats: Tabular (simple list, can't be used in most dashboard components), Summary (grouped with subtotals), Matrix (grouped by rows AND columns), Joined (multiple report blocks on one report).",
      "Report Filters narrow results by field criteria; Cross Filters filter based on related object presence/absence (e.g., Accounts WITHOUT Opportunities); Bucket Fields group values into custom categories on the fly.",
      "Dashboards are built from report data using components (charts, gauges, tables); each component can run as a Dynamic Dashboard (viewer's own access), a specific running user, or the dashboard owner.",
      "Dashboard Filters let a viewer slice all components at once without editing the underlying reports.",
      "Reports and Dashboards live in folders whose sharing settings (View/Edit/Manage) control who can see or modify them; both can be scheduled to refresh/email automatically."
    ]
  },
  {
    title: "Workflow & Process Automation",
    points: [
      "Flow Builder is the current standard automation tool: Screen Flow (guided user interaction), Record-Triggered Flow (before-save or after-save), Scheduled Flow, Autolaunched Flow (no user interaction), Platform Event-Triggered Flow.",
      "Workflow Rules and Process Builder are legacy tools (retired for new automation) — the exam guide may still reference them as older technology being migrated to Flow.",
      "Approval Processes route records for sign-off through one or more approval steps, with entry criteria, approvers (user, queue, or manager), and actions (field updates, email alerts) on approve/reject/recall.",
      "Order of execution (simplified): system validation rules run first, then before-save Flows/Apex triggers, the record is saved, then after-save Flows/Apex triggers, then legacy Workflow Rules and their field updates, then Processes/Flows triggered by those updates, then assignment/escalation rules for cases and leads.",
      "Common automation actions across tools: Email Alerts, Field Updates, Task creation, and Outbound Messages (sends data to an external endpoint)."
    ]
  },
  {
    title: "App Development & AppExchange",
    points: [
      "Lightning App Builder builds Lightning Pages (Home Page, App Page, Record Page) using standard, custom, or third-party Lightning components.",
      "Dynamic Forms let you place individual fields directly on a Lightning record page (with their own visibility filters) instead of relying only on the classic Page Layout.",
      "Dynamic Actions let you show/hide individual quick actions on a record page based on filter criteria, without separate mobile/desktop layouts.",
      "Custom Apps group related tabs/objects together in the App Launcher; they can be Lightning apps or (legacy) Classic apps.",
      "AppExchange packages can be Unmanaged (fully editable after install, no upgrade path) or Managed (upgradeable, some components locked) — a common way to add pre-built functionality without custom development."
    ]
  }
];

const FLASHCARDS = [
  { q: "What are the three Organization-Wide Default (OWD) options?", a: "Private, Public Read Only, and Public Read/Write." },
  { q: "Can Sharing Rules make access more restrictive than OWD?", a: "No — Sharing Rules can only open up (widen) access, never restrict it." },
  { q: "What wins when Field-Level Security and a Page Layout disagree about a field?", a: "Field-Level Security always wins; a hidden field never shows on any layout." },
  { q: "What is required on every user record?", a: "A unique username (email format) and exactly one Profile." },
  { q: "Can you delete a Salesforce user?", a: "No, users can only be deactivated (or frozen) — never deleted." },
  { q: "What's the difference between a Profile and a Permission Set?", a: "Every user has exactly one Profile (baseline access); Permission Sets/Permission Set Groups grant additional, additive-only access on top of it." },
  { q: "Which relationship type supports Roll-Up Summary fields?", a: "Master-Detail relationships only." },
  { q: "What happens to child records in a Master-Detail relationship when the parent is deleted?", a: "They are cascade-deleted along with the parent." },
  { q: "What does converting a Lead typically create?", a: "An Account, a Contact, and optionally an Opportunity." },
  { q: "What tool captures leads directly from an external website form?", a: "Web-to-Lead." },
  { q: "What is the maximum number of records the Data Import Wizard supports per import?", a: "50,000 records." },
  { q: "Which data tool supports delete, hard delete, and up to 5 million records?", a: "Data Loader." },
  { q: "What field type enables an Upsert operation against an external system's ID?", a: "An External ID field (marked as unique/external ID)." },
  { q: "How long do deleted records stay in the Recycle Bin?", a: "15 days, before permanent deletion (subject to storage limits)." },
  { q: "What are the four standard report formats?", a: "Tabular, Summary, Matrix, and Joined." },
  { q: "What does a Cross Filter do in a report?", a: "Filters records based on the presence or absence of related records (e.g., Accounts WITHOUT Opportunities)." },
  { q: "What lets a dashboard component show data based on each viewer's own access?", a: "Setting the dashboard/component to run as a Dynamic Dashboard (viewer's access)." },
  { q: "What is the current recommended tool for building automation in Salesforce?", a: "Flow Builder (Workflow Rules and Process Builder are legacy/retired for new builds)." },
  { q: "Name the four common automation action types across Salesforce tools.", a: "Email Alerts, Field Updates, Tasks, and Outbound Messages." },
  { q: "What routes case/work items to the best available agent in real time?", a: "Omni-Channel, using Queues and Routing Configurations." },
  { q: "What enforces SLAs like first-response time on a Case?", a: "Entitlements and Milestones." },
  { q: "Where are reusable, categorized help articles stored?", a: "Salesforce Knowledge, organized by Data Categories." },
  { q: "What lets an admin place a single field directly on a Lightning record page with its own visibility rule?", a: "Dynamic Forms." },
  { q: "What lets an admin show/hide a quick action on a record page based on criteria?", a: "Dynamic Actions." },
  { q: "What's the difference between an Unmanaged and a Managed package from AppExchange?", a: "Unmanaged packages are fully editable with no upgrade path; Managed packages are upgradeable but have some locked components." },
  { q: "What kind of sandbox includes a full copy of production data?", a: "Full Sandbox." },
  { q: "What kind of sandbox is smallest and includes only configuration/metadata, no data?", a: "Developer Sandbox." },
  { q: "What tool deploys metadata via script/CLI across any org, not just same-instance?", a: "Metadata API / Salesforce CLI." },
  { q: "What combination of rules identifies and handles duplicate records?", a: "Matching Rules (define a duplicate) plus Duplicate Rules (define the action: block, alert, or report)." },
  { q: "What grants implicit access upward to a user's managers?", a: "The Role Hierarchy." }
];

const QUIZ = [
  {
    q: "An admin needs to prevent all users from seeing Opportunities except the owner and their managers, then selectively open access to the Finance team. What should they configure first?",
    options: [
      "Set the Opportunity Org-Wide Default to Private",
      "Create a Sharing Rule for the Finance team",
      "Remove the Opportunity object from the Finance profile",
      "Create a Permission Set restricting Opportunity access"
    ],
    answer: 0,
    explanation: "OWD is the baseline. Set it to Private first, then use a Sharing Rule to open access to Finance — sharing rules can only widen access beyond OWD, so OWD must be restrictive first."
  },
  {
    q: "A field is hidden via Field-Level Security for the Sales profile, but a custom Page Layout has that field marked as visible. What happens?",
    options: [
      "The field is visible because Page Layout settings override FLS",
      "The field is hidden because FLS always overrides Page Layout visibility",
      "The field is visible only in Salesforce Classic",
      "Salesforce throws a configuration error"
    ],
    answer: 1,
    explanation: "Field-Level Security always wins over Page Layout field settings — if FLS hides a field, no layout can override that."
  },
  {
    q: "Which relationship type is required if you want a Roll-Up Summary field?",
    options: ["Lookup", "Master-Detail", "Hierarchical", "Many-to-Many without a junction object"],
    answer: 1,
    explanation: "Roll-Up Summary fields only work across Master-Detail relationships."
  },
  {
    q: "A user should be able to deactivate other users and reassign their records, but should not have full System Administrator access. What is the best solution?",
    options: [
      "Give them the System Administrator profile",
      "Set up Delegated Administration",
      "Create a Sharing Rule granting admin access",
      "Add them to the role hierarchy above all users"
    ],
    answer: 1,
    explanation: "Delegated Administration lets specific non-admin users manage users/roles and certain custom objects without granting full admin rights."
  },
  {
    q: "Which tool should be used to import 200,000 records into a custom object with complex relationships, including some deletes?",
    options: ["Data Import Wizard", "Data Loader", "Web-to-Lead", "Mass Transfer Records"],
    answer: 1,
    explanation: "Data Loader supports much larger volumes (up to 5 million records) and supports delete operations, unlike the Data Import Wizard (50,000 record limit, no delete)."
  },
  {
    q: "What does converting a Lead create by default?",
    options: [
      "Only a Contact",
      "An Account, a Contact, and optionally an Opportunity",
      "A Case and a Task",
      "A Campaign Member record"
    ],
    answer: 1,
    explanation: "Lead conversion creates an Account and Contact, and can optionally create an Opportunity."
  },
  {
    q: "Which report format groups data by both rows and columns?",
    options: ["Tabular", "Summary", "Matrix", "Joined"],
    answer: 2,
    explanation: "Matrix reports group by rows AND columns, which is ideal for comparing two dimensions (e.g., Stage vs. Owner)."
  },
  {
    q: "An admin wants a report showing Accounts that have NO related Opportunities. What should they use?",
    options: ["A standard filter", "A bucket field", "A cross filter", "A joined report"],
    answer: 2,
    explanation: "Cross filters let you filter based on the presence or absence of related records, such as Accounts WITHOUT Opportunities."
  },
  {
    q: "Which statement about Permission Sets is correct?",
    options: [
      "They can revoke access granted by a Profile",
      "Each user can only have one Permission Set",
      "They are additive — they only grant, never remove, access",
      "They replace the need for a Profile"
    ],
    answer: 2,
    explanation: "Permission Sets (and Permission Set Groups) are purely additive on top of the user's Profile; they cannot remove access."
  },
  {
    q: "Which sandbox type includes a complete copy of production data and takes the longest to refresh?",
    options: ["Developer Sandbox", "Developer Pro Sandbox", "Partial Copy Sandbox", "Full Sandbox"],
    answer: 3,
    explanation: "Full Sandbox copies all production data and metadata, and has the longest refresh interval of the sandbox types."
  },
  {
    q: "What determines whether a dashboard component shows data based on the logged-in viewer's own record access?",
    options: [
      "Setting the running user to a specific fixed user",
      "Making it a Dynamic Dashboard (run as viewer)",
      "Adding a Dashboard Filter",
      "Changing the report's folder sharing"
    ],
    answer: 1,
    explanation: "Dynamic Dashboards run as the viewer, so each user only sees data they have access to, rather than the dashboard owner's access."
  },
  {
    q: "Which automation tool is currently recommended by Salesforce for new automation builds?",
    options: ["Workflow Rules", "Process Builder", "Flow Builder", "Approval Processes"],
    answer: 2,
    explanation: "Flow Builder is the current standard; Workflow Rules and Process Builder are legacy and being retired for new automation."
  },
  {
    q: "What is the purpose of an Entitlement in Service Cloud?",
    options: [
      "To track marketing campaign ROI",
      "To enforce SLAs like guaranteed response times on Cases",
      "To assign Leads to the correct owner",
      "To restrict which profiles can view Knowledge articles"
    ],
    answer: 1,
    explanation: "Entitlements (with Milestones) enforce service-level agreements, such as first-response time commitments on Cases."
  },
  {
    q: "A duplicate Contact keeps getting created when reps enter the same person twice. What combination of features should the admin configure?",
    options: [
      "A Validation Rule and a Workflow Rule",
      "A Matching Rule and a Duplicate Rule",
      "A Sharing Rule and a Permission Set",
      "A Page Layout and a Record Type"
    ],
    answer: 1,
    explanation: "Matching Rules define what counts as a duplicate; Duplicate Rules define what action to take (block, alert, or report) when a match is found."
  },
  {
    q: "Which field-level tool lets an admin add a single field to a Lightning record page with its own visibility filter, without a full Page Layout edit?",
    options: ["Dynamic Actions", "Dynamic Forms", "Compact Layouts", "Schema Builder"],
    answer: 1,
    explanation: "Dynamic Forms let individual fields be placed on a Lightning record page with independent visibility rules."
  },
  {
    q: "What is the main functional difference between a Managed and an Unmanaged package from AppExchange?",
    options: [
      "Managed packages cannot be installed in production",
      "Unmanaged packages can be upgraded automatically; Managed cannot",
      "Managed packages can be upgraded and have some locked components; Unmanaged are fully editable with no upgrade path",
      "There is no functional difference"
    ],
    answer: 2,
    explanation: "Managed packages support vendor upgrades and lock some components; Unmanaged packages are fully editable but have no upgrade path."
  },
  {
    q: "Which routing feature sends any type of incoming work (case, chat, lead) to the best available, most qualified agent in real time?",
    options: ["Assignment Rules", "Escalation Rules", "Omni-Channel", "Auto-Response Rules"],
    answer: 2,
    explanation: "Omni-Channel uses Queues and Routing Configurations to route real-time work items to available, qualified agents."
  },
  {
    q: "In the simplified order of execution, what happens immediately after system validation rules run on a new record?",
    options: [
      "Legacy Workflow Rules fire",
      "Before-save Flows and Apex triggers run",
      "The record is committed to the database",
      "Approval Processes are triggered"
    ],
    answer: 1,
    explanation: "After validation rules pass, before-save Flows/Apex triggers run, then the record saves, then after-save automation (Flows/triggers, then legacy Workflow Rules) executes."
  },
  {
    q: "What is the maximum number of days a deleted record stays recoverable in the Recycle Bin?",
    options: ["7 days", "15 days", "30 days", "90 days"],
    answer: 1,
    explanation: "Deleted records remain in the Recycle Bin for 15 days before being permanently purged (subject to storage limits)."
  },
  {
    q: "A field needs to be used as the match key for an Upsert operation against an external system. What must that field be?",
    options: [
      "A required field",
      "A formula field",
      "An External ID field",
      "A roll-up summary field"
    ],
    answer: 2,
    explanation: "External ID fields (marked unique/external ID) are what Upsert operations use to match incoming records to existing Salesforce records."
  }
];
