import { useEffect, useRef, useState } from 'react';
import { DASHBOARD_URL } from '../data/portData';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Icon links on the left of the bar. The first one is the logo.
 * TODO: replace the '#' addresses with the live site's pages.
 */
const ICON_LINKS = [
  { labelKey: 'navHome', href: 'https://elgherbal.org', isLogo: true },
  { labelKey: 'navLanguage', href: '#', icon: '🌐' },
  { labelKey: 'navSearch', href: '#', icon: '🔍' },
  { labelKey: 'navDashboards', href: DASHBOARD_URL, icon: '📊' },
];

/** Entries of the "Sections" menu. Each `id` matches the id on that component's <section>. */
const PAGE_SECTIONS = [
  { id: 'harbour', titleKey: 'harbourTitle' },
  { id: 'yard', titleKey: 'yardTitle' },
  { id: 'stamps', titleKey: 'stampsTitle' },
  { id: 'passengers', titleKey: 'seatsTitle' },
];

/** The navy bar that stays at the top of the window while the page scrolls. */
export default function SiteHeader() {
  const { t } = useLanguage();

  return (
    <header className="site-header">
      <div className="wrap">
        <nav className="site-nav-icons">
          {ICON_LINKS.map((link) => (
            <a
              key={link.labelKey}
              href={link.href}
              className={link.isLogo ? 'site-nav-icon site-logo' : 'site-nav-icon'}
              aria-label={t[link.labelKey]}
              title={t[link.labelKey]}
            >
              {link.isLogo ? <LogoMark /> : <span aria-hidden="true">{link.icon}</span>}
            </a>
          ))}
        </nav>
        <SectionsMenu />
      </div>
    </header>
  );
}

/** "Sections ☰": a button that opens a list of links to the page's sections. */
function SectionsMenu() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // While open, close on Escape or on a click anywhere outside the menu.
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    const handlePointerDown = (event) => {
      if (!menuRef.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div className="sections-menu" ref={menuRef}>
      <button
        className="pill sections-button"
        type="button"
        aria-expanded={isOpen}
        aria-controls="sections-list"
        onClick={() => setIsOpen((open) => !open)}
      >
        {t.sections} <span aria-hidden="true">☰</span>
      </button>

      {isOpen && (
        <ul className="sections-list" id="sections-list">
          {PAGE_SECTIONS.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} onClick={() => setIsOpen(false)}>
                {t[section.titleKey]}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Stand-in for the site logo (small bar chart). Swap for the real logo image when available. */
function LogoMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 20.5h18" stroke="#14243a" strokeWidth="1.2" />
      <g fill="#14243a">
        <rect x="5" y="13" width="1.6" height="7" />
        <rect x="8" y="4" width="1.6" height="16" />
        <rect x="11" y="9" width="1.6" height="11" />
        <rect x="14" y="14" width="1.6" height="6" />
        <rect x="17" y="10" width="1.6" height="10" />
      </g>
    </svg>
  );
}
