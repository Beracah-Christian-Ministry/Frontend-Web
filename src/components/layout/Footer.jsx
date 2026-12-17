import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../../data/ministryData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary">
      <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <img
              src="/images/logo.jpg"
              alt="Beracah Christian Ministry logo"
              className="w-10 h-10 rounded object-contain bg-white p-0.5 shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-on-primary leading-tight">
                Beracah Christian Ministry
              </span>
              <span className="font-label text-label-sm text-accent">
                Rooted in Prayer. Equipped for Service.
              </span>
            </div>
          </div>
          <p className="font-body text-body-sm text-surface-low max-w-xs">
            A Christ-centered ministry committed to worship, Scripture, prayer, and community outreach.
          </p>
          <p className="font-mono text-mono-md text-accent pt-gutter-xs">Isaiah 40:31</p>
        </div>

        <div className="md:col-span-2 flex flex-col gap-gutter-sm">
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
              <Link to="/leadership" className="hover:text-on-primary hover:underline">
                Leadership
              </Link>
            </li>
            <li>
              <Link to="/statement-of-faith" className="hover:text-on-primary hover:underline">
                Statement of Faith
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-on-primary">Gather &amp; Watch</span>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-surface-low">
            <li>
              <Link to="/prayer-house" className="hover:text-on-primary hover:underline">
                Beracah Prayer House
              </Link>
            </li>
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
              <Link to="/prayer-request" className="hover:text-on-primary hover:underline">
                Prayer Request
              </Link>
            </li>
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
            <li className="pt-gutter-xs text-accent text-xs">{CONTACT_INFO.address}</li>
            <li className="flex items-center gap-gutter-md pt-gutter-xs">
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent hover:underline"
              >
                Facebook
              </a>
              <a
                href={CONTACT_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent hover:underline"
              >
                YouTube
              </a>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent hover:underline"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-hover py-gutter-md">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-surface-low">
          <span>© {CURRENT_YEAR} Beracah Christian Ministry. All rights reserved.</span>
          <div className="flex items-center gap-gutter-md">
            <Link to="/privacy-policy" className="hover:text-on-primary hover:underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-on-primary hover:underline">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
