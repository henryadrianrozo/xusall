import { CONTACT_EMAIL } from '@/lib/site';

// The XUsResidency privacy policy. This is the URL registered on the App Store
// Connect listing and linked from the app's subscription screen and Settings
// (XUsResidency/Features/Paywall/PaywallView.swift, Links.privacy), so the
// path is load-bearing: do not rename or move it without updating both.
const DESCRIPTION =
  'XUsResidency privacy policy. No accounts, no advertising, no analytics, and no tracking. Only the country you were in each day is kept, on your device and in your own private iCloud.';

export const metadata = {
  title: 'XUsResidency Privacy Policy',
  description: DESCRIPTION,
  alternates: { canonical: '/xusresidency/privacy' },
  openGraph: {
    title: 'XUsResidency Privacy Policy | XUsAll',
    description: DESCRIPTION
  },
  twitter: {
    title: 'XUsResidency Privacy Policy | XUsAll',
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

export default function XUsResidencyPrivacy() {
  return (
    <div className="page-shell">
      <section className="policy-hero">
        <span className="eyebrow">XUsResidency</span>
        <h1 className="policy-title">Privacy Policy</h1>
        <p className="policy-updated">Last updated: December 2026</p>
        <p className="policy-lead">
          XUsResidency keeps a record of which country you were in each day, so you can count
          days for tax residency, visa limits like Schengen 90/180, or your own rules. That record
          stays on your device and in your own private iCloud account.
        </p>
      </section>

      <div className="policy-body">
        <section className="policy-section">
          <h2>Information We Collect</h2>
          <p>
            XUsAll does not collect any information from XUsResidency. The app has no server of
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
            If you turn on automatic tracking and allow location access, iOS tells XUsResidency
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
          <p>To provide app functionality, XUsResidency stores the following on your device:</p>
          <List
            items={[
              'The country or countries you were in on each recorded day, and whether each was detected, entered by you, or imported',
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
            When you are signed in to iCloud, XUsResidency uses Apple&rsquo;s CloudKit service to
            keep your days, plans and trackers in the private CloudKit database of your own iCloud
            account, so they are backed up and stay in sync across your devices.
          </p>
          <p>
            This data is governed by your Apple account and Apple&rsquo;s own privacy practices,
            and it counts toward your iCloud storage. XUsAll cannot read it. If you are not signed
            in to iCloud, the app keeps working entirely on your device.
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
            XUsResidency is a yearly subscription with a free trial, sold and billed by Apple
            through your Apple Account. XUsAll never receives your name, payment details, or Apple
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
          <p>XUsResidency does not use:</p>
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
          <p>XUsResidency does not display advertisements.</p>
        </section>

        <section className="policy-section">
          <h2>Exporting Your Data</h2>
          <p>
            You can export your record at any time as a PDF report, a CSV spreadsheet, or a full
            backup file, using your device&rsquo;s share sheet. Exporting is available whether or
            not you subscribe. Where a file goes after that depends on where you choose to save or
            send it. XUsResidency never exports anything automatically.
          </p>
        </section>

        <section className="policy-section">
          <h2>Deletion</h2>
          <p>
            Delete All Data, in the app&rsquo;s Settings, permanently deletes every recorded day,
            plan and tracker from your device and from your private iCloud database. Deleting the
            app removes its data from that device. You can also remove XUsResidency&rsquo;s iCloud
            data in your device&rsquo;s iCloud settings.
          </p>
        </section>

        <section className="policy-section">
          <h2>Data Sharing and Sale</h2>
          <p>XUsResidency does not sell personal information.</p>
          <p>
            XUsResidency does not share your travel history or any other information with
            advertisers, data brokers, marketing companies, or governments.
          </p>
        </section>

        <section className="policy-section">
          <h2>Not Legal or Tax Advice</h2>
          <p>
            XUsResidency counts the days you have recorded. It does not decide your tax residency
            or immigration status. Check important decisions with a qualified advisor.
          </p>
        </section>

        <section className="policy-section">
          <h2>Children&rsquo;s Privacy</h2>
          <p>
            XUsResidency is not directed toward children under 13 and does not knowingly collect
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
