import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../../data/ministryData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary">
      <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded bg-surface-card text-primary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                church
              </span>
            </span>
            <span className="font-headline text-title-lg text-on-primary">Beracah Christian Ministry</span>
          </div>
          <p className="font-body text-body-sm text-surface-low max-w-xs">
            A Christ-centered church and prayer house committed to worship, Scripture, and community outreach.
          </p>
          <p className="font-mono text-mono-md text-accent pt-gutter-xs">Isaiah 40:31</p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-on-primary">Ministry</span>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-surface-low">
            <li>
              <Link to="/" className="hover:text-on-primary hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-on-primary hover:underline">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/ministries" className="hover:text-on-primary hover:underline">
                Our Ministries
              </Link>
            </li>
            <li>
              <Link to="/prayer-house" className="hover:text-on-primary hover:underline">
                Beracah Prayer House
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-on-primary">Gather &amp; Watch</span>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-surface-low">
            <li>
              <Link to="/events" className="hover:text-on-primary hover:underline">
                Events
              </Link>
            </li>
            <li>
              <Link to="/media" className="hover:text-on-primary hover:underline">
                Media
              </Link>
            </li>
            <li>
              <Link to="/missions" className="hover:text-on-primary hover:underline">
                Missions &amp; Outreach
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-on-primary">Connect &amp; Support</span>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-surface-low">
            <li>
              <Link to="/give" className="hover:text-on-primary hover:underline">
                Give / Support
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-on-primary hover:underline">
                Contact Us
              </Link>
            </li>
            <li className="pt-gutter-xs text-accent">{CONTACT_INFO.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-hover py-gutter-md">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-surface-low">
          <span>© {CURRENT_YEAR} Beracah Christian Ministry. All rights reserved.</span>
          <span>Beracah Prayer House</span>
        </div>
      </div>
    </footer>
  );
}
