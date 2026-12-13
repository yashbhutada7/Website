// Service pages. Each targets the search terms buyers use in the USA, UK, Canada, Europe and Australia.
// Scope is described from the owner's questionnaire; no outcomes or prices are claimed.

export const SERVICES = [
  {
    slug: "accounts-payable",
    name: "Accounts Payable Management",
    short: "Vendor bills, approvals and payment runs handled accurately and on schedule.",
    featured: true,
    title: "Outsourced Accounts Payable Services | AP Management | Grandeur Advisors",
    description:
      "Outsourced accounts payable (AP) services for businesses in the USA, UK, Canada, Europe, Australia and beyond: bill processing, approvals, vendor payments and AP reconciliations in NetSuite, QuickBooks, Xero, Bill.com and Tipalti.",
    h1: "Outsourced accounts payable services",
    intro:
      "We run your accounts payable process from bill capture to payment run, so vendors are paid correctly and on time and your liabilities are always up to date.",
    includes: [
      { title: "Vendor bill capture and coding", text: "Bills from email, vendor portals and tools like Dext entered and coded to the right accounts, departments and classes." },
      { title: "Approval workflows in your AP tool", text: "Bills routed to the right approvers in your AP tool, with follow-up on anything left waiting." },
      { title: "Weekly or scheduled payment runs", text: "Payment runs prepared in your system on the schedule you choose, ready for your team to approve and release." },
      { title: "Vendor onboarding and master data", text: "New vendors set up with the right bank details, payment terms and tax information, and duplicate vendors kept out." },
      { title: "Vendor statement reconciliations", text: "Vendor statements agreed to your ledger, so missing bills, unused credits and duplicate payments are caught." },
      { title: "AP aging review and accruals", text: "Aging reviewed for old or unusual items, and accruals booked for goods and services received but not yet billed." },
      { title: "Matching bills to purchase orders and receipts", text: "Bills checked against purchase orders and goods receipts, with differences flagged before anything is paid." },
      { title: "Month-end AP close and reporting", text: "AP reconciled to the general ledger at month end, with an AP aging report for your review." },
    ],
    whoFor:
      "Growing companies whose finance team is spending too much time chasing invoices and approvals, and businesses moving AP onto tools like Bill.com, Tipalti or NetSuite.",
    signs: [
      "Bills sit in inboxes waiting to be entered or approved",
      "Vendors chase you for payment, or their statements don't agree with your books",
      "Payment runs are put together at the last minute, with no clear approval trail",
      "Your AP balance needs manual fixes at month end before you can trust it",
      "You are moving AP into Bill.com, Tipalti or NetSuite and want it run properly",
    ],
    steps: [
      { title: "Review your process", text: "We look at how bills arrive, who approves them and how payments go out today." },
      { title: "Agree the routine", text: "Together we set coding rules, approvers and a payment run schedule that suits your cash flow." },
      { title: "Process and prepare payments", text: "We capture, code and match bills, send them for approval and prepare payment runs for your release." },
      { title: "Reconcile and report", text: "At month end we reconcile AP to the ledger and vendor statements and share the AP aging." },
    ],
    softwareNote:
      "We work inside your AP tool and accounting system, whether bills flow through Bill.com, Tipalti, MineralTree, Lightyear or Dext, or go straight into NetSuite, QuickBooks Online or Xero.",
    software: ["Oracle NetSuite", "QuickBooks Online", "Xero", "Bill.com", "Tipalti", "MineralTree", "Lightyear", "Dext"],
    faqs: [
      {
        q: "Which accounts payable tools do you work with?",
        a: "We work hands-on with Bill.com, Tipalti, MineralTree, Lightyear and Dext, and with AP directly in Oracle NetSuite, QuickBooks Online and Xero.",
      },
      {
        q: "Who releases the payments, you or us?",
        a: "We prepare and schedule payment runs in your system. Approval and release stay with the people you choose, so you keep control of cash.",
      },
      {
        q: "Can you clean up an AP backlog?",
        a: "Yes. We can catch up unprocessed bills and reconcile vendor balances, then move you onto a regular weekly cycle.",
      },
      {
        q: "How do you stop bills being paid twice?",
        a: "Before a bill goes into a payment run we check it against existing bills, purchase orders and vendor statements. Anything that looks like a duplicate is flagged to you rather than paid.",
      },
      {
        q: "Can you handle bills in other currencies?",
        a: "Yes, where your accounting system is set up for multiple currencies.",
      },
    ],
    related: ["accounts-receivable", "month-end-close", "outsourced-bookkeeping"],
  },
  {
    slug: "accounts-receivable",
    name: "Accounts Receivable Management",
    short: "Invoicing, cash application and collections follow-up that keep cash coming in.",
    featured: true,
    title: "Outsourced Accounts Receivable Services | AR Management | Grandeur Advisors",
    description:
      "Outsourced accounts receivable (AR) services: customer invoicing, cash application, collections follow-up and AR aging reports for businesses in the USA, UK, Canada, Europe, Australia and beyond, in NetSuite, QuickBooks and Xero.",
    h1: "Outsourced accounts receivable services",
    intro:
      "We take care of invoicing, cash application and collections follow-up, so your customers are billed correctly, payments are matched, and you always know who owes you what.",
    includes: [
      { title: "Customer invoicing and credit notes", text: "Invoices and credit notes raised from your contracts, orders or billing data, and checked before they go out." },
      { title: "Cash application and payment matching", text: "Customer receipts matched to the right invoices, including part payments, deductions and bank fees." },
      { title: "Collections reminders and follow-up", text: "Reminders prepared or sent on the schedule you agree, plus a clear list of overdue accounts for your team." },
      { title: "AR aging reports", text: "Aging reports showing who owes what and for how long, with notes on disputed items." },
      { title: "Customer statement reconciliations", text: "Customer accounts agreed to statements, so unapplied cash and old credits are cleared." },
      { title: "Marketplace and payment gateway settlements", text: "Payouts split into sales, fees, refunds and taxes and matched to the bank, using A2X where it fits." },
      { title: "Bad debt and allowance review", text: "Old balances reviewed with you, with allowances or write-offs booked once you approve them." },
      { title: "Month-end AR close and reporting", text: "AR reconciled to the general ledger, with foreign currency balances revalued at month end." },
    ],
    whoFor:
      "B2B companies with growing invoice volumes, and e-commerce brands that need marketplace and payment gateway payouts matched to their books.",
    signs: [
      "Invoices go out late or with errors, and customers query them",
      "Payments arrive but nobody is sure which invoices they cover",
      "Overdue balances keep growing and no one has time to follow up",
      "Marketplace and payment gateway payouts don't agree with your sales",
      "You can't get a reliable AR aging report when you need one",
    ],
    steps: [
      { title: "Review billing and collections", text: "We look at how you invoice, how customers pay and where cash gets stuck today." },
      { title: "Agree the rules", text: "We agree invoice timing, the reminder schedule and who speaks to your customers." },
      { title: "Invoice and apply cash", text: "Invoices go out on time and every receipt is matched to the right invoice." },
      { title: "Follow up and report", text: "Overdue accounts are followed up and you get a clear AR aging at month end." },
    ],
    softwareNote:
      "We invoice and apply cash in NetSuite, QuickBooks Online or Xero, and use A2X to bring marketplace and payment gateway settlements into your books.",
    software: ["Oracle NetSuite", "QuickBooks Online", "Xero", "A2X"],
    faqs: [
      {
        q: "Can you handle multi-currency receivables?",
        a: "Yes. We work with multi-currency AR in NetSuite and other systems, including revaluation at month end.",
      },
      {
        q: "Do you work with e-commerce sales channels?",
        a: "Yes. We reconcile marketplace and payment gateway settlements, using tools such as A2X where they fit.",
      },
      {
        q: "Will you contact our customers directly?",
        a: "Only if you want us to. Many clients prefer us to prepare reminders and aging reports while they keep customer contact.",
      },
      {
        q: "Can you clear unapplied cash and old balances?",
        a: "Yes. We review unapplied payments, credits and old balances, agree them with you and clean up the ledger.",
      },
    ],
    related: ["accounts-payable", "month-end-close", "management-reporting"],
  },
  {
    slug: "outsourced-bookkeeping",
    name: "Outsourced Bookkeeping",
    short: "Accurate, up-to-date books every week, kept by a CPA-led team.",
    featured: true,
    title: "Outsourced Bookkeeping Services for Growing Businesses | Grandeur Advisors",
    description:
      "Outsourced and online bookkeeping services for businesses in the USA, UK, Canada, Europe, Australia and beyond: daily transaction coding, bank reconciliations and weekly reporting in NetSuite, QuickBooks Online and Xero, by a CPA-led team.",
    h1: "Outsourced bookkeeping services",
    intro:
      "A CPA-led team keeps your books accurate and current, from daily transaction coding to bank reconciliations and weekly reporting, in the accounting system you already use.",
    includes: [
      { title: "Daily transaction coding", text: "Bank, card and other transactions coded to the right accounts as they come in, not in a rush at month end." },
      { title: "Bank and credit card reconciliations", text: "Every bank and card account reconciled to the statement, with unmatched items followed up." },
      { title: "Weekly reporting", text: "A short weekly update on cash, key balances and anything that needs your attention." },
      { title: "Receipt and document capture", text: "Receipts and bills collected through tools like Dext and attached to the transactions in your books." },
      { title: "Payroll journal entries", text: "Reports from your payroll provider booked to the right wage, tax and liability accounts." },
      { title: "Fixed asset register", text: "Assets recorded when they are bought, with depreciation booked each month." },
      { title: "Prepaid and accrual schedules", text: "Prepayments spread over the right periods and accruals booked, so each month shows its true costs." },
      { title: "Clean-up and catch-up bookkeeping", text: "Books that are behind or messy brought up to date and reconciled, then kept current." },
    ],
    whoFor:
      "Founders and finance leads who want reliable books without hiring in-house, and companies that have outgrown a part-time bookkeeper.",
    signs: [
      "Your books are months behind, or only updated at year end",
      "Bank and card accounts haven't been reconciled for a while",
      "You don't trust the numbers enough to make decisions with them",
      "Your part-time bookkeeper can no longer keep up with volumes",
      "Your accountant or auditor keeps coming back with questions",
    ],
    steps: [
      { title: "Health check", text: "We review your books, chart of accounts and bank feeds to see what needs fixing first." },
      { title: "Catch up", text: "If the books are behind, we bring them up to date and reconcile every account." },
      { title: "Keep current", text: "Transactions are coded and reconciled on a regular cycle, with any questions sent to you in one list." },
      { title: "Report", text: "Weekly updates, and clean books you can hand to your accountant or auditor." },
    ],
    softwareNote:
      "We keep your books in NetSuite, QuickBooks Online, Xero, Zoho or Odoo, with Dext for receipts and A2X for e-commerce settlements.",
    software: ["Oracle NetSuite", "QuickBooks Online", "Xero", "Zoho", "Odoo", "Dext", "A2X"],
    faqs: [
      {
        q: "Which accounting software do you use?",
        a: "We work in your system. Most often that is Oracle NetSuite, QuickBooks Online or Xero, and we also use Zoho, Odoo, Dext and A2X.",
      },
      {
        q: "Can you catch up books that are behind?",
        a: "Yes. We regularly bring books up to date, reconcile every account, and then keep them current going forward.",
      },
      {
        q: "Which accounting standards do you follow?",
        a: "We keep books in line with US GAAP or IFRS, depending on how your business reports.",
      },
      {
        q: "Is bookkeeping the same as a month-end close?",
        a: "They work together. Bookkeeping keeps transactions coded and reconciled through the month. The month-end close adds accruals, balance sheet reconciliations and a review before the period is locked. Many clients use us for both.",
      },
    ],
    related: ["month-end-close", "management-reporting", "accounts-payable"],
  },
  {
    slug: "month-end-close",
    name: "Month-End Close & Reconciliations",
    short: "A dependable close every month, with every balance sheet account reconciled.",
    featured: false,
    title: "Month-End Close Services & Account Reconciliations | Grandeur Advisors",
    description:
      "Outsourced month-end close and account reconciliation services: bank reconciliations, accruals, balance sheet reconciliations and close checklists in NetSuite, QuickBooks and Xero.",
    h1: "Month-end close and reconciliation services",
    intro:
      "We run a structured month-end close: every bank and balance sheet account reconciled, accruals and adjustments booked, and the books locked with a clear close checklist.",
    includes: [
      { title: "Bank and credit card reconciliations", text: "All bank and card accounts reconciled to month-end statements." },
      { title: "Balance sheet account reconciliations", text: "Every balance sheet account supported by a reconciliation or schedule, with differences investigated." },
      { title: "Accruals, prepaids and deferrals", text: "Costs and revenue recorded in the right period, with schedules showing how each balance is made up." },
      { title: "Intercompany reconciliations", text: "Balances between group entities agreed, so the group numbers are ready to consolidate." },
      { title: "Multi-currency revaluation", text: "Foreign currency balances revalued at month-end rates, with exchange gains and losses booked." },
      { title: "Fixed asset and depreciation entries", text: "Additions and disposals recorded and depreciation booked each month." },
      { title: "Close checklist and review", text: "A written checklist of every close task, so nothing is missed and each step is reviewed." },
      { title: "Period lock and close sign-off", text: "Once reviewed, the period is locked so the numbers you have reported don't change afterwards." },
    ],
    whoFor:
      "Companies whose close keeps slipping, multi-entity groups that need intercompany balances to agree, and teams preparing for an audit or investor reporting.",
    signs: [
      "The close takes longer every month, or keeps slipping",
      "Balance sheet accounts carry balances nobody can explain",
      "Intercompany balances between your entities don't agree",
      "Leadership or investors wait too long for monthly numbers",
      "An audit or due diligence is coming and you need clean balances",
    ],
    steps: [
      { title: "Map your close", text: "We list every task in your current close, who does it and where it gets stuck." },
      { title: "Build the checklist", text: "We agree a close calendar and checklist with clear owners and deadlines." },
      { title: "Close and reconcile", text: "Each month we book adjustments and reconcile every balance sheet account." },
      { title: "Review and lock", text: "Reconciliations are reviewed, open items are shared with you and the period is locked." },
    ],
    softwareNote:
      "We close the books in NetSuite, QuickBooks Online and Xero, including multi-subsidiary and multi-currency setups in NetSuite.",
    software: ["Oracle NetSuite", "QuickBooks Online", "Xero"],
    faqs: [
      {
        q: "Can you run the month-end close in NetSuite?",
        a: "Yes. We close the books in NetSuite, including multi-subsidiary and multi-currency setups.",
      },
      {
        q: "Do you reconcile every balance sheet account?",
        a: "Yes. Each month we reconcile bank, card and balance sheet accounts and support them with schedules your reviewers and auditors can follow.",
      },
      {
        q: "Do we need to change our accounting system?",
        a: "No. We run the close in the system you already use.",
      },
      {
        q: "What do we receive after each close?",
        a: "Reconciled balance sheet accounts with supporting schedules, the completed close checklist and a list of any open items that need your input. Financial statements and management accounts can be added through our management reporting service.",
      },
    ],
    related: ["outsourced-bookkeeping", "management-reporting", "audit-support"],
  },
  {
    slug: "management-reporting",
    name: "Management Reporting & Financial Statements",
    short: "Monthly financial statements and management accounts you can make decisions with.",
    featured: false,
    title: "Management Reporting & Management Accounts Services | Grandeur Advisors",
    description:
      "Monthly financial statements, management accounts and custom KPI reports for businesses in the USA, UK, Canada, Europe, Australia and beyond, including NetSuite saved searches and custom reports.",
    h1: "Management reporting and financial statements",
    intro:
      "We turn closed books into monthly financial statements and management accounts, with the custom reports and KPIs your leadership team actually uses.",
    includes: [
      { title: "Monthly profit and loss, balance sheet and cash flow", text: "A full set of monthly financial statements prepared from closed, reconciled books." },
      { title: "Management accounts packs", text: "A monthly pack with the statements, key movements explained in plain language and the figures leadership asks for." },
      { title: "Budget vs actual reporting", text: "Results compared with budget or forecast, with the main differences explained." },
      { title: "KPI and department reports", text: "The measures that matter to your business, reported by department, location or class." },
      { title: "Weekly reporting", text: "Short weekly updates on cash and key figures between month ends." },
      { title: "NetSuite saved searches", text: "Saved searches built in NetSuite so the data you need is one click away." },
      { title: "Custom reports and dashboards", text: "Reports and dashboards set up in your system so they refresh each month instead of being rebuilt by hand." },
      { title: "Investor and lender reporting", text: "Packs and schedules prepared in the format your investors or lenders ask for." },
    ],
    whoFor:
      "Owners, boards and investors who need clear monthly numbers, and finance teams that want reports built once and refreshed every month.",
    signs: [
      "You see monthly numbers weeks after month end, if at all",
      "Reports are rebuilt by hand in spreadsheets every month",
      "Your board or investors ask for numbers you can't easily produce",
      "You have a budget but no regular budget vs actual review",
      "Department heads don't see the numbers they are responsible for",
    ],
    steps: [
      { title: "Agree what you need", text: "We find out which decisions you make each month and which numbers support them." },
      { title: "Design the pack", text: "We agree the layout, KPIs and level of detail with you before building anything." },
      { title: "Build it in your system", text: "Reports and saved searches are set up so they refresh from your books." },
      { title: "Deliver every month", text: "After each close you receive the pack, with the main movements explained." },
    ],
    softwareNote:
      "Reports are built in NetSuite, QuickBooks Online or Xero, so they refresh from your books instead of being rebuilt in spreadsheets.",
    software: ["Oracle NetSuite", "QuickBooks Online", "Xero"],
    faqs: [
      {
        q: "Can you build custom reports in NetSuite?",
        a: "Yes. We create saved searches and custom reports in NetSuite so the numbers you need are available every month.",
      },
      {
        q: "Do you prepare financial statements under US GAAP or IFRS?",
        a: "Both. We prepare statements under the framework your business reports in.",
      },
      {
        q: "Do our books need to be closed first?",
        a: "Yes. Reports are only as good as the books behind them. If your close needs work, we can run it through our month-end close service.",
      },
      {
        q: "Can you report for a group of companies?",
        a: "Yes. We report for each entity and for the group, including multi-subsidiary setups in NetSuite.",
      },
    ],
    related: ["month-end-close", "fractional-cfo", "outsourced-bookkeeping"],
  },
  {
    slug: "fractional-cfo",
    name: "Fractional CFO Services",
    short: "Senior finance leadership when you need it, without a full-time hire.",
    featured: false,
    title: "Fractional CFO Services | Part-Time CFO & Finance Director | Grandeur Advisors",
    description:
      "Fractional CFO and part-time finance director services for growing businesses worldwide: financial leadership, reporting oversight, cash management and finance process improvement.",
    h1: "Fractional CFO services",
    intro:
      "Our fractional CFOs give you senior finance leadership on a part-time basis: oversight of your numbers, better finance processes, and a partner for the decisions that matter.",
    includes: [
      { title: "Finance leadership and oversight", text: "A senior finance partner who oversees your accounting team or outsourced finance function." },
      { title: "Review of monthly results", text: "A monthly review of results with you, focused on what changed and why." },
      { title: "Cash flow management", text: "Your cash position and short-term cash needs reviewed, so there are fewer surprises." },
      { title: "Budgeting and forecasting support", text: "Help building the annual budget and keeping forecasts up to date." },
      { title: "Finance process and controls review", text: "A review of how money moves through the business, with practical fixes to controls and approvals." },
      { title: "Accounting system selection advice", text: "Advice on when to move systems and which one fits, including NetSuite." },
      { title: "Board and investor reporting", text: "Board packs and investor updates prepared and reviewed." },
      { title: "Support through audits", text: "A senior contact for your auditors, and support through the year-end process." },
    ],
    whoFor:
      "Founder-led and growing companies that need CFO-level thinking but not a full-time CFO. In the UK this role is often called a part-time or fractional finance director.",
    signs: [
      "You are making big decisions without a senior finance view",
      "Cash is tight or hard to predict",
      "Investors, lenders or your board expect more from finance",
      "Your finance team needs direction, but not a full-time CFO",
      "You are choosing or changing accounting systems",
    ],
    steps: [
      { title: "Understand the business", text: "We learn your goals, your numbers and your finance team before suggesting anything." },
      { title: "Set priorities", text: "We agree the few finance priorities that matter most right now." },
      { title: "Work to a regular rhythm", text: "Regular check-ins and a monthly results review, at the time commitment that suits you." },
      { title: "Adjust as you grow", text: "As your needs change, the scope changes with them." },
    ],
    softwareNote:
      "Our CFOs work with your numbers in NetSuite, QuickBooks Online or Xero, and can advise when it is time to move to a larger system.",
    software: ["Oracle NetSuite", "QuickBooks Online", "Xero"],
    faqs: [
      {
        q: "What is a fractional CFO?",
        a: "A senior finance leader who works with your business part-time. You get CFO experience for the hours you need, instead of a full-time salary.",
      },
      {
        q: "Who are your fractional CFOs?",
        a: "Sumit Bhutada and Chetan Bhutada lead our fractional CFO work. You can read about them on our About page.",
      },
      {
        q: "How much time does a fractional CFO spend with us?",
        a: "It depends on what you need. We agree the scope and time commitment at the start and adjust it as the business changes.",
      },
      {
        q: "Can a fractional CFO work with our existing accountants?",
        a: "Yes. They can oversee your in-house team or outside accountants, or work alongside our own bookkeeping and close team.",
      },
    ],
    related: ["management-reporting", "month-end-close", "erp-implementation-migration"],
  },
  {
    slug: "erp-implementation-migration",
    name: "ERP Implementation & Data Migration",
    short: "NetSuite implementations and moves between accounting systems, done carefully.",
    featured: true,
    title: "NetSuite Implementation & Accounting System Migration Services | Grandeur Advisors",
    description:
      "NetSuite implementation support and accounting data migration: AP, AR and fixed asset setup, multi-subsidiary and multi-currency configuration, and migration between accounting systems.",
    h1: "NetSuite implementation and accounting data migration",
    intro:
      "We help you move to NetSuite or between accounting systems without losing data or control: clean migration, finance modules set up properly, and reports ready from day one.",
    includes: [
      { title: "NetSuite implementation support", text: "Finance input throughout your NetSuite project, so the system works the way your accounting team does." },
      { title: "Data migration between accounting systems", text: "Customers, vendors, open items and balances moved from your old system and checked against it." },
      { title: "Chart of accounts design and mapping", text: "A chart of accounts designed around your reporting and mapped from the old system." },
      { title: "AP, AR and fixed asset module setup", text: "Finance modules configured with the workflows, terms and settings your team will use every day." },
      { title: "Multi-subsidiary and multi-currency setup", text: "Subsidiaries, currencies and intercompany settings configured for group reporting." },
      { title: "Opening balance and history migration", text: "Opening balances and the history you need loaded and reconciled to the old system." },
      { title: "Saved searches and custom reports", text: "The reports your team relies on rebuilt in the new system before go-live." },
      { title: "Post go-live month-end close", text: "Support through the first closes in the new system, so issues are fixed early." },
    ],
    whoFor:
      "Companies outgrowing QuickBooks, Xero or spreadsheets, and NetSuite users whose setup needs fixing before it slows down the close.",
    signs: [
      "QuickBooks, Xero or spreadsheets can no longer handle your volumes or entities",
      "You have bought NetSuite and need the finance side set up properly",
      "Your NetSuite setup slows down the close or gives unreliable reports",
      "You are worried about losing history or balances in a system move",
      "You need multi-entity or multi-currency reporting",
    ],
    steps: [
      { title: "Plan", text: "We review your current system, data and reports, and agree what moves across and what doesn't." },
      { title: "Design and map", text: "The chart of accounts, subsidiaries and modules are designed and mapped from the old system." },
      { title: "Migrate and test", text: "Data is moved and reconciled to the old system before go-live." },
      { title: "Go live and close", text: "We support your team through go-live and the first month-end closes." },
    ],
    softwareNote:
      "We work in NetSuite and in the systems businesses most often move from, including QuickBooks Online, Xero, Zoho and Odoo.",
    software: ["Oracle NetSuite", "QuickBooks Online", "Xero", "Zoho", "Odoo"],
    faqs: [
      {
        q: "Can you migrate us from QuickBooks or Xero to NetSuite?",
        a: "Yes. We map your chart of accounts, migrate balances and history, and reconcile everything after the move.",
      },
      {
        q: "Do you set up multi-subsidiary and multi-currency in NetSuite?",
        a: "Yes, along with the AP, AR and fixed asset modules your team will use every day.",
      },
      {
        q: "Do you stay on after go-live?",
        a: "We can. Many clients keep us for daily bookkeeping, month-end close and reporting in the new system.",
      },
      {
        q: "Will we lose our transaction history?",
        a: "No. We agree with you how much history to bring across, migrate it and reconcile the balances to your old system.",
      },
    ],
    related: ["month-end-close", "management-reporting", "accounts-payable"],
  },
  {
    slug: "audit-support",
    name: "Audit Support",
    short: "Audit-ready books, schedules and reconciliations, and a team that answers auditor requests.",
    featured: false,
    title: "Audit Support & Audit Preparation Services | Grandeur Advisors",
    description:
      "Audit support and audit preparation services: reconciled balance sheets, supporting schedules, auditor request (PBC) lists and liaison with your external auditors.",
    h1: "Audit support and audit preparation",
    intro:
      "We get your books audit-ready and work alongside your external auditors, preparing the reconciliations, schedules and documents they ask for.",
    includes: [
      { title: "Audit readiness review", text: "A review of your books before the audit starts, so issues are fixed before your auditors find them." },
      { title: "Balance sheet reconciliations and schedules", text: "Every balance sheet account reconciled, with a schedule auditors can tie back to the ledger." },
      { title: "Auditor request (PBC) list preparation", text: "Items on your auditor's request (PBC) list prepared and tracked until complete." },
      { title: "Supporting documents and samples", text: "Invoices, contracts and other evidence pulled for the samples your auditors select." },
      { title: "Fixed asset and accrual schedules", text: "Fixed asset roll-forwards and detailed accrual schedules." },
      { title: "Proposed adjustment review", text: "Auditor adjustments reviewed with you and booked once agreed." },
      { title: "Liaison with your auditors", text: "Auditor questions answered directly, so your team can keep running the business." },
      { title: "Year-end close support", text: "A full year-end close, with cut-off and accruals checked." },
    ],
    whoFor:
      "Companies facing their first audit, and finance teams that want their year end to run smoothly with fewer auditor follow-up questions.",
    signs: [
      "Your first audit is coming up",
      "Last year's audit ran late or brought many follow-up questions",
      "Balance sheet accounts don't have supporting schedules",
      "Your team doesn't have time to answer auditor requests",
      "Investors, lenders or a buyer now require audited accounts",
    ],
    steps: [
      { title: "Readiness review", text: "We check your books and schedules against what auditors typically ask for." },
      { title: "Fix and prepare", text: "Reconciliations, schedules and supporting documents are prepared before fieldwork starts." },
      { title: "Support fieldwork", text: "We work through the request list and answer questions as they come in." },
      { title: "Close out", text: "Adjustments are booked, final schedules updated and lessons noted for next year." },
    ],
    softwareNote:
      "We prepare schedules from your books in NetSuite, QuickBooks Online or Xero, so every figure ties back to the ledger.",
    software: ["Oracle NetSuite", "QuickBooks Online", "Xero"],
    faqs: [
      {
        q: "Do you perform the audit?",
        a: "No. We prepare your books and documents and support your team through the audit. The audit itself is carried out by your independent auditors.",
      },
      {
        q: "Which frameworks do you prepare audit schedules under?",
        a: "US GAAP and IFRS.",
      },
      {
        q: "When should we start preparing?",
        a: "As early as you can before your year end. A readiness review gives you time to fix issues before your auditors arrive.",
      },
    ],
    related: ["month-end-close", "management-reporting", "fractional-cfo"],
  },
];

export const serviceBySlug = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));

// Order used on the home page: owner's top three first.
export const SERVICE_ORDER = [
  "accounts-payable",
  "accounts-receivable",
  "outsourced-bookkeeping",
  "erp-implementation-migration",
  "month-end-close",
  "management-reporting",
  "fractional-cfo",
  "audit-support",
];
