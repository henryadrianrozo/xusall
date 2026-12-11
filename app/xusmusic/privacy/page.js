import { CONTACT_EMAIL } from '@/lib/site';

// The XUsMusic privacy policy. This is the URL registered on the App Store
// Connect listing and linked from the app's Settings screen
// (XUsMusic/App/AppLinks.swift), so the path is load-bearing: do not rename
// or move it without updating both.
const DESCRIPTION =
  'XUsMusic privacy policy. No accounts, no advertising, no analytics, and no tracking. Your Spotify data export is read on your device and kept there, syncing only through your own private iCloud account.';

export const metadata = {
  title: 'XUsMusic Privacy Policy',
  description: DESCRIPTION,
  alternates: { canonical: '/xusmusic/privacy' },
  openGraph: {
    title: 'XUsMusic Privacy Policy | XUsAll',
    description: DESCRIPTION
  },
  twitter: {
    title: 'XUsMusic Privacy Policy | XUsAll',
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

export default function XUsMusicPrivacy() {
  return (
    <div className="page-shell">
      <section className="policy-hero">
        <span className="eyebrow">XUsMusic</span>
        <h1 className="policy-title">Privacy Policy</h1>
        <p className="policy-updated">Last updated: December 2026</p>
        <p className="policy-lead">
          XUsMusic keeps a private record of your music library. It reads the data export you
          download from your music service, keeps dated snapshots of it on your device, and
          synchronizes them through your own private iCloud account when it&rsquo;s available.
        </p>
      </section>

      <div className="policy-body">
        <section className="policy-section">
          <h2>Information We Collect</h2>
          <p>
            XUsAll does not collect any information from XUsMusic. The app has no server of its
            own, and it does not collect personal information such as:
          </p>
          <List
            items={[
              'Name',
              'Email address',
              'Phone number',
              'Physical address',
              'Location',
              'Contacts',
              'Device identifiers',
              'Advertising identifiers'
            ]}
          />
          <p>The app does not create user accounts and does not maintain user profiles.</p>
        </section>

        <section className="policy-section">
          <h2>Files You Import</h2>
          <p>
            XUsMusic only reads files you choose yourself with the system file picker: the
            account data export you request from Spotify (as the .zip Spotify sends, or the
            folder inside it), or a playlist spreadsheet. The app never signs in to Spotify or any
            other music service, and it never asks for your password.
          </p>
          <p>From those files, XUsMusic reads:</p>
          <List
            items={[
              'Your saved songs, albums, and followed artists',
              'Your playlists and the songs in them',
              'The date items were added, where the export includes it',
              'Your listening history (what you played and when), if the export includes it',
              'Your Spotify username, used only to keep libraries from different accounts apart'
            ]}
          />
          <p>
            Other information in the export, such as your email address, date of birth, country,
            or payment details, is not read or kept. The files are read on your device; nothing
            from them is sent to XUsAll.
          </p>
        </section>

        <section className="policy-section">
          <h2>Information Stored on Your Device</h2>
          <p>To provide app functionality, XUsMusic stores the following locally on your device:</p>
          <List
            items={[
              'Dated snapshots of your library and playlists, as you imported them',
              'Your decisions about items that went missing (keep, removed, or ignore)',
              'Listening statistics worked out from your history, and any songs or artists you hide from them',
              'Album covers, if you turn them on (kept in a cache that can be cleared and fetched again)',
              'App preferences'
            ]}
          />
          <p>Snapshots are never edited after they are saved, so your history stays accurate.</p>
        </section>

        <section className="policy-section">
          <h2>Private iCloud Synchronization</h2>
          <p>
            XUsMusic uses Apple&rsquo;s CloudKit service to keep a copy of your snapshots and
            decisions in the private CloudKit database associated with your own iCloud account, so
            your vault is backed up and stays in sync across your own devices.
          </p>
          <p>
            This data is governed by your Apple account and Apple&rsquo;s own privacy practices,
            and it counts toward your iCloud storage. XUsAll cannot read it, and XUsMusic never
            places anything in a public CloudKit database. If you are not signed in to iCloud, the
            app keeps working entirely on your device.
          </p>
        </section>

        <section className="policy-section">
          <h2>Links to Music Services</h2>
          <p>
            When you choose to open a song, album, or artist, XUsMusic hands the link to your
            device, which opens it in the Spotify app or your browser. What happens there is
            covered by that service&rsquo;s own privacy policy.
          </p>
        </section>

        <section className="policy-section">
          <h2>Album Covers (Optional)</h2>
          <p>
            Album covers are off until you turn them on in Settings. When they are on, XUsMusic
            looks each album up by sending its album and artist name to MusicBrainz, an open music
            database, and downloads the picture from the Cover Art Archive. Nothing else is sent:
            no account, username, listening history, or device identifier. Like any website, those
            services can see your device&rsquo;s IP address when the request arrives. Their own
            privacy policies apply to those requests (metabrainz.org/privacy). Turn covers off at
            any time and no further lookups are made.
          </p>
        </section>

        <section className="policy-section">
          <h2>Analytics and Tracking</h2>
          <p>XUsMusic does not use:</p>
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
          <p>
            No information about your music or your use of the app is sent to XUsAll or to
            anyone else, apart from the optional album cover lookups described above.
          </p>
        </section>

        <section className="policy-section">
          <h2>Advertising</h2>
          <p>XUsMusic does not display advertisements.</p>
        </section>

        <section className="policy-section">
          <h2>Exporting Your Archive</h2>
          <p>
            You can export your whole vault at any time as an archive of ordinary JSON and
            spreadsheet files, using your device&rsquo;s own share sheet or Files. Where an
            archive goes after that depends entirely on where you choose to save or send it.
            XUsMusic never exports anything automatically.
          </p>
        </section>

        <section className="policy-section">
          <h2>Deletion</h2>
          <p>
            Erase Vault, in the app&rsquo;s Settings, permanently deletes every snapshot and
            decision from your device and from your private iCloud database. Deleting the app
            removes its data from that device. You can also remove XUsMusic&rsquo;s iCloud data
            in your device&rsquo;s iCloud settings.
          </p>
        </section>

        <section className="policy-section">
          <h2>Data Sharing and Sale</h2>
          <p>XUsMusic does not sell personal information.</p>
          <p>
            XUsMusic does not share your library, playlists, or any other information with
            advertisers, data brokers, marketing companies, or music services.
          </p>
        </section>

        <section className="policy-section">
          <h2>Your Choices</h2>
          <p>
            You decide what to import and when. You can review and decide on missing items, export
            your vault, erase it, and turn off XUsMusic&rsquo;s iCloud access at any time in your
            device&rsquo;s settings.
          </p>
        </section>

        <section className="policy-section">
          <h2>Not Affiliated with Spotify</h2>
          <p>
            XUsMusic is an independent app. It is not affiliated with, endorsed by, or sponsored
            by Spotify. Spotify is a trademark of Spotify AB.
          </p>
        </section>

        <section className="policy-section">
          <h2>Children&rsquo;s Privacy</h2>
          <p>
            XUsMusic is not directed toward children under 13 and does not knowingly collect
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
