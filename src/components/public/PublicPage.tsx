import { Building2, CreditCard, Sparkles, Wrench } from 'lucide-react';
import { AdsterraRectangle } from '../AdsterraBanner';
import { AdsterraNative } from '../AdsterraNative';
import { CookieBanner, CookieSettingsButton } from '../CookieBanner';
import { ADS_ENABLED } from '../../lib/adsConfig';
import { LOGO_MARK_HEIGHT, LOGO_MARK_PATH, LOGO_MARK_WIDTH } from '../../seo/site';
import { GuideArticle } from './guidePages';
import { DisclaimerPage, FaqPage, PrivacyPage, TermsPage } from './legalPages';
import { RegisterPrepCard } from './RegisterPrepCard';
import { registerPrepCheckerHref } from './registerPrep';
import { GUIDES } from '../../seo/guides';

/**
 * Public marketing and policy pages.
 * Ads stay on / and /welcome only. Auth, payment, checkout, and dashboard
 * routes do not render this component.
 */
export function PublicPage({ path, signedIn }: { path: string; signedIn: boolean }) {
  const showAds = ADS_ENABLED && (path === '/' || path === '/welcome');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center min-w-0">
            <img
              src={LOGO_MARK_PATH}
              alt="LushLands Management Logo"
              width={LOGO_MARK_WIDTH}
              height={LOGO_MARK_HEIGHT}
              decoding="async"
              className="h-10 w-10 object-contain flex-shrink-0"
            />
            <span className="ml-3 text-xl font-bold text-transparent bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text whitespace-nowrap">
              LushLands
            </span>
          </div>
          <a
            data-signup-cta="first"
            href={signedIn ? '/' : '/auth'}
            className="inline-flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            {signedIn ? 'Dashboard' : 'Sign in'}
          </a>
        </div>
      </header>

      {showAds && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 flex justify-end">
          <AdsterraRectangle />
        </div>
      )}

      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <PageBody path={path} signedIn={signedIn} />
      </main>

      {showAds && <AdsterraNative />}
      <PublicFooter showCheckerLink={path !== '/guides/landlord-register-england'} />
      <CookieBanner />
    </div>
  );
}

const textLink = 'text-blue-600 hover:text-blue-700';

const otherSiteLink =
  'inline-block rounded-sm px-1 py-1 text-gray-700 underline decoration-gray-400 underline-offset-2 hover:text-blue-600 hover:decoration-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50';

const guideLink =
  'inline-block rounded-sm px-1 py-1 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50';

const DAILY_PULSE_HREF =
  'https://thedailypulse.space/?utm_source=lushlands&utm_medium=crosslink&utm_campaign=footer-2026-11';
const WEEKLY_MEAL_PLAN_HREF =
  'https://www.weeklymealplan.space/?utm_source=lushlands&utm_medium=crosslink&utm_campaign=footer-2026-11';

/**
 * Premium call to action for the home and welcome pages. The existing Stripe
 * Payment Link needs a signed-in user (it carries the account id), so a
 * signed-out visitor creates an account or signs in first and is then sent to
 * the subscription screen, which opens that link.
 */
export function PremiumCta({ signedIn }: { signedIn: boolean }) {
  return (
    <section
      data-premium-cta=""
      className="mt-8 rounded-xl border border-blue-200 bg-gradient-to-r from-cyan-50 to-blue-50 p-8"
    >
      <div className="flex items-start gap-3">
        <Sparkles className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">LushLands Premium</h2>
          <p className="mt-2 text-gray-700 max-w-3xl">
            Unlimited properties and no monthly audio or video caps, for 15 US dollars a month billed by Stripe.
            Cancel any time from the subscription screen.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <a
              href={signedIn ? '/subscription' : '/signup?plan=premium'}
              className="inline-flex items-center px-5 py-2.5 rounded-md text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700"
            >
              {signedIn ? 'Upgrade to Premium' : 'Get Premium'}
            </a>
            {!signedIn && (
              <span className="text-sm text-gray-600">
                Create a free account or{' '}
                <a className={textLink} href="/login?plan=premium">sign in</a>, then upgrade.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function PageBody({ path, signedIn }: { path: string; signedIn: boolean }) {
  if (path === '/') return <HomeBody signedIn={signedIn} />;
  if (path === '/welcome') return <WelcomeBody signedIn={signedIn} />;
  if (path === '/terms') return <TermsPage />;
  if (path === '/privacy') return <PrivacyPage />;
  if (path === '/disclaimer') return <DisclaimerPage />;
  if (path === '/faq') return <FaqWithGuides />;
  if (path.startsWith('/guides/')) return <GuideArticle path={path} />;
  return <HomeBody signedIn={signedIn} />;
}

function HomeBody({ signedIn }: { signedIn: boolean }) {
  return (
    <>
      <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 font-playfair">
          Property management software for landlords and property managers
        </h1>
        <p className="mt-3 text-gray-600 max-w-3xl">
          LushLands Management is property management software for landlords and property managers in any country.
          Use it to keep properties, the people who own or occupy them, maintenance, and payments in one account.
          The screens are in English. Sign in when you want to open your own records. This page is the public overview.
        </p>
        <p className="mt-3 text-gray-600 max-w-3xl">
          It is a record-keeping tool for the landlord or manager. A tenant does not need an account to be listed.
          You add their details yourself, and only if you are allowed to store them. LushLands does not act as your
          lawyer, accountant, broker, or local property manager. The{' '}
          <a className={textLink} href="/welcome">welcome page</a> walks through the features, and the{' '}
          <a className={textLink} href="/faq">FAQ</a> answers common questions.
        </p>
      </section>

      <PremiumCta signedIn={signedIn} />

      <section className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-900">Who is this property management software for?</h2>
        <p className="mt-3 text-gray-600 max-w-3xl">
          Landlords and owners who look after their own rentals, letting agents, and property managers.
          That includes people whose homes are in a different country from where they live, and people with
          properties in more than one country. The product is not built around one country's forms, deposits,
          or notice periods. You follow the housing, tax, and privacy rules that apply where you operate.
        </p>
      </section>

      <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <Building2 className="h-6 w-6 text-blue-600 mb-3" />
          <h2 className="text-lg font-semibold text-gray-900">Properties and tenants</h2>
          <p className="mt-2 text-sm text-gray-600">
            Record an address, the property type, rent, and whether it is occupied, vacant, or in maintenance.
            Attach the owner or tenant, with the contact details and lease dates you choose to store.
          </p>
        </article>
        <article className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <Wrench className="h-6 w-6 text-blue-600 mb-3" />
          <h2 className="text-lg font-semibold text-gray-900">Maintenance</h2>
          <p className="mt-2 text-sm text-gray-600">
            Log a repair, keep a priority on it, and follow the job until it is done. A priority is suggested
            from the description. You can change it. The suggestion is not a promise about safety or timing.
          </p>
        </article>
        <article className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <CreditCard className="h-6 w-6 text-blue-600 mb-3" />
          <h2 className="text-lg font-semibold text-gray-900">Payments</h2>
          <p className="mt-2 text-sm text-gray-600">
            Record rent and other charges, then collect a card payment through Stripe. LushLands does not
            store the full card number and does not hold a bank account for you.
          </p>
        </article>
      </section>

      <section className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-900">How does a LushLands account work?</h2>
        <ol className="mt-4 space-y-3 text-gray-600 list-decimal list-inside">
          <li>Create an account or sign in with the email you already use for LushLands.</li>
          <li>Add properties, then attach tenants, maintenance, and payment records to them.</li>
          <li>
            Stay on the free plan, which includes up to 5 properties, or upgrade to monthly Premium for 15 US
            dollars a month for unlimited properties and a higher audio and video allowance.
          </li>
        </ol>
        <p className="mt-4 text-gray-600 max-w-3xl">
          On the free plan you can keep up to 5 properties, plus tenant, maintenance, and payment records, and
          generate up to 5 audio clips and 1 video message a month from text you supply. Monthly Premium has no
          property limit and removes those monthly caps. You can cancel Premium from the subscription screen.
          Any tax on the charge depends on you and
          on Stripe. Read the <a className={textLink} href="/disclaimer">disclaimer</a> before you rely on a
          generated clip or on a record in the dashboard.
        </p>
      </section>

      <RegisterPrepCard />
      <LandlordGuides />
    </>
  );
}

function WelcomeBody({ signedIn }: { signedIn: boolean }) {
  return (
    <>
      <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 font-playfair">
          Property management software for landlords in any country
        </h1>
        <p className="mt-3 text-gray-600 max-w-3xl">
          LushLands Management is for landlords, owners, letting agents, and property managers who want one
          place to record a portfolio. It is not tied to a single country. You can use it for rentals where
          you live, for rentals in another country, or for both. The screens are in English.
        </p>
        <p className="mt-3 text-gray-600 max-w-3xl">
          The home page is a short public overview. This page explains who the software is for and what the
          account actually does. Questions about plans, payments, and audio are collected in the{' '}
          <a className={textLink} href="/faq">FAQ</a>.
        </p>
      </section>

      <PremiumCta signedIn={signedIn} />

      <section className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-900">Who is LushLands for?</h2>
        <ul className="mt-4 space-y-3 text-gray-600 list-disc list-inside max-w-3xl">
          <li>A landlord or owner keeping their own tenant, repair, and rent records.</li>
          <li>A letting agent or property manager looking after more than one property.</li>
          <li>Someone managing homes in a country other than the one they live in.</li>
        </ul>
        <p className="mt-4 text-gray-600 max-w-3xl">
          Tenants do not sign in to view the portfolio. You enter an occupant or owner when you have a proper
          reason to hold their name and contact details. LushLands does not register you as a landlord and
          does not obtain local licences for you.
        </p>
      </section>

      <section className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-900">Can landlords use it in any country?</h2>
        <p className="mt-3 text-gray-600 max-w-3xl">
          Housing, deposits, notice periods, fair-housing rules, tax, and privacy law differ by country,
          state, and city. LushLands does not ship those rules inside the product and it does not update
          itself when they change. You decide what to charge, what to store, and which local duties apply.
        </p>
        <p className="mt-3 text-gray-600 max-w-3xl">
          Premium is priced in US dollars. Stripe decides which cards and countries it can charge. The
          software will not tell you whether a rent increase, deposit, or notice is lawful where the
          property is. Ask a qualified person there. The <a className={textLink} href="/disclaimer">disclaimer</a> states
          that limit in full.
        </p>
      </section>

      <section className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-900">What can landlords record?</h2>
        <div className="mt-4 space-y-6 text-gray-600 max-w-3xl">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Properties</h3>
            <p className="mt-2">
              Save the address, property type, bedrooms, bathrooms, size, rent, and a description.
              Mark each one occupied, vacant, or in maintenance so the portfolio is readable at a glance.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Tenants and owners</h3>
            <p className="mt-2">
              Attach people to a property, including a name, email, phone, lease dates, and income if you
              choose to record it. You can request a screening suggestion from details you entered. That
              result is not a background check and it is not a decision about a person.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Maintenance</h3>
            <p className="mt-2">
              Open a request, describe the job, and follow it through to completion. A priority of high,
              medium, or low is suggested from the words in the description, and you can change it. Treat
              the suggestion as a sorting aid, not as a safety inspection.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Payments</h3>
            <p className="mt-2">
              Record rent and other charges, then take a card payment through Stripe Checkout. Your property
              records are not a store for the full card number. LushLands does not hold the rent for you and
              does not tell you what to charge.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Audio and video from your own text</h3>
            <p className="mt-2">
              Paste a property description or a note and generate a spoken clip, or write a video message.
              Free accounts can generate up to 5 audio clips and 1 video message each month. The clip can
              mispronounce a name, a street, or a number. Listen or watch before you send it to a tenant or
              put it on a listing.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-900">What do the free plan and Premium include?</h2>
        <p className="mt-3 text-gray-600 max-w-3xl">
          The free plan includes up to 5 properties, along with tenant, maintenance, and payment records and the
          monthly audio and video allowance above. Premium is 15 US dollars a month, billed by Stripe. It has
          no property limit and removes those monthly caps. You can cancel it at any time from the subscription
          screen. Taxes, if any,
          depend on your situation and on Stripe.
        </p>
        <p className="mt-3 text-gray-600 max-w-3xl">
          Create an account from <a className={textLink} href="/auth">Sign in</a> when you are ready. The
          dashboard itself is private to your account and is not a public page.
        </p>
      </section>

      <LandlordGuides />
    </>
  );
}

function FaqWithGuides() {
  return (
    <>
      <FaqPage />
      <section className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-900">Which landlord guides should I read?</h2>
        <p className="mt-3 text-gray-600 max-w-3xl">
          These guides explain the records landlords and property managers keep. They are general
          information, not legal advice.
        </p>
        <ul className="mt-4 space-y-3 text-gray-600 list-disc list-inside max-w-3xl">
          {GUIDES.map((guide) => (
            <li key={guide.path}>
              <a className={textLink} href={guide.path}>{guide.title}</a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-gray-600">
          The <a className={textLink} href="/">homepage</a> summarises the software, and the{' '}
          <a className={textLink} href="/welcome">welcome page</a> explains who it is for.
        </p>
      </section>
    </>
  );
}

function LandlordGuides() {
  return (
    <section className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <h2 id="landlord-guides" className="text-2xl font-semibold text-gray-900">
        Landlord guides
      </h2>
      <nav aria-labelledby="landlord-guides">
        <ul className="mt-4 space-y-3 text-gray-600 list-disc list-inside max-w-3xl">
          {GUIDES.map((guide) => (
            <li key={guide.path}>
              <a className={textLink} href={guide.path}>{guide.title}</a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

function PublicFooter({ showCheckerLink }: { showCheckerLink: boolean }) {
  return (
    <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
      <p>LushLands Management</p>
      <nav aria-label="Policies" className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <a href="/faq" className="hover:text-blue-600">FAQ</a>
        <a href="/terms" className="hover:text-blue-600">Terms</a>
        <a href="/privacy" className="hover:text-blue-600">Privacy</a>
        <a href="/disclaimer" className="hover:text-blue-600">Disclaimer</a>
        <a href="/privacy#cookies" className="hover:text-blue-600">Cookies</a>
        <CookieSettingsButton className="hover:text-blue-600" />
      </nav>
      <nav aria-label="Guides" className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        {GUIDES.map((guide) => (
          <a key={guide.path} href={guide.path} className={guideLink}>
            {guide.title}
          </a>
        ))}
        {showCheckerLink ? (
          <a
            href={registerPrepCheckerHref('guides-nav')}
            className={guideLink}
            target="_blank"
            rel="noopener"
          >
            Landlord register checker
          </a>
        ) : null}
      </nav>
      <nav aria-labelledby="explore-other-sites" className="mt-6">
        <h2 id="explore-other-sites" className="text-sm font-medium text-gray-700">
          Explore our other sites
        </h2>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <a href={DAILY_PULSE_HREF} className={otherSiteLink}>
            The Daily Pulse
          </a>
          <a href={WEEKLY_MEAL_PLAN_HREF} className={otherSiteLink}>
            Weekly Meal Planner
          </a>
        </div>
      </nav>
    </footer>
  );
}
