import { PRODUCT_URLS } from '@/lib/products';
import { CONTACT_EMAIL, MUSIC_URL, SITE_URL } from '@/lib/site';

// The official XUsMusic page, and the Support URL on its App Store listing
// (XUsMusic/App/AppLinks.swift links here too), so it carries the help a
// reviewer or a new user needs: what the app does, how to get the Spotify
// export, and how to reach us. Served at www.xusall.com/xusmusic until
// music.xusall.com is added to the Vercel project; see next.config.mjs.
const DESCRIPTION =
  'XUsMusic is a free app for iPhone and iPad that keeps a private, dated record of your music library. Import your Spotify data export, see what went missing, and keep it. No account, no ads, no tracking.';

export const metadata = {
  title: 'XUsMusic: a private record of your music library',
  description: DESCRIPTION,
  alternates: { canonical: MUSIC_URL },
  openGraph: {
    title: 'XUsMusic | XUsAll',
    description: DESCRIPTION,
    url: MUSIC_URL
  },
  twitter: {
    title: 'XUsMusic | XUsAll',
    description: DESCRIPTION
  },
  itunes: { appId: '6842040848' }
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'XUsMusic',
  alternateName: 'XUs Music',
  description: DESCRIPTION,
  url: MUSIC_URL,
  operatingSystem: 'iOS, iPadOS',
  installUrl: PRODUCT_URLS.music,
  sameAs: [PRODUCT_URLS.music],
  applicationCategory: 'MusicApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@id': `${SITE_URL}/#organization` }
};

const FEATURES = [
  {
    title: 'Notice what went missing',
    body: 'Songs, albums and playlists can quietly disappear from a library. Import a new export and XUsMusic shows exactly what is no longer there, and what is new, since last time.'
  },
  {
    title: 'Decide, then keep it',
    body: 'Review each missing item and mark it kept, removed or ignored. Kept items stay in your vault with their details, so you can find them again or add them back.'
  },
  {
    title: 'A dated history',
    body: 'Every import is saved as a snapshot that is never edited afterward. Compare any two dates to see how your library changed between them.'
  },
  {
    title: 'Careful by design',
    body: 'An incomplete or failed import is never treated as a loss. XUsMusic only calls something missing when it is sure, and it never guesses why.'
  },
  {
    title: 'Always yours',
    body: 'Your vault stays on your device and backs up to your own iCloud. No sign-up, no ads, no tracking. Export everything as plain files whenever you want.'
  }
];

const STEPS = [
  'On the web, go to spotify.com/account/privacy and sign in. It is not in the Spotify app.',
  'Under Download your data, tick Account data. Extended streaming history is optional.',
  'Confirm the request from the email Spotify sends you.',
  'Account data usually arrives in about five days. Download the .zip soon, because the link expires.',
  'In XUsMusic, tap the import button and choose the .zip. There is no need to unzip it.'
];

const SCREENS = [
  { src: '/xusmusic/1-home.jpg', alt: 'Home: how many songs are in your collection, and what went missing' },
  { src: '/xusmusic/2-review.jpg', alt: 'Review: songs missing from the latest export, each waiting for a decision' },
  { src: '/xusmusic/3-compare.jpg', alt: 'Compare two snapshots: 40 added and 37 gone since last month' }
];

export default function XUsMusicPage() {
  const appStoreUrl = PRODUCT_URLS.music;

  return (
    <div className="page-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <section className="policy-hero app-hero">
        <span className="eyebrow">iPhone and iPad app</span>
        <h1 className="policy-title">
          <span style={{ color: 'var(--spectrum-yellow)' }}>X</span>Us
          <span style={{ color: 'var(--spectrum-violet)' }}>Music</span>
        </h1>
        <p className="policy-lead">
          A private, dated record of your music library. Import your Spotify data export, see what
          went missing, and keep it. Free, with no account, no ads and no tracking.
        </p>
        <div className="app-store-row">
          {appStoreUrl ? (
            <a href={appStoreUrl} className="underline-link" target="_blank" rel="noopener noreferrer">
              Download on the App Store
            </a>
          ) : (
            <span className="app-store-soon">Coming soon to the App Store</span>
          )}
        </div>
      </section>

      {SCREENS.length > 0 && (
        <section className="app-screens" aria-label="Screens from XUsMusic">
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
      )}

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
          <h2>Getting your Spotify data</h2>
          <p>
            XUsMusic never signs in to Spotify. Instead, you ask Spotify for a copy of your data,
            which every Spotify user can do for free, and open it in the app.
          </p>
          <ol className="policy-list">
            {STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p>
            Want to look around first? Choose Explore a Sample Library in the app. It is made-up
            data and is never saved or synced.
          </p>
        </section>

        <section className="policy-section">
          <h2>Questions</h2>
          <p>
            <strong>The import says there are no library files.</strong> Make sure you requested
            Account data. The Extended streaming history download is a different file and does
            not include your library.
          </p>
          <p>
            <strong>Is my data uploaded anywhere?</strong> No. The export is read on your device.
            Your vault is backed up only to your own private iCloud, which XUsAll cannot see.
          </p>
          <p>
            <strong>How do I start over?</strong> Settings, then Erase Vault, removes everything
            from your device and your iCloud.
          </p>
        </section>

        <section className="policy-section">
          <h2>Support</h2>
          <p>Something not working, or an idea? Write to us and a person will reply.</p>
          <a href={`mailto:${CONTACT_EMAIL}?subject=XUsMusic`} className="underline-link">
            {CONTACT_EMAIL}
          </a>
        </section>
      </section>

      <section className="section app-closer">
        <p className="principle-body">
          Part of XUsAll, free software built for us all. Read the{' '}
          <a href="/xusmusic/privacy" className="underline-link">
            privacy policy
          </a>
          . XUsMusic is not affiliated with, endorsed by or sponsored by Spotify. Spotify is a
          trademark of Spotify AB.
        </p>
      </section>
    </div>
  );
}
