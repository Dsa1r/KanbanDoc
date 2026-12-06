import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CompassIcon } from './Icons.jsx';
import './Footer.css';

const CONTACT_EMAIL = 'devcompass.support@gmail.com';
const X_HANDLE = 'Devcompass_App';
const X_URL = `https://x.com/${X_HANDLE}`;
const GITHUB_URL = 'https://github.com/Dsa1r/KanbanDoc';
const SUGGESTIONS_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Suggestion / Complaint')}`;

const PRODUCT = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/dashboard' },
  { label: 'Roadmap', to: '/roadmap' },
  { label: 'Getting started', to: '/getting-started' },
];

const TEAM = [
  { name: 'Reema Alshahrani', url: 'https://www.linkedin.com/in/reema-alshahrani-56993236a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app' },
  { name: 'Dana Alqwaifel', url: 'https://www.linkedin.com/in/dana-alqwaifel-b0b508268?utm_source=share_via&utm_content=profile&utm_medium=member_ios' },
  { name: 'Noura Alosaimi', url: 'https://www.linkedin.com/in/dana-alqwaifel-b0b508268?utm_source=share_via&utm_content=profile&utm_medium=member_ios' },

];

function scrollToTop() {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, left: 0, behavior: reduce ? 'auto' : 'smooth' });
}

function XIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

const SOCIALS = [
  { label: 'X', url: X_URL, Icon: XIcon },
  { label: 'GitHub', url: GITHUB_URL, Icon: GitHubIcon },
];

function SocialLink({ label, url, Icon }) {
  if (!url) {
    return (
      <span
        className="site-footer__social site-footer__social--soon"
        title={`${label} coming soon`}
        aria-label={`${label} coming soon`}
      >
        <Icon />
      </span>
    );
  }

  return (
    <a
      className="site-footer__social"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
    >
      <Icon />
    </a>
  );
}

function FooterLink({ label, to, href }) {
  const { pathname } = useLocation();

  if (href) {
    return (
      <a className="site-footer__link" href={href}>
        {label}
      </a>
    );
  }

  if (to) {
    // Already on this page (e.g. scrolled down on Getting started): the route
    // does not change, so scroll back to the top ourselves.
    const handleClick = (event) => {
      if (pathname === to) {
        event.preventDefault();
        scrollToTop();
      }
    };

    return (
      <Link className="site-footer__link" to={to} onClick={handleClick}>
        {label}
      </Link>
    );
  }

  return (
    <span className="site-footer__link site-footer__link--soon" title="Coming soon">
      {label}
    </span>
  );
}

function Credit() {
  const team = TEAM.filter((m) => m.name);
  if (team.length === 0) return null;

  return (
    <p className="site-footer__credit">
      Built with care by{' '}
      {team.map((m, i) => (
        <Fragment key={m.name}>
          {i > 0 && (i === team.length - 1 ? ' and ' : ', ')}
          {m.url ? (
            <a href={m.url} target="_blank" rel="noopener noreferrer" title={`${m.name} on LinkedIn`}>
              <LinkedInIcon />
              {m.name}
            </a>
          ) : (
            <strong>{m.name}</strong>
          )}
        </Fragment>
      ))}
    </p>
  );
}

export default function Footer() {
  const [contactOpen, setContactOpen] = useState(false);
  const contactRef = useRef(null);
  const { pathname } = useLocation();

  function handleLogoClick(event) {
    if (pathname === '/') {
      event.preventDefault();
      scrollToTop();
    }
  }

  useEffect(() => {
    if (!contactOpen) return undefined;

    function handleClickOutside(event) {
      if (contactRef.current && !contactRef.current.contains(event.target)) {
        setContactOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') setContactOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [contactOpen]);

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo-link" aria-label="DevCompass home" onClick={handleLogoClick}>
            <span className="site-footer__logo">
              <CompassIcon />
            </span>
            <span className="site-footer__name">DevCompass</span>
          </Link>
          <p className="site-footer__built">DevCompass helps junior developers organize their projects, manage tasks, and track their progress, all in one simple workspace.</p>
        </div>

        <nav className="site-footer__column" aria-label="Product">
          <p className="site-footer__heading">Product</p>
          {PRODUCT.map((link) => (
            <FooterLink key={link.label} {...link} />
          ))}
        </nav>

        <div className="site-footer__column">
          <p className="site-footer__heading">Support &amp; help</p>
          <FooterLink label="FAQ" to="/faq" />
          <div className="site-footer__contact" ref={contactRef}>
            <button
              type="button"
              className="site-footer__link site-footer__link--button"
              aria-expanded={contactOpen}
              aria-controls="footer-contact"
              onClick={() => setContactOpen((open) => !open)}
            >
              Contact us
            </button>

            {contactOpen && (
              <div id="footer-contact" className="site-footer__popover" role="dialog" aria-label="Contact us">
                <p className="site-footer__popover-title">Contact us</p>
                <p className="site-footer__popover-text">We usually reply within 2 days.</p>
                <a className="site-footer__popover-item" href={`mailto:${CONTACT_EMAIL}`}>
                  <MailIcon />
                  {CONTACT_EMAIL}
                </a>
                <a
                  className="site-footer__popover-item"
                  href={X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <XIcon />
                  @{X_HANDLE}
                </a>
              </div>
            )}
          </div>
          <FooterLink label="Suggestions & complaints" href={SUGGESTIONS_URL} />
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="site-footer__bottom-left">
          <p className="site-footer__copy">
            © {new Date().getFullYear()} DevCompass. All rights reserved.
          </p>
          <Credit />
        </div>
        <div className="site-footer__socials">
          {SOCIALS.map((social) => (
            <SocialLink key={social.label} {...social} />
          ))}
        </div>
      </div>
    </footer>
  );
}
