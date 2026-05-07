export const company = {
  name: 'Infraconnect',
  tagline: 'Accounting systems for transport and infrastructure businesses.',
  phone: '+91 92321 83621',
  phoneHref: 'tel:+919232183621',
  whatsappNumber: '919232183621',
  whatsappText:
    'Hello Infraconnect, I want help with accounting and billing for my transport or construction business.',
  email: 'infraconnectbharat@gmail.com',
  address: 'India - remote support for transport, construction, sand, gravel, and infrastructure businesses',
  hours: 'Mon to Sat, 10:00 AM - 6:00 PM',
  socials: [
    { label: 'Facebook', href: 'https://facebook.com/' },
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
  ],
};

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Work Demo', path: '/work-demo' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export const services = [
  {
    icon: 'truck',
    title: 'Dumper Trip Accounting',
    short: 'Daily trip ledgers with vehicle number, party, material, route, rate, commission, and payment status.',
    details:
      'We convert raw challans, WhatsApp trip messages, and driver notes into clean trip books that help owners verify every load, every kilometer, and every outstanding bill.',
    points: ['Trip-wise earning sheets', 'Vehicle and driver summaries', 'Party-wise pending amounts'],
  },
  {
    icon: 'diesel',
    title: 'Diesel Expense Tracking',
    short: 'Pump slips and cash diesel entries organized against vehicle, driver, route, and trip revenue.',
    details:
      'Track diesel consumption, fuel cost per trip, and unusual expense movement so leakage, unrecorded cash, and low-margin routes can be identified quickly.',
    points: ['Diesel slip register', 'Average fuel cost reports', 'Cash and credit fuel separation'],
  },
  {
    icon: 'invoice',
    title: 'Billing Management',
    short: 'Professional party bills, payment follow-ups, invoice registers, and month-end billing packs.',
    details:
      'We prepare accurate billing sheets and invoice-ready summaries for contractors, crusher owners, RMC plants, transporters, and project clients.',
    points: ['Party-wise billing files', 'Payment received tracking', 'Tax-ready invoice summaries'],
  },
  {
    icon: 'chart',
    title: 'Profit/Loss Reports',
    short: 'Vehicle-wise and party-wise profit reporting with trips, expenses, outstanding, and net margin.',
    details:
      'Owners get a clear view of which vehicle, customer, project, or material line is making money and where cash is getting stuck.',
    points: ['Vehicle profit reports', 'Project margin reports', 'Monthly owner dashboards'],
  },
  {
    icon: 'balance',
    title: 'Credit/Debit Tracking',
    short: 'Ledger-style tracking for parties, drivers, pumps, mechanics, brokers, contractors, and suppliers.',
    details:
      'We maintain clean receivable and payable ledgers so your team can stop chasing notebook entries and know exactly who owes what.',
    points: ['Receivable aging', 'Supplier payable records', 'Driver advance adjustment'],
  },
  {
    icon: 'software',
    title: 'Vyapar Software Management',
    short: 'Daily entry, item setup, customer ledgers, invoice creation, and report extraction in Vyapar.',
    details:
      'For businesses already using Vyapar, we manage disciplined entries and reporting so the software becomes a business control system instead of a pending-entry burden.',
    points: ['Vyapar invoice entry', 'Customer and item setup', 'Report export and reconciliation'],
  },
  {
    icon: 'route',
    title: 'Transport Business Accounting',
    short: 'End-to-end accounting support for fleet owners, transport contractors, and material suppliers.',
    details:
      'From trips and freight bills to diesel, maintenance, advances, and owner reporting, we keep the numbers ready for daily decisions and monthly review.',
    points: ['Fleet cash flow reports', 'Maintenance expense tracking', 'Monthly closing support'],
  },
];

export const whyChoose = [
  {
    title: 'Built for ground operations',
    body: 'Our formats match how transport and construction businesses actually work: challans, trip slips, diesel slips, driver advances, cash payments, and party ledgers.',
  },
  {
    title: 'Owner-ready reporting',
    body: 'You get short, decision-friendly summaries instead of confusing sheets. Pending payments, diesel cost, trip count, and margin are visible at a glance.',
  },
  {
    title: 'Fast daily entry discipline',
    body: 'Daily work is recorded before details are forgotten. This reduces billing disputes, missing slips, and month-end pressure.',
  },
  {
    title: 'Confidential and dependable',
    body: 'Business data is handled with clear access discipline. Reports are shared only with approved owners, partners, or office staff.',
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Collect daily records',
    body: 'Send trip slips, diesel slips, party details, and payment updates through WhatsApp, email, or shared folders.',
  },
  {
    step: '02',
    title: 'Clean and enter data',
    body: 'We structure entries into accounting sheets, Vyapar records, invoice registers, and party ledgers.',
  },
  {
    step: '03',
    title: 'Review exceptions',
    body: 'Missing rates, duplicate trips, unusual diesel entries, and pending payment gaps are flagged for quick correction.',
  },
  {
    step: '04',
    title: 'Share reports',
    body: 'Owners receive daily, weekly, and monthly reports for trips, billing, outstanding, expenses, and profit.',
  },
];

export const metrics = [
  { label: 'Trips organized monthly', value: 4200, suffix: '+' },
  { label: 'Billing records checked', value: 18000, suffix: '+' },
  { label: 'Average reporting time saved', value: 12, suffix: ' hrs/week' },
  { label: 'Ledger categories managed', value: 35, suffix: '+' },
];

export const demoGallery = [
  {
    title: 'Trip Register',
    label: 'Daily movement',
    columns: ['Vehicle', 'Material', 'Trips', 'Amount'],
    rows: [
      ['MH 12 AB 4581', 'Sand', '8', 'Rs. 48,000'],
      ['CG 04 DX 9910', 'Gitti', '6', 'Rs. 39,600'],
      ['RJ 27 KA 6124', 'Murrum', '5', 'Rs. 27,500'],
    ],
    total: 'Rs. 1,15,100',
    status: 'Reconciled',
  },
  {
    title: 'Diesel Report',
    label: 'Expense control',
    columns: ['Vehicle', 'Liters', 'Cost', 'Avg/Trip'],
    rows: [
      ['MH 12 AB 4581', '186', 'Rs. 17,298', '23.2 L'],
      ['CG 04 DX 9910', '142', 'Rs. 13,206', '23.6 L'],
      ['RJ 27 KA 6124', '118', 'Rs. 10,974', '23.6 L'],
    ],
    total: 'Rs. 41,478',
    status: 'Variance OK',
  },
  {
    title: 'Billing Register',
    label: 'Party invoices',
    columns: ['Party', 'Bill No.', 'Value', 'Pending'],
    rows: [
      ['RMC Yard 4', 'INV-1482', 'Rs. 86,400', 'Rs. 0'],
      ['Highway Site B', 'INV-1483', 'Rs. 1,24,800', 'Rs. 54,800'],
      ['Crusher Unit', 'INV-1484', 'Rs. 67,200', 'Rs. 17,200'],
    ],
    total: 'Rs. 2,78,400',
    status: '2 follow-ups',
  },
];

export const workDemoCards = [
  {
    icon: 'trip',
    title: 'Trip reports',
    subtitle: 'Daily and monthly trip summaries with vehicle, material, party, route, rate, and total amount.',
    stats: ['132 trips closed', '4 vehicles active', 'Rs. 7.42 lakh billing'],
    rows: [
      ['Date', 'Vehicle', 'Route', 'Net'],
      ['06 May', 'MH 12 AB 4581', 'Crusher to Site A', 'Rs. 72,000'],
      ['06 May', 'CG 04 DX 9910', 'Riverbed to Plant', 'Rs. 58,800'],
      ['07 May', 'RJ 27 KA 6124', 'Depot to Project', 'Rs. 44,000'],
    ],
  },
  {
    icon: 'sheet',
    title: 'Accounting sheets',
    subtitle: 'Clean debit, credit, receivable, payable, advance, and settlement sheets for daily office control.',
    stats: ['18 ledgers updated', 'Rs. 3.2 lakh pending', '9 payments matched'],
    rows: [
      ['Ledger', 'Debit', 'Credit', 'Balance'],
      ['Driver Advance', 'Rs. 42,000', 'Rs. 18,000', 'Rs. 24,000 Dr'],
      ['Diesel Pump', 'Rs. 0', 'Rs. 96,500', 'Rs. 96,500 Cr'],
      ['Party Receivable', 'Rs. 2,78,400', 'Rs. 1,14,000', 'Rs. 1,64,400 Dr'],
    ],
  },
  {
    icon: 'diesel',
    title: 'Diesel reports',
    subtitle: 'Fuel slips, pump credit, cash diesel, vehicle average, and route-wise diesel performance.',
    stats: ['446 liters entered', 'Rs. 41,478 cost', '2 unusual entries flagged'],
    rows: [
      ['Vehicle', 'Liters', 'Trips', 'Cost/Trip'],
      ['MH 12 AB 4581', '186', '8', 'Rs. 2,162'],
      ['CG 04 DX 9910', '142', '6', 'Rs. 2,201'],
      ['RJ 27 KA 6124', '118', '5', 'Rs. 2,195'],
    ],
  },
  {
    icon: 'invoice',
    title: 'Billing examples',
    subtitle: 'Party-ready bill summaries with challan count, material, unit rate, amount, received, and pending.',
    stats: ['11 invoices prepared', 'Rs. 6.8 lakh billed', 'Rs. 2.1 lakh pending'],
    rows: [
      ['Party', 'Trips', 'Bill Value', 'Status'],
      ['RMC Yard 4', '18', 'Rs. 1,44,000', 'Paid'],
      ['Highway Site B', '26', 'Rs. 2,34,000', 'Part paid'],
      ['Crusher Unit', '12', 'Rs. 96,000', 'Pending'],
    ],
  },
  {
    icon: 'profit',
    title: 'Profit/loss calculations',
    subtitle: 'Vehicle-wise profit after diesel, driver expense, maintenance, commission, and party deductions.',
    stats: ['Rs. 1.82 lakh gross', 'Rs. 63,400 expenses', '34.8% net margin'],
    rows: [
      ['Vehicle', 'Revenue', 'Expense', 'Profit'],
      ['MH 12 AB 4581', 'Rs. 2,12,000', 'Rs. 1,31,400', 'Rs. 80,600'],
      ['CG 04 DX 9910', 'Rs. 1,76,400', 'Rs. 1,15,900', 'Rs. 60,500'],
      ['RJ 27 KA 6124', 'Rs. 1,11,000', 'Rs. 70,800', 'Rs. 40,200'],
    ],
  },
];

export const testimonials = [
  {
    name: 'Fleet owner, 12 dumpers',
    role: 'Sand and aggregate supply',
    quote:
      'Before Infraconnect, our office spent evenings matching slips and rates. Now daily trip totals, diesel cost, and pending bills are ready before the next morning.',
  },
  {
    name: 'Construction contractor',
    role: 'Road project billing',
    quote:
      'Their billing register reduced disputes with our clients. Every challan is attached to a clear party summary, so payment follow-up has become much easier.',
  },
  {
    name: 'Crusher unit operator',
    role: 'Material dispatch accounting',
    quote:
      'The best part is the owner dashboard. I can see party-wise receivable, vehicle profit, and diesel movement without opening five different files.',
  },
];

export const pricingPlans = [
  {
    name: 'Starter',
    price: 'Rs. 2,999',
    period: '/month',
    description: 'For small operators who need disciplined daily accounting and simple billing support.',
    highlight: false,
    features: [
      'Up to 2 vehicles or one billing unit',
      'Driver hisaab and payment management',
      'Daily trip and diesel entry',
      'Party-wise basic billing sheet',
      'Weekly outstanding report',
      'WhatsApp support during business hours',
    ],
    cta: 'Start Starter',
  },
  {
    name: 'Basic',
    price: 'Rs. 4,999',
    period: '/month',
    description: 'For small operators who need disciplined daily accounting and simple billing support.',
    highlight: false,
    features: [
      'Up to 3 vehicles or one billing unit',
      'Driver hisaab and payment management',
      'Daily trip and diesel entry',
      'Party-wise basic billing sheet',
      'Weekly outstanding report',
      'WhatsApp support during business hours',
    ],
    cta: 'Start Basic',
  },
  {
    name: 'Standard',
    price: 'Rs. 8,999',
    period: '/month',
    description: 'For growing transport and material businesses that need full ledger and reporting control.',
    highlight: true,
    features: [
      'Up to 5 vehicles or three billing units',
      'Driver hisaab and payment management',
      'Trip, diesel, expense, and payment tracking',
      'Vyapar entry support and invoice register',
      'Weekly profit and loss summary',
      'Receivable and payable follow-up sheet',
      'Priority WhatsApp and call support',
    ],
    cta: 'Choose Standard',
  },
  {
    name: 'Premium',
    price: 'Custom',
    period: '',
    description: 'For fleet owners, contractors, and infrastructure firms with high-volume reporting needs.',
    highlight: false,
    features: [
      'Multi-vehicle and multi-site reporting',
      'Driver hisaab and payment management',
      'Custom owner dashboard',
      'Project-wise profit reports',
      'Dedicated account manager',
      'Monthly closing and review call',
      'Advanced reconciliation and exception tracking',
    ],
    cta: 'Talk to Us',
  },
];

export const faqs = [
  {
    question: 'Can you manage accounts if our trips come through WhatsApp photos?',
    answer:
      'Yes. You can send challan photos, diesel slips, rate confirmations, and payment screenshots through WhatsApp. We organize them into structured sheets and reports.',
  },
  {
    question: 'Do you work only with dumper businesses?',
    answer:
      'No. We support dumper owners, transporters, construction contractors, sand and gravel suppliers, crusher units, and infrastructure service providers.',
  },
  {
    question: 'Can you manage Vyapar software for our office?',
    answer:
      'Yes. We can create customers, items, invoices, ledgers, and reports in Vyapar, then reconcile them with trip and payment records.',
  },
  {
    question: 'How often will reports be shared?',
    answer:
      'Basic plans receive weekly reports. Standard and Premium plans can receive daily summaries, weekly follow-up sheets, and monthly closing reports.',
  },
  {
    question: 'Is our business data kept confidential?',
    answer:
      'Yes. Access is limited to approved team members, and reports are shared only through agreed channels such as owner WhatsApp, email, or secure shared folders.',
  },
];

export const comparisonRows = [
  ['Daily trip entry', 'Yes', 'Yes', 'Yes'],
  ['Diesel and cash expense tracking', 'Basic', 'Advanced', 'Advanced'],
  ['Vyapar software management', 'Add-on', 'Included', 'Included'],
  ['Profit/loss report', 'Weekly', 'Weekly', 'Custom frequency'],
  ['Receivable follow-up sheet', 'Basic', 'Detailed', 'Detailed with aging'],
  ['Dedicated review call', 'Monthly', 'Twice monthly', 'Weekly'],
];

export const industries = [
  'Dumper owners',
  'Sand suppliers',
  'Gravel and gitti suppliers',
  'Construction contractors',
  'Crusher units',
  'Transport fleet owners',
  'Road and infrastructure projects',
  'RMC and material dispatch units',
];
