import { CONTACT_EMAIL, SITE_URL, TRAVEL_URL } from '@/lib/site';

// The official XUsTravel page, and the Support URL on its App Store listing,
// so it carries the help a reviewer or a new user needs: what the app does,
// what is free and what Pro adds, how tracking works, and how to reach us.
// XUsTravel was called XUsResidency until December 2026; /xusresidency
// redirects here (next.config.mjs).
const DESCRIPTION =
  'XUsTravel is an iPhone app for your travel history: every flight, every country, and your days counted for tax residency and Schengen 90/180. Private: no account, no ads, no tracking.';

// Fill in at release.
const APP_STORE_URL = '';

export const metadata = {
  title: 'XUsTravel: every flight, every country',
  description: DESCRIPTION,
  alternates: { canonical: TRAVEL_URL },
  openGraph: {
    title: 'XUsTravel | XUsAll',
    description: DESCRIPTION,
    url: TRAVEL_URL
  },
  twitter: {
    title: 'XUsTravel | XUsAll',
    description: DESCRIPTION
  }
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'XUsTravel',
  alternateName: ['XUs Travel', 'XUsResidency'],
  description: DESCRIPTION,
  url: TRAVEL_URL,
  operatingSystem: 'iOS',
  applicationCategory: 'TravelApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@id': `${SITE_URL}/#organization` }
};

const FEATURES = [
  {
    title: 'Every flight, kept',
    body: 'Add a flight in seconds or import your history from Flighty. See your routes on a globe, your miles, airports, airlines and longest flight, and a passport-style record of everywhere you have been.'
  },
  {
    title: 'Flight day, handled',
    body: 'Times in each airport’s local time, terminal and gate, a countdown, airport delays and weather, and one tap to check live status. With Pro: alerts to check in, leave and board, and a Live Activity on your Lock Screen.'
  },
  {
    title: 'Every day, every country',
    body: 'Turn on automatic tracking and XUsTravel notes the country you are in each day, in the background, even when the app is closed. A flight fills in the days for you.'
  },
  {
    title: 'Your limits, watched (Pro)',
    body: 'Follow tax-residency thresholds like 183 days, the Schengen 90/180 rule, or limits you set yourself. See how many days are left, get an alert before you reach one, and ask "what if I go?" before you book.'
  },
  {
    title: 'Your year in travel (Pro)',
    body: 'A yearly recap of your flights, countries and miles, widgets for your Home Screen and Lock Screen, and a PDF report for your accountant.'
  },
  {
    title: 'Private',
    body: 'Only the country is kept for each day, never where you were. No account, no ads, no tracking. Your history syncs through your own iCloud, which we cannot see, and you can export all of it at any time.'
  }
];

const SCREENS = [
  { src: '/xustravel/1-home.jpg', alt: 'Home: your next flight, trackers and this year at a glance' },
  { src: '/xustravel/2-flights.jpg', alt: 'Flights: every flight on a globe, with miles and airports' },
  { src: '/xustravel/3-flight.jpg', alt: 'A flight: times, gate, delays and weather on flight day' },
  { src: '/xustravel/4-trackers.jpg', alt: 'Trackers: a 183-day limit and Schengen 90/180, with days left' }
];

export default function XUsTravelPage() {
  return (
    <div className="page-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <section className="policy-hero app-hero">
        <span className="eyebrow">iPhone app</span>
        <h1 className="policy-title">
          <span style={{ color: 'var(--spectrum-green)' }}>X</span>Us
          <span style={{ color: 'var(--spectrum-blue)' }}>Travel</span>
        </h1>
        <p className="policy-lead">
          Every flight, every country. XUsTravel keeps your flights and the countries you have
          been in, and counts your days for tax residency, Schengen 90/180, or limits of your own.
          Free to download. XUsTravel Pro is $19.99 a year, with 2 weeks free. No account, no ads
          and no tracking.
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

      <section className="app-screens" aria-label="Screens from XUsTravel">
        {SCREENS.map((screen) => (
          <img
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            width={660}
            height={1428}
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
            <strong>What is free, and what does Pro add?</strong> Recording your days, Home,
            flights (adding, importing, the globe, the travel pass, flight details and live
            status), trips, and CSV and backup export are free. XUsTravel Pro adds trackers with
            alerts, Plan, flight-day alerts and the Live Activity, the yearly recap, widgets and
            the PDF report.
          </p>
          <p>
            <strong>How do I import from Flighty?</strong> In Flighty, export your flights as a
            CSV file. In XUsTravel, open Flights, tap the menu, then Import, and choose the file.
            You see every flight before anything is saved, duplicates are skipped, and you can
            undo an import.
          </p>
          <p>
            <strong>Are gates and delays live?</strong> Airport delays come from the FAA and
            weather from NOAA, both free public services. Gates are the ones you enter or import.
            Live status opens the flight on Google or FlightAware in your browser.
          </p>
          <p>
            <strong>Does it drain my battery?</strong> No. XUsTravel uses iOS&rsquo;s low-power
            significant-change monitoring, which wakes the app only after you have moved a long
            way, plus one check a day while you stay put.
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
            <strong>Is this tax or legal advice?</strong> No. XUsTravel counts the days you have
            recorded. Check important decisions with a qualified advisor.
          </p>
          <p>
            <strong>How do I cancel Pro?</strong> In iPhone Settings, tap your name, then
            Subscriptions, or use Manage Subscription in the app&rsquo;s Settings. Everything free
            keeps working, and you can always export your data.
          </p>
        </section>

        <section className="policy-section">
          <h2>Support</h2>
          <p>Something not working, or an idea? Write to us and a person will reply.</p>
          <a href={`mailto:${CONTACT_EMAIL}?subject=XUsTravel`} className="underline-link">
            {CONTACT_EMAIL}
          </a>
        </section>
      </section>

      <section className="section app-closer">
        <p className="principle-body">
          Made by XUsAll. Read the{' '}
          <a href="/xustravel/privacy" className="underline-link">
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
