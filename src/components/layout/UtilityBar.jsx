import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../../data/ministryData';

export default function UtilityBar() {
  return (
    <div className="bg-primary text-on-primary">
      <div className="max-w-7xl mx-auto px-page-margin h-10 flex items-center justify-between text-body-sm">
        <div className="flex items-center gap-gutter-md">
          <span className="inline-flex items-center gap-gutter-xs">
            <span className="material-symbols-outlined text-title-md text-accent" aria-hidden="true">
              schedule
            </span>
            <span>Sunday Worship · 9:00 AM at Beracah Prayer House</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-gutter-lg">
          <Link to="/media" className="hover:underline inline-flex items-center gap-gutter-xs">
            <span className="material-symbols-outlined text-title-md text-accent" aria-hidden="true">
              play_circle
            </span>
            <span>Watch Sermons</span>
          </Link>
          <Link to="/contact" className="hover:underline inline-flex items-center gap-gutter-xs">
            <span className="material-symbols-outlined text-title-md text-accent" aria-hidden="true">
              call
            </span>
            <span>{CONTACT_INFO.phone}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
