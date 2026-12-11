import type { PublicPath } from './publicPaths';
import { OG_IMAGE, SITE_ORIGIN } from './site';
import { ORGANIZATION_ID, organizationNode, websiteNode } from './structuredData';

/** Day the guide pages were published. */
export const GUIDE_PUBLISHED = '2026-11-10';

export interface GuideStep {
  /** Bold lead, including its closing punctuation. */
  name: string;
  detail: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface Guide {
  path: PublicPath;
  title: string;
  description: string;
  h1: string;
  shortAnswer: string;
  button: string;
  stepsHeading: string;
  steps: readonly GuideStep[];
  faqs: readonly GuideFaq[];
  /** ISO date this guide was published. Defaults to GUIDE_PUBLISHED. */
  datePublished?: string;
  /** ISO date shown as "Last updated" and written to Article JSON-LD. */
  dateModified: string;
}

export function stepSentence(step: GuideStep): string {
  return `${step.name} ${step.detail}`;
}

export const GUIDES = [
  {
    path: '/guides/track-rent-payments',
    title: 'How to Track Rent Payments as a Landlord',
    description:
      'How landlords can track rent payments: what to record, a seven-step system, handling late rent and a monthly checklist.',
    h1: 'How to track rent payments as a landlord',
    shortAnswer:
      'To track rent payments as a landlord, list every tenancy with its rent and due dates, record each payment in one place, check your bank on a fixed day, mark each payment as paid, part paid or outstanding straight away, follow up missed rent politely and review every property\'s payment history monthly.',
    button: 'Start tracking rent',
    dateModified: '2026-12-11',
    stepsHeading: 'How do you set up a rent tracking system?',
    steps: [
      {
        name: 'List every property and tenancy.',
        detail:
          'Include the address, the tenants, the rent amount, the payment frequency and the start and end dates of each tenancy.',
      },
      {
        name: 'Create a schedule of due dates.',
        detail: 'For each tenancy, list every rent due date for the coming months.',
      },
      {
        name: 'Choose one place to record payments.',
        detail:
          'A spreadsheet or property management software works far better than notes scattered across emails and bank apps.',
      },
      {
        name: 'Check your bank account on a fixed day.',
        detail: 'Match each incoming payment to the right tenant and period.',
      },
      {
        name: 'Mark the status straight away.',
        detail: 'Paid, part paid or outstanding. Do not leave it until the end of the month.',
      },
      {
        name: 'Follow up promptly.',
        detail: 'If a payment is missing, contact the tenant politely and record what was said.',
      },
      {
        name: 'Review monthly.',
        detail: 'Look at each property\'s payment history and note any patterns.',
      },
    ],
    faqs: [
      {
        question: 'What should a landlord record for each rent payment?',
        answer:
          'Record the property, tenant, period covered, amount due, due date, date received, amount received, payment method and status, such as paid, part paid, late or outstanding. Add notes of any conversation or agreement about the payment.',
      },
      {
        question: 'What is the best way to track rent payments?',
        answer:
          'Keep every payment in one place rather than across emails and banking apps. A spreadsheet can work for one or two properties, while property management software keeps rent records alongside property and tenant details as a portfolio grows.',
      },
      {
        question: 'What should I do if a tenant misses a rent payment?',
        answer:
          'Start with a polite message, as missed payments are often a simple mistake such as a failed standing order, and record every contact. Rules on arrears differ across the UK nations, so check GOV.UK or take qualified advice before any formal step.',
      },
      {
        question: 'How often should landlords check rent payments?',
        answer:
          'Pick a fixed day each month, shortly after rent is due, to match incoming payments to tenants and periods. Update each payment\'s status straight away, then review every property\'s payment history once a month to spot patterns early.',
      },
      {
        question: 'Can LushLands track rent payments?',
        answer:
          'Yes. LushLands Management lets you record rent and other charges against a property and take card payments through Stripe Checkout. The property, tenant, maintenance and payment records are on the free plan. LushLands does not hold rent for you or tell you what to charge.',
      },
    ],
  },
  {
    path: '/guides/maintenance-log-template',
    title: 'Rental Property Maintenance Log Template',
    description:
      'A rental property maintenance log template for landlords: what to record, how to set priorities and a simple repairs process.',
    h1: 'Rental property maintenance log: template and guide',
    shortAnswer:
      'A rental property maintenance log is a single dated record of every repair: what was reported, when, by whom, its priority, what action was taken, who did the work and when it was completed. Log each request straight away, set a priority, update it as work progresses and close it once the tenant confirms the fix.',
    button: 'Start my maintenance log',
    dateModified: '2026-12-11',
    stepsHeading: 'How do you run a simple maintenance process?',
    steps: [
      {
        name: 'Make reporting easy.',
        detail: 'Give tenants one clear way to report problems, such as email or a phone number.',
      },
      {
        name: 'Log the request straight away.',
        detail: 'Add it to your maintenance log with the date.',
      },
      {
        name: 'Acknowledge it.',
        detail: 'Let the tenant know you have received the report and what happens next.',
      },
      {
        name: 'Assign the job.',
        detail: 'Arrange a contractor or do the work yourself if you are qualified to.',
      },
      {
        name: 'Record what was done.',
        detail: 'Update the log with the action taken and the completion date.',
      },
      {
        name: 'Close it off.',
        detail: 'Confirm with the tenant that the problem is fixed, then mark it complete.',
      },
    ],
    faqs: [
      {
        question: 'What should a landlord maintenance log include?',
        answer:
          'Include a reference number, the property, date reported, who reported it, a description, priority, action taken, contractor details, completion date and any notes, photos or invoices. If you track costs, add the amount from the invoice.',
      },
      {
        question: 'How should I prioritise repairs?',
        answer:
          'A three-level system works for most landlords. High covers safety, security, heating, hot water and water leaks. Medium covers problems that affect daily life, such as a broken appliance. Low covers minor or cosmetic issues, such as a loose cupboard handle.',
      },
      {
        question: 'Why should landlords keep a maintenance log?',
        answer:
          'A log makes sure no request is forgotten, shows urgent problems at a glance, gives you a dated history if questions arise, reveals repeat issues at a property and keeps track of which contractor did each job and when.',
      },
      {
        question: 'Should safety checks go in the maintenance log?',
        answer:
          'Yes, log routine and safety-related checks alongside repairs. In the UK these can include gas safety, electrical safety and alarm checks, but duties depend on location and letting type, so check GOV.UK or the relevant devolved government and use qualified professionals.',
      },
      {
        question: 'Can I keep a maintenance log in LushLands?',
        answer:
          'Yes. LushLands Management lets you open a maintenance request for a property, describe the job and follow it to completion. A priority is suggested from the description and you can change it. Maintenance records are on the free plan.',
      },
    ],
  },
  {
    path: '/guides/tenant-records',
    title: 'How to Keep Tenant Records as a Landlord',
    description:
      'What landlords should keep in tenant records, how to organise them, handling personal data responsibly and a simple template.',
    h1: 'How to keep tenant records',
    shortAnswer:
      'Good tenant records hold each tenant\'s contact details, tenancy dates, rent, deposit details, key documents, payments, repairs and important correspondence, linked to the property. Keep one record per tenancy in a single secure place, log conversations with dates, set reminders for key dates and only keep personal data you have a proper reason to hold.',
    button: 'Organise my tenant records',
    dateModified: '2026-12-11',
    stepsHeading: 'How should landlords organise tenant records?',
    steps: [
      {
        name: 'Create one record per tenancy.',
        detail: 'Link it to the property so you can see the full history of each home.',
      },
      {
        name: 'Use consistent names for files.',
        detail: 'For example, "Property – Tenant – Document – Date".',
      },
      {
        name: 'Keep documents in one secure place.',
        detail: 'A single system is easier to protect than scattered folders and email attachments.',
      },
      {
        name: 'Log conversations as they happen.',
        detail: 'A short dated note after each important call saves a lot of guesswork later.',
      },
      {
        name: 'Set reminders for key dates.',
        detail: 'Tenancy end dates, rent reviews and routine checks.',
      },
      {
        name: 'Review records at the end of each tenancy.',
        detail: 'Make sure everything is complete before you archive it.',
      },
    ],
    faqs: [
      {
        question: 'What records should a landlord keep for each tenant?',
        answer:
          'Keep contact details, tenancy start and end dates, rent and payment frequency, the signed tenancy agreement and required documents, records of pre-tenancy checks, deposit details, payment history, repairs, inventories and important correspondence.',
      },
      {
        question: 'How should I organise tenant records?',
        answer:
          'Create one record per tenancy linked to the property, name files consistently, store documents in one secure place, log important conversations as they happen, set reminders for key dates and check the record is complete at the end of each tenancy.',
      },
      {
        question: 'Does data protection law apply to tenant records?',
        answer:
          'In the UK, data protection law applies to how you collect, store and use tenants\' personal data. In general, collect only what you need, keep it secure and accurate, and do not keep it longer than necessary. Check the ICO and GOV.UK for current guidance.',
      },
      {
        question: 'How long should I keep tenant records?',
        answer:
          'It depends on the type of record and the rules that apply to you, such as tax and data protection requirements. Keep records only as long as you need them and check GOV.UK, the ICO or a qualified adviser for the position that applies to you.',
      },
      {
        question: 'Can I store tenant records in LushLands?',
        answer:
          'Yes. LushLands Management lets you attach tenants and owners to a property with their name, email, phone and lease dates. Tenant records sit alongside property, maintenance and rent records on the free plan, and your dashboard is private to your account.',
      },
    ],
  },
  {
    path: '/guides/property-management-for-letting-agents',
    title: 'Property Management Software for Letting Agents',
    description:
      'What letting agents need from property management software, how to set up a system and a weekly review for property managers.',
    h1: 'Property management for letting agents',
    shortAnswer:
      'Letting agents need one system that shows every property\'s status, links owners and tenants to each home, logs maintenance with priorities and records rent and charges. Set standard fields for every property, bring in open repairs, start rent records from a clear date and hold a weekly review of vacancies, repairs and late payments.',
    button: 'Try LushLands',
    dateModified: '2026-12-11',
    stepsHeading: 'How do you set up a system for a letting agency?',
    steps: [
      {
        name: 'Agree a standard way to record properties.',
        detail:
          'Use the same fields for every property: address, type, bedrooms, bathrooms, size, rent and description.',
      },
      {
        name: 'Link owners and tenants to each property.',
        detail: 'Record who owns it and who lives there, with contact details and tenancy dates.',
      },
      {
        name: 'Bring in open maintenance jobs.',
        detail: 'Add every outstanding repair with its priority so nothing is forgotten in the move.',
      },
      {
        name: 'Record rent going forward.',
        detail: 'Start from a clear date and record every charge and payment from then on.',
      },
      {
        name: 'Set a weekly review.',
        detail: 'Check vacant properties, open repairs and outstanding rent at the same time each week.',
      },
      {
        name: 'Write a short internal guide.',
        detail: 'A one-page note on how your team uses the system keeps records consistent.',
      },
    ],
    faqs: [
      {
        question: 'What should letting agents look for in property management software?',
        answer:
          'Look for a clear portfolio overview with each property\'s status, owners and tenants linked to properties, a maintenance log with priorities, rent and charge records, private sign-in protected access and simple screens that do not need lengthy training.',
      },
      {
        question: 'How do I set up property management software for an agency?',
        answer:
          'Agree standard fields for every property, link owners and tenants with contact details and lease dates, add every open maintenance job with its priority, start rent records from a clear date, book a weekly review and write a one-page guide for your team.',
      },
      {
        question: 'What should a weekly property management review cover?',
        answer:
          'Check which properties are vacant and the plan for each, which high-priority repairs are still open, which rent payments are late or part paid, which tenancies end in the coming months and which landlords are due an update.',
      },
      {
        question: 'Does property management software handle legal compliance?',
        answer:
          'No. Software helps you keep records, but it does not make legal decisions. UK rules on tenancies, deposits, safety, client money and data protection vary by nation and change over time, so check GOV.UK, your professional body and qualified advisers.',
      },
      {
        question: 'Can letting agents use LushLands?',
        answer:
          'Yes. LushLands Management is built for landlords, owners, letting agents and property managers, and is not tied to one country. You can record properties, owners, tenants, maintenance and rent. A free plan is available.',
      },
    ],
  },
  // COPY: title, description, short answer, steps and FAQs for the England landlord register guide.
  {
    path: '/guides/landlord-register-england',
    title: "England's Landlord Register: What to Know",
    description:
      "What England's private landlord register is, who must register, the GOV.UK regional dates, the £65 fee and documents to prepare.",
    h1: 'The private landlord register in England',
    shortAnswer:
      'GOV.UK says a private landlord letting a home in England on an assured or regulated tenancy must register themselves and each occupied property. The West Midlands period opens on 15 December 2026. The annual fee is £65 per property, and the first payment is adjusted during the rollout. This is general information, not legal advice.',
    button: 'Keep my landlord records',
    stepsHeading: 'How should landlords prepare for registration?',
    datePublished: '2026-12-09',
    dateModified: '2026-12-11',
    steps: [
      {
        name: 'Confirm the tenancy is in scope.',
        detail:
          'GOV.UK says private landlords must register when a property in England is occupied on an assured or regulated tenancy. Supported exempt accommodation, as defined in section 12 of the Supported Housing (Regulatory Oversight) Act 2023, is the published exception.',
      },
      {
        name: 'Use the property\'s region, not where you live.',
        detail:
          'The West Midlands period starts on 15 December 2026 and ends before midnight on 14 March 2027. The East of England starts on 15 January 2027 and ends before midnight on 14 April 2027. Later regions follow monthly. You can register before a start date, and a property should not be registered after its end date.',
      },
      {
        name: 'Gather the property details.',
        detail:
          'Have the address, the number of bedrooms and whether the home is currently let, a correspondence address in England or Wales, and contact details for any managing agent, superior landlord or freeholder.',
      },
      {
        name: 'Collect the certificates and tenancy information.',
        detail:
          'GOV.UK asks for gas safety evidence where there is a gas supply, an electrical safety certificate, an Energy Performance Certificate, tenancy information including the rent, and any HMO or other licence. Some of this can be added within 28 days of registering.',
      },
      {
        name: 'Register on GOV.UK and pay the property fee.',
        detail:
          'You register with GOV.UK One Login, or with a paper form if you do not have digital access. The annual fee is £65 per property and is not subject to VAT. During the rollout the first payment is adjusted. GOV.UK\'s example for 15 December 2026 is £5.34.',
      },
      {
        name: 'Keep the record current.',
        detail:
          'GOV.UK says information that changes or expires must be updated within 28 days. A LushLands account can hold the property, tenant, rent and maintenance notes. It does not submit the registration or pay the fee.',
      },
    ],
    faqs: [
      {
        question: "What is England's private landlord register?",
        answer:
          'GOV.UK calls the service Register your rental property. The Renters\' Rights Act requires private landlords to register themselves and their privately let properties in England. The Ministry of Housing, Communities and Local Government operates it. You use GOV.UK One Login, and a paper application is available if you do not have digital access. This page summarises the GOV.UK guidance for landlords and is not legal advice.',
      },
      {
        question: 'Who has to register a rental property in England?',
        answer:
          'GOV.UK says you must register if you are a private landlord renting out a property in England that is occupied by tenants on an assured or regulated tenancy. That includes organisations that act as private landlords. During the rollout, from 15 December 2026 to 14 November 2027, this covers properties that are let or become let. A tenancy that is supported exempt accommodation under section 12 of the Supported Housing (Regulatory Oversight) Act 2023 does not have to be registered. Where landlords share a property, GOV.UK says each landlord registers. Check the guidance for joint owners, companies and partnerships.',
      },
      {
        question: 'When do the West Midlands and East of England periods end?',
        answer:
          'GOV.UK rolls the service out by region, and each period ends before midnight on the published end date. The West Midlands starts on 15 December 2026 and ends before midnight on 14 March 2027. The East of England starts on 15 January 2027 and ends before midnight on 14 April 2027. The date follows the property\'s location, not where you live. You can register before a region\'s start date. Later regions run monthly through to the South West, which starts on 15 August 2027.',
      },
      {
        question: 'Is the landlord register fee £65?',
        answer:
          'GOV.UK states an annual fee of £65 per property. The fee is not subject to VAT. You are not charged to register as a landlord or to update a record. You pay when you register each property, and then annually. During the rollout the fee is adjusted so days before 15 November 2027 are not charged. GOV.UK\'s worked example for a property registered on 15 December 2026 is £5.34. The £65 figure is the annual fee, not necessarily the amount of the first payment.',
      },
      {
        question: 'Can LushLands register my property for me?',
        answer:
          'No. LushLands can store the property, tenant, rent and maintenance records you use while you prepare, so those details sit in one account. It does not submit your registration, pay the fee or decide whether you must register. GOV.UK says you start the registration and you remain responsible, even if a letting agent later adds tenancy or safety information. Read the GOV.UK guidance, or ask a qualified adviser, before you rely on it.',
      },
    ],
  },
  {
    path: '/guides/how-to-reference-a-tenant',
    title: 'How to Reference a Tenant as a Landlord',
    description:
      'What landlords should record when referencing a tenant: identity, income, previous landlord, and the England Right to Rent check on GOV.UK.',
    h1: 'How to reference a tenant',
    shortAnswer:
      'To reference a tenant, record their identity, contact details, income evidence and a previous landlord\'s comments before you offer the tenancy. In England, GOV.UK says you must check that every adult has the right to rent before the tenancy starts. Other countries set different checks. This is record-keeping guidance, not a credit check and not legal advice.',
    button: 'Save my referencing notes',
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    stepsHeading: 'How do you reference a tenant before offering a tenancy?',
    steps: [
      {
        name: 'Collect identity and contact details.',
        detail:
          'Ask for the full name, a phone number, an email address and the current address. Take copies only of documents you have a proper reason to hold.',
      },
      {
        name: 'Record income evidence.',
        detail:
          'Note the employer or source of income, the amount the applicant states, and which document you saw, such as a wage slip. Do not keep a full bank statement if a shorter extract is enough.',
      },
      {
        name: 'Ask the previous landlord.',
        detail:
          'Confirm the address, the dates, the rent, and whether there were arrears or serious damage. Record the date of the conversation and who you spoke to.',
      },
      {
        name: 'Complete the checks that apply where the property is.',
        detail:
          'In England, GOV.UK says you must check that every adult occupant has the right to rent before the tenancy starts. Other countries have different rules. Follow the official guide for the property\'s location.',
      },
      {
        name: 'Keep only what you need, securely.',
        detail:
          'Store the notes with the property record, limit who can open them, and do not keep identity documents for longer than you need.',
      },
      {
        name: 'Record the decision.',
        detail:
          'Write down whether you offered the tenancy and the reason, in plain language. A referencing note is not a credit score and it is not a decision about the law.',
      },
    ],
    faqs: [
      {
        question: 'What should a landlord record when referencing a tenant?',
        answer:
          'Record the applicant\'s name and contact details, the income evidence you saw, what a previous landlord said, the date of each check, and your decision. In England, also record that you followed the GOV.UK Right to Rent check. A note in your file is not a credit reference.',
      },
      {
        question: 'Does the Right to Rent check apply outside England?',
        answer:
          'GOV.UK\'s Right to Rent guidance applies to residential properties in England. Scotland, Wales, Northern Ireland and countries outside the UK set their own rules. Check the official guidance for the place where the property is before you let it.',
      },
      {
        question: 'How should landlords store referencing documents?',
        answer:
          'Keep them with that tenancy, in one system, and limit access to people who need them. In the UK, data protection is governed by the UK GDPR and the Data Protection Act 2018. Collect only what you need, keep it accurate, and do not keep it longer than necessary.',
      },
      {
        question: 'Can a referencing note replace a tenancy agreement?',
        answer:
          'No. Referencing helps you decide whether to offer a tenancy. The agreement, the deposit and any documents you must provide are separate steps. This page does not tell you whether a particular applicant must be accepted.',
      },
      {
        question: 'Does LushLands run a tenant credit check?',
        answer:
          'No. LushLands can store the name, contact details, lease dates and notes you type. It does not contact a credit reference agency, complete a Right to Rent check, or decide who you should house.',
      },
    ],
  },
  {
    path: '/guides/end-of-tenancy-checklist',
    title: 'End of Tenancy Checklist for Landlords',
    description:
      'An end of tenancy checklist for landlords: inventory, meters, keys, and what GOV.UK says about protecting and returning a deposit.',
    h1: 'End of tenancy checklist for landlords',
    shortAnswer:
      'At the end of a tenancy, compare the home with the check-in inventory, record meter readings and keys, and agree any deductions in writing. GOV.UK says an agreed deposit in England or Wales is returned within 10 days. Scotland and Northern Ireland use different schemes, and the rules can change. This is general information, not legal advice.',
    button: 'Organise my tenancy records',
    datePublished: '2026-12-11',
    dateModified: '2026-12-11',
    stepsHeading: 'How do you check a tenant out of a property?',
    steps: [
      {
        name: 'Book the check-out.',
        detail:
          'Walk the property against the inventory from move-in, or on your own if the tenant has already left. Write down the date.',
      },
      {
        name: 'Compare the condition.',
        detail:
          'Note damage that is more than fair wear and tear, and keep the check-in photos beside the check-out photos so the comparison is dated.',
      },
      {
        name: 'Read the meters and collect the keys.',
        detail:
          'Record the readings, how many keys and fobs came back, and any inventory items that are missing.',
      },
      {
        name: 'Agree deductions in writing.',
        detail:
          'List each deduction, the reason and the amount you both accept. If you do not agree, say so in the note and use the deposit scheme\'s dispute process.',
      },
      {
        name: 'Return the agreed deposit.',
        detail:
          'GOV.UK\'s deposit protection page says the deposit must be returned within 10 days of you and the tenant agreeing how much they will get back. Scotland and Northern Ireland use different schemes.',
      },
      {
        name: 'Close the tenancy record.',
        detail:
          'File the inventory, meter readings and deposit note with the property, and keep only the personal data you still have a reason to hold.',
      },
    ],
    faqs: [
      {
        question: 'What should a landlord do at the end of a tenancy?',
        answer:
          'Walk through the property against the check-in inventory, record the meters and keys, photograph differences, and write down any agreed deductions. Then follow the deposit scheme that holds the money.',
      },
      {
        question: 'How quickly should a tenancy deposit be returned?',
        answer:
          'GOV.UK\'s deposit protection guidance for landlords says the deposit must be returned within 10 days of both sides agreeing the amount. If there is a dispute, the scheme holds the money until it is settled. The same page says private renting rules are changing, so read it before you act.',
      },
      {
        question: 'What if the tenant disagrees with a deduction?',
        answer:
          'Record the disagreement and use the dispute process of the scheme that protects the deposit. Do not rely on a figure that was never discussed. This page is not advice on a particular dispute.',
      },
      {
        question: 'Which deposit rules apply outside England and Wales?',
        answer:
          'GOV.UK lists the Deposit Protection Service, MyDeposits and the Tenancy Deposit Scheme for properties in England or Wales, and says Scotland and Northern Ireland have separate schemes. Countries outside the UK set their own rules.',
      },
      {
        question: 'Can LushLands return a deposit or end a tenancy?',
        answer:
          'No. LushLands can hold the property, tenant, rent and maintenance notes you use at check-out. It does not hold the deposit, submit a dispute, or end the tenancy for you.',
      },
    ],
  },
] as const satisfies readonly Guide[];

function assertNoHeldClaims(value: string, label: string): void {
  if (/premium|affiliate|5 properties|property limit/i.test(value)) {
    throw new Error(`${label} includes a held or affiliate claim`);
  }
}

function assertIsoDate(value: string | undefined, label: string): void {
  if (value !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(`${label} must be YYYY-MM-DD`);
  }
}

function wordCount(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

/** The date shown on the page and in Article JSON-LD. */
export function guideUpdated(guide: Guide): string {
  return guide.dateModified;
}

for (const guide of GUIDES) {
  const words = wordCount(guide.shortAnswer);
  if (words < 40 || words > 60) {
    throw new Error(`${guide.path} short answer is ${words} words; keep it between 40 and 60`);
  }
  assertIsoDate(guide.dateModified, `${guide.path} dateModified`);
  if ((guide.datePublished ?? GUIDE_PUBLISHED) > guide.dateModified) {
    throw new Error(`${guide.path} dateModified is earlier than datePublished`);
  }
}

/**
 * Breadcrumb item with its own name and an absolute www URL.
 * `item` is a WebPage, not a bare URL, so Google does not merge it with the
 * unnamed mainEntityOfPage node and report "Unnamed item".
 */
function breadcrumbListItem(position: number, name: string, url: string): Record<string, unknown> {
  return {
    '@type': 'ListItem',
    position,
    name,
    item: {
      '@type': 'WebPage',
      '@id': url,
      name,
      url,
    },
  };
}

export function guideJsonLdFor(guide: Guide): string {
  const canonical = `${SITE_ORIGIN}${guide.path}`;
  for (const faq of guide.faqs) {
    assertNoHeldClaims(faq.question, guide.path);
    assertNoHeldClaims(faq.answer, guide.path);
  }
  assertNoHeldClaims(guide.shortAnswer, guide.path);
  assertNoHeldClaims(guide.description, guide.path);
  assertIsoDate(guide.datePublished, `${guide.path} datePublished`);
  assertIsoDate(guide.dateModified, `${guide.path} dateModified`);

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      websiteNode(),
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          breadcrumbListItem(1, 'Home', `${SITE_ORIGIN}/`),
          breadcrumbListItem(2, guide.h1, canonical),
        ],
      },
      {
        '@type': 'HowTo',
        '@id': `${canonical}#howto`,
        name: guide.h1,
        step: guide.steps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.name,
          text: stepSentence(step),
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        url: canonical,
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'Article',
        '@id': `${canonical}#article`,
        headline: guide.h1,
        description: guide.shortAnswer,
        datePublished: guide.datePublished ?? GUIDE_PUBLISHED,
        dateModified: guideUpdated(guide),
        url: canonical,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical, name: guide.h1, url: canonical },
        image: OG_IMAGE,
        author: { '@id': ORGANIZATION_ID },
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
  };

  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
