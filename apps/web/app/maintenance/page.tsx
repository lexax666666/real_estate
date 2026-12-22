import type { Metadata } from 'next';
import BrandMark from '@/components/BrandMark';
import styles from './maintenance.module.css';

export const metadata: Metadata = {
  title: 'PropLookup — Temporarily down',
  description: 'PropLookup is temporarily down. We will be back soon.',
};

export default function MaintenancePage() {
  return (
    <div className={styles.page}>
      <div className="hero-bg" aria-hidden="true" />

      <header className={styles.top}>
        <div className={styles.brand}>
          <BrandMark />
          <span className={styles.brandName}>
            PropLookup<span className={styles.brandDot}>.</span>
          </span>
        </div>
        <p className={`${styles.status} mono`}>
          <span className={styles.statusDot} aria-hidden="true" />
          Offline
        </p>
      </header>

      <main className={styles.body} aria-labelledby="maintenance-heading">
        <div>
          <p className="hero-eyebrow">Site status</p>
          <h1 id="maintenance-heading" className={styles.title}>
            We&apos;re temporarily <span className={styles.accent}>down.</span>
          </h1>
          <p className={styles.lede}>
            PropLookup is offline for now, so property search is not available.
            We will be back soon. Thank you for your patience.
          </p>
        </div>

        <section className={styles.notice} aria-labelledby="maintenance-notice-heading">
          <h2 id="maintenance-notice-heading" className={styles.noticeTitle}>
            What to expect
          </h2>
          <dl className={styles.rows}>
            <dt className="mono">Website</dt>
            <dd className={styles.down}>Temporarily down</dd>
            <dt className="mono">Property search</dt>
            <dd>Paused</dd>
            <dt className="mono">Return</dt>
            <dd>Back soon</dd>
          </dl>
        </section>
      </main>

      <footer className={styles.foot}>
        <span>PropLookup. Not affiliated with any government agency.</span>
        <span className="mono">Independent property data</span>
      </footer>
    </div>
  );
}
