import type { ReactNode } from 'react';
import { AdsterraRectangle } from '../AdsterraBanner';
import { AdsterraNative } from '../AdsterraNative';
import { ADS_ENABLED } from '../../lib/adsConfig';
import { GUIDES, type Guide } from '../../seo/guides';
import { OFFICIAL_SOURCES } from '../../seo/sources';
import { RegisterPrepCard } from './RegisterPrepCard';
import { GOV_UK_LANDLORD_REGISTER_HREF } from './registerPrep';

const textLink = 'text-blue-600 hover:text-blue-700';
const buttonClass =
  'inline-flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2';

const GUIDE_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

function formatGuideDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const month = GUIDE_MONTHS[Number(match[2]) - 1];
  if (!month) return iso;
  return `${Number(match[3])} ${month} ${match[1]}`;
}

function findGuide(path: string): Guide {
  const guide = GUIDES.find((entry) => entry.path === path);
  if (!guide) {
    throw new Error(`No guide for ${path}`);
  }
  return guide;
}

function GuideFrame({ guide, children }: { guide: Guide; children: ReactNode }) {
  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-gray-600">
          <li className="flex items-center gap-x-2">
            <a href="/" className={textLink}>Home</a>
            <span aria-hidden="true">/</span>
          </li>
          <li aria-current="page" className="text-gray-700">{guide.h1}</li>
        </ol>
      </nav>
      <h1 className="mt-4 text-3xl font-bold text-gray-900 font-playfair">{guide.h1}</h1>
      <p
        className="mt-2 text-sm text-gray-500"
        dangerouslySetInnerHTML={{
          __html: `Last updated <time datetime="${guide.dateModified}">${formatGuideDate(guide.dateModified)}</time>`,
        }}
      />
      <p className="mt-3 max-w-3xl text-gray-600">
        <strong className="text-gray-900">Short answer:</strong> {guide.shortAnswer}
      </p>
      {children}
      <RelatedGuides path={guide.path} />
    </article>
  );
}

function RelatedGuides({ path }: { path: string }) {
  const others = GUIDES.filter((guide) => guide.path !== path);
  return (
    <section className="max-w-3xl mt-8">
      <h2 className="text-2xl font-semibold text-gray-900">Which other landlord guides should I read?</h2>
      <ul className="mt-3 list-disc list-inside space-y-2 text-gray-600">
        {others.map((guide) => (
          <li key={guide.path}>
            <a className={textLink} href={guide.path}>{guide.title}</a>
          </li>
        ))}
        <li>
          <a className={textLink} href="/faq">Frequently asked questions</a>
        </li>
        <li>
          <a className={textLink} href="/">LushLands Management homepage</a>
        </li>
      </ul>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={textLink} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="max-w-3xl">
      <h2 className="text-2xl font-semibold text-gray-900">{heading}</h2>
      <div className="mt-3 space-y-3 text-gray-600">{children}</div>
    </section>
  );
}

function Point({ lead, text }: { lead: string; text: string }) {
  return (
    <li>
      <strong className="text-gray-900">{lead}</strong> {text}
    </li>
  );
}

function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table
        className="border border-gray-200 text-left text-sm"
        style={{ minWidth: Math.max(36, headers.length * 9) + 'rem' }}
      >
        <thead className="bg-gray-50 text-gray-900">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="border-b border-gray-200 px-3 py-2 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-b border-gray-200 last:border-0">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-3 py-2 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Steps({ guide }: { guide: Guide }) {
  return (
    <Section heading={guide.stepsHeading}>
      <ol className="list-decimal list-inside space-y-3">
        {guide.steps.map((step) => (
          <li key={step.name}>
            <strong className="text-gray-900">{step.name}</strong> {step.detail}
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="list-disc list-inside space-y-2">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Faqs({ guide }: { guide: Guide }) {
  return (
    <Section heading="Frequently asked questions">
      {guide.faqs.map((faq) => (
        <div key={faq.question}>
          <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
          <p className="mt-2">{faq.answer}</p>
        </div>
      ))}
    </Section>
  );
}

/** Ad row with its own top margin, so it collapses completely when ads are switched off. */
function GuideAds({ slot }: { slot: 1 | 2 }) {
  if (!ADS_ENABLED) return null;
  return (
    <div className="mt-8 flex justify-center overflow-x-auto">
      {slot === 1 ? <AdsterraRectangle /> : <AdsterraNative />}
    </div>
  );
}

function IntroAndButton({ intro, button }: { intro: string; button: string }) {
  return (
    <>
      <p className="mt-3 max-w-3xl text-gray-600">{intro}</p>
      <p className="mt-6">
        <a href="/auth" className={buttonClass}>{button}</a>
      </p>
      <GuideAds slot={1} />
    </>
  );
}

export function GuideArticle({ path }: { path: string }) {
  const guide = findGuide(path);
  if (guide.path === '/guides/track-rent-payments') return <TrackRent guide={guide} />;
  if (guide.path === '/guides/maintenance-log-template') return <MaintenanceLog guide={guide} />;
  if (guide.path === '/guides/tenant-records') return <TenantRecords guide={guide} />;
  if (guide.path === '/guides/landlord-register-england') return <LandlordRegister guide={guide} />;
  if (guide.path === '/guides/how-to-reference-a-tenant') return <TenantReferencing guide={guide} />;
  if (guide.path === '/guides/end-of-tenancy-checklist') return <EndOfTenancy guide={guide} />;
  if (guide.path === '/guides/property-management-for-letting-agents') return <LettingAgents guide={guide} />;
  throw new Error(`No article for ${guide.path}`);
}

function TrackRent({ guide }: { guide: Guide }) {
  return (
    <GuideFrame guide={guide}>
      <IntroAndButton
        button={guide.button}
        intro="Rent is the lifeblood of any rental property, so knowing exactly what has been paid, what is due and what is late matters. Whether you let one flat or a growing portfolio, a clear rent record saves time at the end of the month, helps you spot problems early and makes year-end paperwork far less painful. This guide explains how to set up a simple rent tracking system that works."
      />
      <div className="mt-8 space-y-8">
        <Section heading="Why does tracking rent properly matter?">
          <ul className="list-disc list-inside space-y-2">
            <Point lead="You spot missed payments quickly." text="The sooner you notice, the sooner you can have a friendly conversation with the tenant." />
            <Point lead="You have a clear history." text="If there is ever a dispute, a dated record of what was due and what was paid is invaluable." />
            <Point lead="Your accounts are easier." text="A tidy record of rental income makes tax time simpler for you or your accountant." />
            <Point lead="You understand your portfolio." text="You can see which properties are occupied, which are vacant and how each one is performing." />
          </ul>
        </Section>
        <Section heading="What should a landlord record for every rent payment?">
          <p>At a minimum, record the following for each rent payment:</p>
          <DataTable
            headers={['Field', 'Example']}
            rows={[
              ['Property', 'Flat 2, 14 Example Road'],
              ['Tenant', 'J. Smith'],
              ['Period covered', '1 to 30 November'],
              ['Amount due', 'As set out in the tenancy agreement'],
              ['Due date', '1 November'],
              ['Date received', '1 November'],
              ['Amount received', 'Full or part payment'],
              ['Payment method', 'Bank transfer, standing order or card'],
              ['Status', 'Paid, part paid, late or outstanding'],
              ['Notes', 'Any agreement or conversation about the payment'],
            ]}
          />
        </Section>
        <Steps guide={guide} />
        <Section heading="What should you do about late or missed rent?">
          <p>
            A missed payment is often a simple mistake, such as a changed bank account or a standing order that failed. Start with a polite message and keep a note of every contact. If arrears continue, the rules on what you can and cannot do depend on where the property is and the type of tenancy. In the UK, the rules differ between England, Scotland, Wales and Northern Ireland. Read{' '}
            <ExternalLink href={OFFICIAL_SOURCES.rentArrears}>GOV.UK's rent arrears guidance</ExternalLink>
            {' '}and{' '}
            <ExternalLink href={OFFICIAL_SOURCES.rentingOut}>Renting out your property</ExternalLink>
            , or the relevant devolved government website, or speak to a qualified adviser, before taking formal steps. This page is general information, not legal advice.
          </p>
        </Section>
        <Section heading="Should landlords use a spreadsheet or property management software?">
          <p>
            A spreadsheet is a fine place to start with one or two properties. As your portfolio grows, it becomes easy to make mistakes, overwrite cells or lose track of which version is current. Property management software keeps rent records next to the property and tenant details, so everything about a tenancy is in one place.
          </p>
        </Section>
        <Section heading="How can landlords track rent in LushLands?">
          <p>
            LushLands Management is property management software for landlords, letting agents and property managers. You can save each property with its address, rent and details, and mark it as occupied, vacant or in maintenance. You can attach tenants with their contact details and lease dates, and record rent and other charges against the property. If you want to take a card payment, LushLands sends it through Stripe Checkout, and your property records do not store the full card number. LushLands does not hold rent for you or tell you what to charge.
          </p>
          <p>The property, tenant, maintenance and payment records are all available on the free plan.</p>
        </Section>
        <Section heading="What should a rent tracking checklist include?">
          <Checklist
            items={[
              'Every property and tenancy listed',
              'Rent amounts and due dates recorded',
              'One place chosen for all payment records',
              'A fixed day each month to check payments',
              'Status updated as soon as a payment arrives',
              'Notes kept of every conversation about late rent',
              'Monthly review of each property\'s payment history',
            ]}
          />
        </Section>
        <Faqs guide={guide} />
      </div>
      <GuideAds slot={2} />
    </GuideFrame>
  );
}

function MaintenanceLog({ guide }: { guide: Guide }) {
  return (
    <GuideFrame guide={guide}>
      <IntroAndButton
        button={guide.button}
        intro="Repairs are part of every landlord's life. A dripping tap, a broken boiler or a damp patch all need logging, fixing and following up. A rental property maintenance log gives you a single record of every issue, what was done about it and when. It helps you respond quickly, plan ahead and show a clear history if a question ever comes up. This guide explains what to record and includes a template you can copy."
      />
      <div className="mt-8 space-y-8">
        <Section heading="Why should landlords keep a maintenance log?">
          <ul className="list-disc list-inside space-y-2">
            <Point lead="Nothing falls through the cracks." text="Every reported issue has a status until it is closed." />
            <Point lead="You can prioritise." text="Urgent problems, such as no heating or a water leak, are easy to spot." />
            <Point lead="You have a dated history." text="Useful if there is a disagreement about when something was reported or fixed." />
            <Point lead="You can plan ahead." text="Repeated issues at the same property show you where bigger work might be needed." />
            <Point lead="You keep contractors organised." text="You know who did each job and when." />
          </ul>
        </Section>
        <Section heading="What should a maintenance log include for each repair?">
          <DataTable
            headers={['Field', 'What to write']}
            rows={[
              ['Reference', 'A simple number, such as M-001'],
              ['Property', 'Address or unit'],
              ['Date reported', 'When the tenant or inspection raised it'],
              ['Reported by', 'Tenant, agent or landlord'],
              ['Description', 'What the problem is and where'],
              ['Priority', 'High, medium or low'],
              ['Action taken', 'What was done, by whom'],
              ['Contractor', 'Name and contact details'],
              ['Date completed', 'When the job was finished'],
              ['Cost', 'From the invoice, if you track costs'],
              ['Notes and photos', 'Before and after photos, invoices, follow-up'],
            ]}
          />
        </Section>
        <Section heading="What does a rental property maintenance log template look like?">
          <p>Copy this table into a spreadsheet or document.</p>
          <DataTable
            headers={['Ref', 'Property', 'Date reported', 'Description', 'Priority', 'Action taken', 'Date completed', 'Status']}
            rows={[
              ['M-001', '', '', '', '', '', '', 'Open'],
              ['M-002', '', '', '', '', '', '', 'Open'],
              ['M-003', '', '', '', '', '', '', 'Open'],
            ]}
          />
        </Section>
        <Section heading="How should landlords prioritise repairs?">
          <p>A simple three-level system works for most landlords:</p>
          <ul className="list-disc list-inside space-y-2">
            <Point lead="High:" text="issues affecting safety, security, heating, hot water or water leaks. Act as quickly as you can." />
            <Point lead="Medium:" text="problems that affect daily life but are not an emergency, such as a broken appliance." />
            <Point lead="Low:" text="cosmetic or minor issues, such as a loose cupboard handle." />
          </ul>
        </Section>
        <Steps guide={guide} />
        <Section heading="Which safety checks should landlords record?">
          <p>
            Alongside repairs, log routine and safety-related checks. Duties depend on where the property is and the type of letting.{' '}
            <ExternalLink href={OFFICIAL_SOURCES.landlordResponsibilities}>GOV.UK's landlord responsibilities</ExternalLink>
            {' '}say you must keep the property safe, maintain gas and electrical equipment, provide an Energy Performance Certificate and protect the deposit.{' '}
            <ExternalLink href={OFFICIAL_SOURCES.safetyResponsibilities}>GOV.UK's private renting safety guidance</ExternalLink>
            {' '}says a Gas Safe registered engineer must do an annual gas safety check and that the tenant gets a copy of the record. Electrical standards are in the{' '}
            <ExternalLink href={OFFICIAL_SOURCES.electricalSafety}>electrical safety guidance</ExternalLink>
            , alarms are covered in the{' '}
            <ExternalLink href={OFFICIAL_SOURCES.smokeAlarms}>smoke and carbon monoxide alarm booklet</ExternalLink>
            , and minimum energy standards are in the{' '}
            <ExternalLink href={OFFICIAL_SOURCES.epcStandard}>MEES landlord guidance</ExternalLink>
            . Use qualified professionals where the rules require them. This page is general information, not legal advice.
          </p>
        </Section>
        <Section heading="How do you keep a maintenance log in LushLands?">
          <p>
            LushLands Management lets you open a maintenance request for a property, describe the job and follow it through to completion. A priority of high, medium or low is suggested from the words in the description, and you can change it. Treat that suggestion as a sorting aid, not a safety inspection. Each property can also be marked as in maintenance, so you can see at a glance which homes have work under way.
          </p>
          <p>Maintenance sits alongside your property, tenant and payment records, all of which are on the free plan.</p>
        </Section>
        <Section heading="What belongs on a maintenance log checklist?">
          <Checklist
            items={[
              'One clear way for tenants to report problems',
              'Every request logged with the date',
              'Priority set for each request',
              'Contractor and action recorded',
              'Completion date and photos added',
              'Routine and safety-related checks logged',
              'Open requests reviewed every week',
            ]}
          />
        </Section>
        <Faqs guide={guide} />
      </div>
      <GuideAds slot={2} />
    </GuideFrame>
  );
}

function TenantRecords({ guide }: { guide: Guide }) {
  return (
    <GuideFrame guide={guide}>
      <IntroAndButton
        button={guide.button}
        intro="Good tenant records make a landlord's life easier. When you can find a tenant's contact details, tenancy dates, payment history and past correspondence in seconds, everyday tasks such as chasing a repair or renewing a tenancy become straightforward. This guide explains what to keep, how to organise it and how to handle personal information responsibly."
      />
      <div className="mt-8 space-y-8">
        <Section heading="Why do tenant records matter?">
          <ul className="list-disc list-inside space-y-2">
            <Point lead="Smoother day-to-day management." text="Contact details, tenancy dates and notes are all in one place." />
            <Point lead="Clear evidence." text="Dated records help if there is ever a disagreement about what was agreed or when." />
            <Point lead="Easier handovers." text="If you use a letting agent or bring in help, they can pick up where you left off." />
            <Point lead="Better planning." text="You can see when tenancies end and plan renewals or re-lets in good time." />
          </ul>
        </Section>
        <Section heading="What should a landlord keep in a tenant record?">
          <DataTable
            headers={['Category', 'What to include']}
            rows={[
              ['Contact details', 'Full name, email, phone number'],
              ['Tenancy details', 'Property, start date, end date, rent amount, payment frequency'],
              ['Documents', 'Signed tenancy agreement and any documents you are required to provide or keep'],
              ['Checks', 'Records of any checks you carried out before the tenancy started'],
              ['Deposit', 'Amount and where and how it is held'],
              ['Payments', 'Rent due and received, any arrears and agreements'],
              ['Maintenance', 'Repairs reported by the tenant and how they were resolved'],
              ['Correspondence', 'Important emails, letters and notes of phone calls'],
              ['Inventory', 'Check-in and check-out reports and photos'],
            ]}
          />
        </Section>
        <Steps guide={guide} />
        <Section heading="How should landlords handle tenant personal information?">
          <p>
            Tenant records contain personal information, so treat them with care. In the UK, data protection law applies to how you collect, store and use personal data. In general terms, that means:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Only collect information you have a proper reason to hold.</li>
            <li>Keep it secure, with strong passwords and limited access.</li>
            <li>Keep it accurate and up to date.</li>
            <li>Do not keep it for longer than you need to.</li>
          </ul>
          <p>
            <ExternalLink href={OFFICIAL_SOURCES.dataProtection}>GOV.UK's data protection overview</ExternalLink>
            {' '}says the UK GDPR and the Data Protection Act 2018 govern how organisations use personal information. The Information Commissioner's Office also publishes guidance for organisations. Check those sources, or speak to a qualified adviser. This page is general information, not legal advice.
          </p>
        </Section>
        <Section heading="Which checks should landlords record before a tenancy?">
          <p>
            Depending on where your property is and the type of tenancy, you may need to carry out certain checks and give tenants certain documents, and the rules on deposits vary too. In England,{' '}
            <ExternalLink href={OFFICIAL_SOURCES.rightToRent}>GOV.UK's Right to Rent check</ExternalLink>
            {' '}says you must check that a tenant or lodger aged 18 or over can legally rent a residential property before the tenancy starts. The step-by-step document check is in the{' '}
            <ExternalLink href={OFFICIAL_SOURCES.rightToRentGuide}>Right to Rent user guide</ExternalLink>
            . Deposit protection for many tenancies in England and Wales is described on{' '}
            <ExternalLink href={OFFICIAL_SOURCES.deposits}>GOV.UK's deposit protection page</ExternalLink>
            . The rules differ across England, Scotland, Wales and Northern Ireland, so read the page for the property's location. A practical walkthrough of the notes themselves is in{' '}
            <a className={textLink} href="/guides/how-to-reference-a-tenant">how to reference a tenant</a>.
          </p>
        </Section>
        <Section heading="What does a simple tenant record template include?">
          <DataTable
            headers={['Field', 'Entry']}
            rows={[
              ['Tenant name', ''],
              ['Email and phone', ''],
              ['Property', ''],
              ['Tenancy start and end dates', ''],
              ['Rent amount and frequency', ''],
              ['Deposit details', ''],
              ['Key documents held', ''],
              ['Notes', ''],
            ]}
          />
        </Section>
        <Section heading="How do you keep tenant records in LushLands?">
          <p>
            LushLands Management lets you attach people to a property, including their name, email, phone and lease dates, and income if you choose to record it. Each tenant sits alongside the property's details, maintenance requests and rent records, so the history of each tenancy is in one place. Tenants do not sign in to see your portfolio, and your dashboard is private to your account. LushLands does not register you as a landlord or obtain local licences for you, and you remain responsible for the rules that apply to the information you store.
          </p>
          <p>Tenant, property, maintenance and payment records are on the free plan.</p>
        </Section>
        <Section heading="What belongs on a tenant records checklist?">
          <Checklist
            items={[
              'One record per tenancy, linked to the property',
              'Contact and tenancy details complete',
              'Key documents stored securely',
              'Conversations logged with dates',
              'Reminders set for key dates',
              'Only necessary personal data kept',
            ]}
          />
        </Section>
        <Faqs guide={guide} />
      </div>
      <GuideAds slot={2} />
    </GuideFrame>
  );
}

function LettingAgents({ guide }: { guide: Guide }) {
  return (
    <GuideFrame guide={guide}>
      <IntroAndButton
        button={guide.button}
        intro="Letting agents and property managers juggle many properties, landlords and tenants at once. Without a clear system, details get lost between spreadsheets, inboxes and phone notes. Good property management software brings it together so you can see the state of every property, respond to repairs quickly and keep accurate records of rent. This guide covers what letting agents need from a system and how to set one up."
      />
      <div className="mt-8 space-y-8">
        <Section heading="What challenges do letting agents face?">
          <ul className="list-disc list-inside space-y-2">
            <Point lead="Volume." text="Many properties, each with its own owner, tenants, rent schedule and repairs." />
            <Point lead="Communication." text="Landlords want updates, tenants want repairs done and contractors need instructions." />
            <Point lead="Records." text="Every payment, repair and conversation may need to be found again later." />
            <Point lead="Compliance." text="Rules on tenancies, deposits, safety and data protection apply, and they vary by location." />
            <Point lead="Visibility." text="Knowing at a glance which properties are let, which are empty and which have work under way." />
          </ul>
        </Section>
        <Section heading="What should letting agents look for in property management software?">
          <DataTable
            headers={['Need', 'What to look for']}
            rows={[
              ['Portfolio overview', 'Each property with its address, type, size, rent and current status'],
              ['People', 'Owners and tenants attached to each property, with contact details and lease dates'],
              ['Maintenance', 'A way to log requests, set priorities and follow jobs to completion'],
              ['Rent and charges', 'A record of what is due and what has been paid'],
              ['Security', 'Private, sign-in protected access to your records'],
              ['Ease of use', 'Simple screens that do not need lengthy training'],
            ]}
          />
        </Section>
        <Steps guide={guide} />
        <Section heading="What should a weekly property management review cover?">
          <DataTable
            headers={['Check', 'Question to ask']}
            rows={[
              ['Vacant properties', 'Which homes are empty and what is the plan for each?'],
              ['Maintenance', 'Which high-priority jobs are still open?'],
              ['Rent', 'Which payments are late or part paid?'],
              ['Tenancies', 'Which tenancies end in the next few months?'],
              ['Owners', 'Which landlords are due an update?'],
            ]}
          />
        </Section>
        <Section heading="Which rules should letting agents check?">
          <p>
            Letting agents in the UK work within a range of rules covering tenancies, deposits, property safety, client money and data protection.{' '}
            <ExternalLink href={OFFICIAL_SOURCES.redressSchemes}>GOV.UK's redress scheme page</ExternalLink>
            {' '}says you must join a scheme if you are an estate agent dealing with residential property in the UK, or a letting agent or property manager in England or Wales. It names The Property Ombudsman Limited and the Property Redress Scheme, and says you may be fined up to £5,000 if you do not join.{' '}
            <ExternalLink href={OFFICIAL_SOURCES.rentingOut}>Renting out your property</ExternalLink>
            {' '}covers landlord responsibilities that still sit with the owner. The detail varies between England, Scotland, Wales and Northern Ireland and changes over time. Check GOV.UK, the relevant devolved government website and your professional body, and take qualified advice where you need it. Software can help you keep records, but it does not make legal decisions for you. This page is general information, not legal advice.
          </p>
        </Section>
        <Section heading="Can letting agents use LushLands?">
          <p>
            LushLands Management is property management software for landlords, owners, letting agents and property managers. It is not tied to a single country, so you can use it for properties in more than one place. You can:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Save each property with its address, type, bedrooms, bathrooms, size, rent and description, and mark it as occupied, vacant or in maintenance.</li>
            <li>Attach owners and tenants to a property, with names, contact details and lease dates.</li>
            <li>Open maintenance requests, describe each job and follow it through to completion, with a suggested priority you can change.</li>
            <li>Record rent and other charges, and take card payments through Stripe Checkout.</li>
          </ul>
          <p>
            Your dashboard is private to your account. The property, tenant, maintenance and payment records are on the free plan. LushLands does not register you as an agent, obtain licences for you or give legal advice.
          </p>
        </Section>
        <Section heading="What belongs on a letting agent setup checklist?">
          <Checklist
            items={[
              'Standard fields agreed for every property',
              'Owners and tenants linked to each property',
              'Open maintenance jobs added with priorities',
              'Rent records started from a clear date',
              'Weekly review in the diary',
              'Internal guide written for the team',
              'Current rules checked on GOV.UK',
            ]}
          />
        </Section>
        <Faqs guide={guide} />
      </div>
      <GuideAds slot={2} />
    </GuideFrame>
  );
}

function LandlordRegister({ guide }: { guide: Guide }) {
  return (
    <GuideFrame guide={guide}>
      {/* COPY: opening summary */}
      <p className="mt-3 max-w-3xl text-gray-600">
        The Renters' Rights Act 2025 requires a national register of private landlords and their rented homes in England. GOV.UK has published landlord guidance for the Register your rental property service, and registration opens region by region from 15 December 2026. This guide explains what that service is, who it covers, the dates and fee on GOV.UK, the documents to have ready, and how a LushLands account can hold the records you will need. It is general information, not legal advice, and it does not replace the GOV.UK page.
      </p>
      <p className="mt-6">
        <a href="/auth" className={buttonClass}>{guide.button}</a>
      </p>
      <GuideAds slot={1} />
      <div className="mt-8 space-y-8">
        <Section heading="What is England's private landlord register?">
          {/* COPY: what the register is */}
          <p>
            GOV.UK describes the service as the way private landlords register themselves and each privately let property in England. The Ministry of Housing, Communities and Local Government operates it. You register with GOV.UK One Login, and you can verify your identity. If you do not have digital access, GOV.UK says you can use a paper application.
          </p>
          <p>
            The published guidance for landlords is{' '}
            <ExternalLink href={GOV_UK_LANDLORD_REGISTER_HREF}>
              Register your rental property service: guidance for landlords
            </ExternalLink>
            . Read that page before you act. Dates, fees and duties can change, and this summary is not a decision about your own letting.
          </p>
        </Section>
        <Section heading="Who must register a rental property in England?">
          {/* COPY: who must register */}
          <p>
            GOV.UK says you must register if you are a private landlord renting out a property in England that is currently occupied by tenants on an assured or regulated tenancy. Organisations that act as private landlords are included. During the rollout, from 15 December 2026 to 14 November 2027, you register properties that are let, or that become let in that period. GOV.UK says unoccupied properties will have to be registered later, before they are marketed or advertised.
          </p>
          <ul className="list-disc list-inside space-y-2">
            <Point lead="Where landlords share a property," text="GOV.UK says each landlord registers, and one of them registers the property and invites the others." />
            <Point lead="Companies, charities and trusts" text="register as organisation landlords. The guidance lists the details they have to provide, including a contact and, where they apply, a Companies House or charity number." />
            <Point lead="Supported exempt accommodation" text="does not have to be registered when the tenancy falls within section 12 of the Supported Housing (Regulatory Oversight) Act 2023." />
            <Point lead="Letting and managing agents" text="can be asked to add tenancy and safety information after the property has a registration number. GOV.UK says the landlord must start the registration and remains responsible for completing the record." />
          </ul>
        </Section>
        <Section heading="When does each region open for landlord registration?">
          {/* COPY: regional rollout */}
          <p>
            GOV.UK is opening the service by region. Each region has a registration period of about three months. The end date is before midnight. The date follows the property's location, not the address where you live. You can register a property before its region's start date, including properties in more than one region at the same time, as long as none is registered after its end date.
          </p>
          <p>
            The West Midlands opens on 15 December 2026, and that period ends before midnight on 14 March 2027. The East of England opens on 15 January 2027, and that period ends before midnight on 14 April 2027. The later regions, as published on GOV.UK, are below.
          </p>
          <DataTable
            headers={['Region', 'Start date', 'End date (before midnight)']}
            rows={[
              ['West Midlands', '15 December 2026', '14 March 2027'],
              ['East of England', '15 January 2027', '14 April 2027'],
              ['East Midlands', '15 February 2027', '14 May 2027'],
              ['South East', '15 March 2027', '14 June 2027'],
              ['Yorkshire and Humberside', '15 April 2027', '14 July 2027'],
              ['North West', '15 May 2027', '14 August 2027'],
              ['North East', '15 June 2027', '14 September 2027'],
              ['London', '15 July 2027', '14 October 2027'],
              ['South West', '15 August 2027', '14 November 2027'],
            ]}
          />
          <p>
            Use the property postcode to find the council, then the region. GOV.UK links a list of regions and their local councils from the landlord guidance.
          </p>
        </Section>
        <Section heading="Is the landlord register fee £65?">
          {/* COPY: fee */}
          <p>
            GOV.UK states an annual service fee of £65 per property. The fee is not subject to VAT. You pay it when you register each property, and then annually to keep the property on the service. You are not charged for the landlord registration itself, or for updates to a landlord or property record. GOV.UK says the fee is tax-deductible and points landlords to HMRC guidance for their return.
          </p>
          <p>
            During the rollout the amount you pay at registration is adjusted, so that days before 15 November 2027 are not charged. The £65 figure is the annual fee, not necessarily the first payment. GOV.UK's worked example for a property registered on 15 December 2026 is £5.34. A later example, for 25 June 2027, is £39.60. The service rounds the result down to the penny. Renewal for every property you register falls on the anniversary of the first property you registered.
          </p>
        </Section>
        <Section heading="Which documents should landlords have ready?">
          {/* COPY: documents */}
          <p>To register a property, GOV.UK says you will have to provide:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Property details, such as the address, the number of bedrooms and whether it is currently let</li>
            <li>A correspondence address in England or Wales</li>
            <li>Contact details for any managing agent, superior landlord and freeholder</li>
          </ul>
          <p>You are then asked for further information, which you can add at the same time or within 28 days:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Evidence of a gas safety certificate, if the property has a gas supply</li>
            <li>Evidence of an electrical safety certificate</li>
            <li>An Energy Performance Certificate</li>
            <li>Tenancy information, including the rent</li>
            <li>Any house in multiple occupation (HMO) licence or other licence</li>
          </ul>
          <p>
            GOV.UK says a property with an HMO licence is one registration for the whole property, not one per room. If outstanding information is still missing after 28 days, the property registration may be deactivated. An active registration is required while the property is rented out. Changes, including certificates that expire, have to be updated within 28 days.
          </p>
        </Section>
        <Steps guide={guide} />
        <Section heading="What penalties does GOV.UK describe?">
          {/* COPY: penalties */}
          <p>
            GOV.UK says you may be subject to penalties of up to £7,000 for failing to register yourself and your property, and penalties of up to £40,000 for knowingly or recklessly providing false or misleading information, or for continuing or repeated breaches of certain requirements. A local authority may enforce the rules. From 15 December 2026, tenants may be able to apply for a rent repayment order in some of those cases, and only once the registration period for the property's area has opened. Those applications are reviewed by the First-tier Tribunal. This is a summary of the published guidance, not advice on a penalty.
          </p>
        </Section>
        <Section heading="How can LushLands hold landlord register records?">
          {/* COPY: LushLands records */}
          <p>
            LushLands Management is property management software for landlords, letting agents and property managers. You can save each property, attach the owner or tenant, record rent and follow maintenance in the same account. That is a practical place to keep the address, occupancy, rent and repair notes you will look up when you complete the GOV.UK service, next to your{' '}
            <a className={textLink} href="/guides/tenant-records">tenant records</a>
            {' '}and your{' '}
            <a className={textLink} href="/guides/maintenance-log-template">maintenance log</a>
            .
          </p>
          <p>
            LushLands does not register you as a landlord, file the property on the GOV.UK service, pay the £65 fee or tell you whether you must register. You remain responsible for the rules that apply to the letting and for the information you store. Create an account or sign in when you want those records in one place.
          </p>
          <p>
            <a href="/auth" className={textLink}>Keep my landlord records</a>
          </p>
        </Section>
        <RegisterPrepCard />
        <Section heading="What belongs on a registration checklist?">
          {/* COPY: checklist */}
          <Checklist
            items={[
              'Property location checked against the GOV.UK region list',
              'Tenancy type confirmed against the published rules',
              'Property details and a correspondence address in England or Wales gathered',
              'Agent, superior landlord and freeholder contacts noted, where they apply',
              'Gas, electrical and EPC evidence located, where they apply',
              'Tenancy, rent and any licence details noted',
              'Registration completed on GOV.UK before the region\'s end date',
              'A reminder set for 28-day updates and for the annual renewal',
            ]}
          />
        </Section>
        <Faqs guide={guide} />
      </div>
      <GuideAds slot={2} />
    </GuideFrame>
  );
}

function TenantReferencing({ guide }: { guide: Guide }) {
  return (
    <GuideFrame guide={guide}>
      <IntroAndButton
        button={guide.button}
        intro="Referencing is the set of notes you keep before you offer a tenancy: who the applicant is, how they will pay the rent, and what a previous landlord said. It is not a credit score, and it is not a decision the law makes for you. This guide covers the records to keep and the England Right to Rent check GOV.UK describes. Rules in other countries are different."
      />
      <div className="mt-8 space-y-8">
        <Section heading="What should a landlord record when referencing a tenant?">
          <DataTable
            headers={['Record', 'What to write']}
            rows={[
              ['Identity', 'Full name and the document you saw, with the date'],
              ['Contact', 'Phone, email and current address'],
              ['Income', 'Source, amount stated, and which document you looked at'],
              ['Previous tenancy', 'Address, dates, rent, and what the previous landlord said'],
              ['Right to rent', 'In England, that you followed the GOV.UK check for each adult'],
              ['Decision', 'Whether you offered the tenancy, and the reason in plain language'],
            ]}
          />
        </Section>
        <Section heading="How do you check the right to rent in England?">
          <p>
            <ExternalLink href={OFFICIAL_SOURCES.rightToRent}>GOV.UK's Right to Rent page</ExternalLink>
            {' '}says you must check that a tenant or lodger can legally rent a residential property in England. Before a new tenancy starts, check every occupant aged 18 or over, including people who are not named on the agreement. The document steps are in the{' '}
            <ExternalLink href={OFFICIAL_SOURCES.rightToRentGuide}>Right to Rent user guide</ExternalLink>
            . The same duty is not described there for Scotland, Wales or Northern Ireland. Follow the official guidance for the country where the property is.
          </p>
        </Section>
        <Steps guide={guide} />
        <Section heading="How should landlords store referencing information?">
          <p>
            Keep the notes with that tenancy, not in a shared inbox. Limit who can open them.{' '}
            <ExternalLink href={OFFICIAL_SOURCES.dataProtection}>GOV.UK's data protection overview</ExternalLink>
            {' '}says the UK GDPR and the Data Protection Act 2018 govern how organisations use personal information, unless an exemption applies. Collect only what you need for the decision, keep it accurate, and do not keep identity documents for longer than you need. This page is general information, not legal advice.
          </p>
        </Section>
        <Section heading="Can LushLands reference a tenant for you?">
          <p>
            No. LushLands Management can store the name, email, phone, lease dates and notes you type, next to the property. It does not contact a credit reference agency, complete a Right to Rent check, or decide who you should house. A screening suggestion elsewhere in the product, if you use one, is not a background check. The records themselves sit with your{' '}
            <a className={textLink} href="/guides/tenant-records">tenant records</a>.
          </p>
        </Section>
        <Faqs guide={guide} />
      </div>
      <GuideAds slot={2} />
    </GuideFrame>
  );
}

function EndOfTenancy({ guide }: { guide: Guide }) {
  return (
    <GuideFrame guide={guide}>
      <IntroAndButton
        button={guide.button}
        intro="The end of a tenancy is easier when the check-out matches the notes you made at the start. A short checklist covers the inventory, the meters, the keys and any deposit you and the tenant agree. This guide is the record-keeping version of that visit. Deposit law depends on the country and the tenancy, so the figures below are what GOV.UK currently publishes, not advice on your case."
      />
      <div className="mt-8 space-y-8">
        <Section heading="What should an end of tenancy checklist include?">
          <DataTable
            headers={['Item', 'What to record']}
            rows={[
              ['Date', 'When you inspected, and who was there'],
              ['Inventory', 'Differences from the check-in report, beyond fair wear'],
              ['Photos', 'Dated check-out photos beside the check-in photos'],
              ['Meters', 'Gas, electricity and water readings'],
              ['Keys', 'How many keys and fobs were returned'],
              ['Deposit', 'The amount agreed, or that you do not agree'],
            ]}
          />
        </Section>
        <Section heading="What does GOV.UK say about a tenancy deposit?">
          <p>
            <ExternalLink href={OFFICIAL_SOURCES.deposits}>GOV.UK's deposit protection page for landlords</ExternalLink>
            {' '}says you must place a deposit in a tenancy deposit scheme if you rent out a home on an assured shorthold tenancy that started after 6 April 2007. You, or your agent, must do that within 30 days of getting the money. For a property in England or Wales the page names the Deposit Protection Service, MyDeposits and the Tenancy Deposit Scheme. It says the deposit must be returned within 10 days of you and the tenant agreeing how much they will get back. If you disagree, the scheme holds the money until the dispute is settled.
          </p>
          <p>
            The same page says the rules about private renting are changing, and that Scotland and Northern Ireland have separate schemes. Tenancy types are described in{' '}
            <ExternalLink href={OFFICIAL_SOURCES.rentingOut}>Renting out your property</ExternalLink>
            . Read both pages before you rely on a deadline. This is general information, not legal advice. The practical notes for the tenancy itself are in{' '}
            <a className={textLink} href="/guides/tenant-records">how to keep tenant records</a>
            {' '}and the rent history is in{' '}
            <a className={textLink} href="/guides/track-rent-payments">how to track rent payments</a>.
          </p>
        </Section>
        <Steps guide={guide} />
        <Section heading="How should landlords record the check-out?">
          <p>
            Write the comparison while you are in the property, not from memory the next week. Keep the check-in inventory in the same file. If you agree a deduction, name the item, the reason and the amount. If you do not agree, write that down and follow the scheme that holds the deposit.
          </p>
        </Section>
        <Section heading="Can LushLands end a tenancy or return a deposit?">
          <p>
            No. LushLands can hold the property, tenant, rent and maintenance notes you look at during the check-out. It does not hold the deposit, calculate a deduction, submit a dispute, or serve notice. You remain responsible for the rules that apply where the property is.
          </p>
        </Section>
        <Faqs guide={guide} />
      </div>
      <GuideAds slot={2} />
    </GuideFrame>
  );
}
