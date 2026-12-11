import { CONTACT_EMAIL } from '@/lib/site';

// The XUsTravel privacy policy. This is the URL registered on the App Store
// Connect listing and linked from the app's subscription screen and Settings
// (XUsResidency/Features/Paywall/PaywallView.swift in the app repo, Links.privacy), so the
// path is load-bearing: do not rename or move it without updating both. The
// app was called XUsResidency until December 2026, and /xusresidency/privacy
// redirects here (next.config.mjs).
const DESCRIPTION =
  'XUsTravel privacy policy. No accounts, no advertising, no analytics, and no tracking. Your flights and the country you were in each day stay on your device and in your own private iCloud.';

export const metadata = {
  title: 'XUsTravel Privacy Policy',
  description: DESCRIPTION,
  alternates: { canonical: '/xustravel/privacy' },
  openGraph: {
    title: 'XUsTravel Privacy Policy | XUsAll',
    description: DESCRIPTION
  },
  twitter: {
    title: 'XUsTravel Privacy Policy | XUsAll',
    description: DESCRIPTION
  }
};

function List({ items }) {
  return (
    <ul className="policy-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function XUsTravelPrivacy() {
  return (
    <div className="page-shell">
      <section className="policy-hero">
        <span className="eyebrow">XUsTravel</span>
        <h1 className="policy-title">Privacy Policy</h1>
        <p className="policy-updated">Last updated: December 2026</p>
        <p className="policy-lead">
          XUsTravel keeps a record of your flights and of which country you were in each day, so
          you can look back on your travels and count days for tax residency, visa limits like
          Schengen 90/180, or your own rules. That record stays on your device and in your own
          private iCloud account.
        </p>
      </section>

      <div className="policy-body">
        <section className="policy-section">
          <h2>Information We Collect</h2>
          <p>
            XUsAll does not collect any information from XUsTravel. The app has no server of
            its own, and it does not collect personal information such as:
          </p>
          <List
            items={[
              'Name',
              'Email address',
              'Phone number',
              'Physical address',
              'Precise location',
              'Contacts',
              'Device identifiers',
              'Advertising identifiers'
            ]}
          />
          <p>The app does not create user accounts and does not maintain user profiles.</p>
        </section>

        <section className="policy-section">
          <h2>Location</h2>
          <p>
            If you turn on automatic tracking and allow location access, iOS tells XUsTravel
            when you have moved a significant distance, and about once a day otherwise. The app
            asks Apple&rsquo;s geocoding service which country that position is in, then saves
            only the two-letter country code for the day.
          </p>
          <p>
            Coordinates are held on the device only until the country is known, then discarded.
            They are never saved in your history, never written to logs, and never sent to XUsAll.
            Apple&rsquo;s handling of geocoding requests is covered by Apple&rsquo;s privacy
            policy. You can turn automatic tracking off at any time and add days by hand instead.
          </p>
        </section>

        <section className="policy-section">
          <h2>Information Stored on Your Device</h2>
          <p>To provide app functionality, XUsTravel stores the following on your device:</p>
          <List
            items={[
              'The country or countries you were in on each recorded day, and whether each was detected, entered by you, or imported',
              'Flights you add or import: airports, dates and times, airline, flight number, and optional details such as seat, cabin, terminal, gate, booking code and notes',
              'Trips you plan',
              'The trackers and limits you set up',
              'Citizenships, if you choose to enter them, used only to point out rules that do not apply to you',
              'App preferences'
            ]}
          />
        </section>

        <section className="policy-section">
          <h2>Private iCloud Synchronization</h2>
          <p>
            When you are signed in to iCloud, XUsTravel uses Apple&rsquo;s CloudKit service to
            keep your flights, days, plans and trackers in the private CloudKit database of your own iCloud
            account, so they are backed up and stay in sync across your devices.
          </p>
          <p>
            This data is governed by your Apple account and Apple&rsquo;s own privacy practices,
            and it counts toward your iCloud storage. XUsAll cannot read it. If you are not signed
            in to iCloud, the app keeps working entirely on your device.
          </p>
        </section>

        <section className="policy-section">
          <h2>Flights</h2>
          <p>
            Airports and airlines are built into the app, so adding a flight by hand sends nothing
            anywhere. Distances are worked out on the device.
          </p>
          <p>
            If you add a flight by its number, the app sends that flight number and date, such as
            NK317 on December 20, to XUsAll&rsquo;s server at xusall.com, which asks a flight-data
            service (AeroDataBox) for the route, times, terminals and gates and passes the answer
            back. Nothing else is sent: no name, account, device ID or location. XUsAll does not
            log or keep these lookups. AeroDataBox sees the request as coming from XUsAll&rsquo;s
            server, not from you.
          </p>
          <p>
            To show airport delays and weather on the day of a flight, the app asks the Federal
            Aviation Administration&rsquo;s public airport status service and the National Weather
            Service&rsquo;s public aviation weather service about the airport codes only, such as
            MIA. Nothing about you or your flight is sent. To find an airport&rsquo;s time zone,
            the app may ask Apple Maps about the airport&rsquo;s position.
          </p>
          <p>
            Live status, and Contact airline, open a web search for the flight number or airline
            in your browser (Google, or FlightAware if you choose it). Those sites&rsquo; own
            privacy policies apply to what you do there.
          </p>
          <p>
            Flight-day alerts and the Live Activity are scheduled and updated on your device.
          </p>
        </section>

        <section className="policy-section">
          <h2>Calendar</h2>
          <p>
            Only if you tap Add to Calendar, the app asks for permission to add events and adds
            that one flight. XUsTravel cannot read your calendar.
          </p>
        </section>

        <section className="policy-section">
          <h2>Maps</h2>
          <p>
            The map of countries you visited is drawn with Apple Maps. For a country the app does
            not already know the position of, it looks up that country&rsquo;s name with Apple
            Maps. Nothing about where you personally are is sent for the map.
          </p>
        </section>

        <section className="policy-section">
          <h2>Subscriptions and Payments</h2>
          <p>
            XUsTravel is free to download. XUsTravel Pro is an optional yearly subscription with a
            free trial, sold and billed by Apple through your Apple Account. XUsAll never receives your name, payment details, or Apple
            Account information. Apple provides developers with sales reports that do not identify
            you. You can manage or cancel your subscription in your Apple Account settings.
          </p>
        </section>

        <section className="policy-section">
          <h2>Notifications</h2>
          <p>
            Reminders about unrecorded days and alerts about your limits are scheduled on your
            device. They are not sent through any XUsAll server.
          </p>
        </section>

        <section className="policy-section">
          <h2>Analytics and Tracking</h2>
          <p>XUsTravel does not use:</p>
          <List
            items={[
              'Analytics SDKs',
              'Advertising SDKs',
              'Behavioral tracking',
              'Cross-app tracking',
              'Tracking pixels',
              'Crash-reporting services'
            ]}
          />
        </section>

        <section className="policy-section">
          <h2>Advertising</h2>
          <p>XUsTravel does not display advertisements.</p>
        </section>

        <section className="policy-section">
          <h2>Exporting Your Data</h2>
          <p>
            You can export your record at any time as a PDF report, a CSV spreadsheet, or a full
            backup file, using your device&rsquo;s share sheet. Exporting is available whether or
            not you subscribe. Where a file goes after that depends on where you choose to save or
            send it. XUsTravel never exports anything automatically.
          </p>
        </section>

        <section className="policy-section">
          <h2>Deletion</h2>
          <p>
            Delete All Data, in the app&rsquo;s Settings, permanently deletes every recorded day,
            flight, plan and tracker from your device and from your private iCloud database. Deleting the
            app removes its data from that device. You can also remove XUsTravel&rsquo;s iCloud
            data in your device&rsquo;s iCloud settings.
          </p>
        </section>

        <section className="policy-section">
          <h2>Data Sharing and Sale</h2>
          <p>XUsTravel does not sell personal information.</p>
          <p>
            XUsTravel does not share your flights, your travel history or any other information with
            advertisers, data brokers, marketing companies, or governments.
          </p>
        </section>

        <section className="policy-section">
          <h2>Not Legal or Tax Advice</h2>
          <p>
            XUsTravel counts the days you have recorded. It does not decide your tax residency
            or immigration status. Check important decisions with a qualified advisor.
          </p>
        </section>

        <section className="policy-section">
          <h2>Children&rsquo;s Privacy</h2>
          <p>
            XUsTravel is not directed toward children under 13 and does not knowingly collect
            personal information from children.
          </p>
        </section>

        <section className="policy-section">
          <h2>Changes to This Policy</h2>
          <p>
            This Privacy Policy may be updated from time to time to reflect app improvements,
            legal requirements, or operational changes. Updates will be posted on this page with
            a revised effective date.
          </p>
        </section>

        <section className="policy-section">
          <h2>Contact</h2>
          <p>For questions regarding this Privacy Policy, please contact:</p>
          <p className="policy-contact-name">XUsAll</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline-link">
            {CONTACT_EMAIL}
          </a>
        </section>
      </div>
    </div>
  );
}
