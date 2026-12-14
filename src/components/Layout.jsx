import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigationType } from "react-router-dom";
import Icon, { SERVICE_ICONS } from "@/components/Icons";
import { FIRM } from "@/content/site";
import { SERVICES, SERVICE_ORDER, serviceBySlug } from "@/content/services";

const ordered = SERVICE_ORDER.map((s) => serviceBySlug[s]);

export function BookButton({ className = "btn btn-primary", label = FIRM.bookingLabel }) {
  return (
    <a className={className} href={FIRM.bookingUrl} target="_blank" rel="noopener noreferrer">
      <Icon name="calendar" />
      {label}
    </a>
  );
}

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Grandeur Advisors home">
      <img src="/images/Grandeur-Advisors-Logo.png" alt="" width="52" height="52" />
      <span>
        Grandeur Advisors
        <small>Accounting · Bookkeeping · Reporting</small>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    setSvcOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container nav">
        <Brand />
        <ul className="nav-links">
          <li className="has-menu">
            <NavLink to="/services/" className={({ isActive }) => (isActive ? "active" : "")}>
              Services <Icon name="chevron" width="16" height="16" />
            </NavLink>
            <div className="menu">
              {ordered.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}/`}>
                  <span className="mi">
                    <Icon name={SERVICE_ICONS[s.slug]} />
                  </span>
                  <span>
                    <b>{s.name}</b>
                    <span>{s.short}</span>
                  </span>
                </Link>
              ))}
              <Link to="/services/" className="all">
                View all services <Icon name="arrow" width="16" height="16" />
              </Link>
            </div>
          </li>
          <li>
            <NavLink to="/about-us/" className={({ isActive }) => (isActive ? "active" : "")}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact-us/" className={({ isActive }) => (isActive ? "active" : "")}>
              Contact
            </NavLink>
          </li>
        </ul>
        <div className="nav-cta">
          <BookButton label="Book a free consultation" />
        </div>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      <nav id="mobile-nav" className={`mobile-nav container${open ? " open" : ""}`} aria-label="Mobile">
        <button
          type="button"
          className={`sub-toggle${svcOpen ? " on" : ""}`}
          aria-expanded={svcOpen}
          aria-controls="mobile-services"
          onClick={() => setSvcOpen((o) => !o)}
        >
          Services <Icon name="chevron" width="18" height="18" />
        </button>
        <div id="mobile-services" className="sub" hidden={!svcOpen}>
          <Link to="/services/">All services</Link>
          {ordered.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}/`}>
              {s.name}
            </Link>
          ))}
        </div>
        <Link to="/about-us/">About</Link>
        <Link to="/contact-us/">Contact</Link>
        <BookButton />
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>
              CA-led outsourced accounting for growing businesses across North America, Europe, Australia and Asia. Bookkeeping, AP and AR,
              month-end close, reporting and NetSuite.
            </p>
            <div className="socials">
              <a href={FIRM.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Grandeur Advisors on LinkedIn">
                <Icon name="linkedin" />
              </a>
              <a href={FIRM.instagram} target="_blank" rel="noopener noreferrer" aria-label="Grandeur Advisors on Instagram">
                <Icon name="instagram" />
              </a>
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {ordered.slice(0, 5).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}/`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>More services</h4>
            <ul>
              {ordered.slice(5).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}/`}>{s.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/services/">All services</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>
              </li>
              <li>
                <a href={`tel:${FIRM.phone}`}>{FIRM.phone}</a>
              </li>
              <li>
                <a href={FIRM.founderLinkedin} target="_blank" rel="noopener noreferrer">
                  Yash Bhutada on LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {FIRM.legalName}. All rights reserved.</span>
          <span>Serving clients in the USA, UK, Europe and Australia.</span>
        </div>
        <div className="wordmark" aria-hidden="true">
          Grandeur
        </div>
      </div>
    </footer>
  );
}

// Every link opens the new page at the top. The site changes pages without
// a full reload, so without this the browser keeps the old scroll position.
// Back/forward buttons are left alone so visitors return to where they were,
// and links to a section (e.g. "#contact") jump to that section.
// The new page then fades gently into place (not on the very first load, so
// the first view stays instant for visitors and search engines).
function usePageChange(mainRef) {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const main = mainRef.current;
    if (main) {
      main.classList.remove("page-enter");
      void main.offsetWidth; // restart the animation
      main.classList.add("page-enter");
    }
    if (navType === "POP") return;
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, navType, mainRef]);
}

// Round "Back to top" button that appears once the visitor has scrolled down,
// and glides smoothly back to the top when clicked.
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <button
      type="button"
      className={`to-top${show ? " show" : ""}`}
      onClick={toTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <Icon name="arrowUp" />
    </button>
  );
}

export default function Layout({ children }) {
  const mainRef = useRef(null);
  usePageChange(mainRef);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={mainRef}>
        {children}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export { SERVICES };
