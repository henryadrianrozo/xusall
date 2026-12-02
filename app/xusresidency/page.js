import { CONTACT_EMAIL, RESIDENCY_URL, SITE_URL } from '@/lib/site';

// The official XUsResidency page, and the Support URL on its App Store
// listing, so it carries the help a reviewer or a new user needs: what the
// app does, how tracking works, the subscription, and how to reach us.
// XUsResidency is the family's one paid app, so it has no card on the home
// page (which says "All free") until that copy is settled.
const DESCRIPTION =
  'XUsResidency is an iPhone app that records which country you are in each day and counts your days for tax residency, Schengen 90/180 and your own limits. Private: no account, no ads, no tracking.';

// Fill in at release.
const APP_STORE_URL = '';

export const metadata = {
  title: 'XUsResidency: every day, every country',
  description: DESCRIPTION,
  alternates: { canonical: RESIDENCY_URL },
  openGraph: {
    title: 'XUsResidency | XUsAll',
    description: DESCRIPTION,
    url: RESIDENCY_URL
  },
  twitter: {
    title: 'XUsResidency | XUsAll',
    description: DESCRIPTION
  }
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'XUsResidency',
  alternateName: 'XUs Residency',
  description: DESCRIPTION,
  url: RESIDENCY_URL,
  operatingSystem: 'iOS',
  applicationCategory: 'TravelApplication',
  offers: { '@type': 'Offer', price: '9.99', priceCurrency: 'USD' },
  publisher: { '@id': `${SITE_URL}/#organization` }
};

const FEATURES = [
  {
    title: 'Recorded for you',
    body: 'Turn on automatic tracking and XUsResidency notes the country you are in each day, in the background, even when the app is closed. Missed a day? You get one quiet reminder.'
  },
  {
    title: 'Your limits, watched',
    body: 'Follow tax-residency thresholds like 183 days, the Schengen 90/180 rule, or limits you set yourself. See how many days are left, and get an alert before you reach one.'
  },
  {
    title: 'Plan before you book',
    body: 'Ask "what if I go?" and see how a trip changes every tracker before you buy the ticket.'
  },
  {
    title: 'Travel days done right',
    body: 'A day you fly from one country to another counts for both, in the order you travelled. Short connections are flagged so you can decide whether they count.'
  },
  {
    title: 'Ready for your accountant',
    body: 'Export a PDF report, a spreadsheet, or a full backup at any time. Import from other day-tracking apps.'
  },
  {
    title: 'Private',
    body: 'Only the country is kept, never where you were. No account, no ads, no tracking. Your history syncs through your own iCloud, which we cannot see.'
  }
];

const SCREENS = [
  { src: '/xusresidency/1-home.jpg', alt: 'Home: the country you are in, and days by country over the last 365 days' },
  { src: '/xusresidency/2-trackers.jpg', alt: 'Trackers: a 183-day limit and Schengen 90/180, with days left' },
  { src: '/xusresidency/3-calendar.jpg', alt: 'Calendar with a flag for each day, and a map of the countries visited' },
  { src: '/xusresidency/4-plan.jpg', alt: 'Plan: how a trip to France would change each tracker' }
];

export default function XUsResidencyPage() {
  return (
    <div className="page-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <section className="policy-hero app-hero">
        <span className="eyebrow">iPhone app</span>
        <h1 className="policy-title">
          <span style={{ color: 'var(--spectrum-green)' }}>X</span>Us
          <span style={{ color: 'var(--spectrum-blue)' }}>Residency</span>
        </h1>
        <p className="policy-lead">
          Every day, every country. XUsResidency records where you are each day and counts your
          days for tax residency, Schengen 90/180, or limits of your own. Free for 2 weeks, then
          $9.99 a year. No account, no ads and no tracking.
        </p>
        <div className="app-store-row">
          {APP_STORE_URL ? (
            <a href={APP_STORE_URL} className="underline-link" target="_blank" rel="noopener noreferrer">
              Download on the App Store
            </a>
          ) : (
            <span className="app-store-soon">Coming soon to the App Store</span>
          )}
        </div>
      </section>

      <section className="app-screens" aria-label="Screens from XUsResidency">
        {SCREENS.map((screen) => (
          <img
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            width={660}
            height={1434}
            loading="lazy"
            className="app-screen"
          />
        ))}
      </section>

      <section className="section">
        <div className="principle-list app-features">
          {FEATURES.map((feature) => (
            <div className="principle-row" key={feature.title}>
              <h2 className="principle-title">{feature.title}</h2>
              <p className="principle-body">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section policy-body" id="support">
        <section className="policy-section">
          <h2>Questions</h2>
          <p>
            <strong>Does it drain my battery?</strong> No. XUsResidency uses iOS&rsquo;s
            low-power significant-change monitoring, which wakes the app only after you have moved
            a long way, plus one check a day while you stay put.
          </p>
          <p>
            <strong>Why does it ask for Always location access?</strong> So days are recorded
            while the app is closed. Only the country is saved; coordinates are discarded once the
            country is known. You can also skip tracking and add days yourself.
          </p>
          <p>
            <strong>A day is missing or wrong.</strong> Tap the day in the calendar, then + to set
            the country or add another one for a travel day. Swipe a country to remove it.
          </p>
          <p>
            <strong>Is this tax or legal advice?</strong> No. XUsResidency counts the days you
            have recorded. Check important decisions with a qualified advisor.
          </p>
          <p>
            <strong>How do I cancel?</strong> In iPhone Settings, tap your name, then
            Subscriptions, or use Manage Subscription in the app&rsquo;s Settings. Your days keep
            being recorded either way, and you can always export them.
          </p>
        </section>

        <section className="policy-section">
          <h2>Support</h2>
          <p>Something not working, or an idea? Write to us and a person will reply.</p>
          <a href={`mailto:${CONTACT_EMAIL}?subject=XUsResidency`} className="underline-link">
            {CONTACT_EMAIL}
          </a>
        </section>
      </section>

      <section className="section app-closer">
        <p className="principle-body">
          Made by XUsAll. Read the{' '}
          <a href="/xusresidency/privacy" className="underline-link">
            privacy policy
          </a>{' '}
          and the{' '}
          <a
            href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
            className="underline-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            terms of use
          </a>
          .
        </p>
      </section>
    </div>
  );
}
