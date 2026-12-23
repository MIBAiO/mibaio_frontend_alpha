import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { servicesEnabled } from "../http/serviceConfig";
import { copyrightYear } from "./siteInfo";
import prefetchContact from "./prefetchContact";
import "./showcase.css";

const logo = "/images/logo-default-96x32.png";
const ShopNavigation = lazy(() => import("./ShopNavigation"));

export default function SiteFrame({ children }) {
  const { pathname, hash } = useLocation();
  const [language, setLanguage] = useState("en");
  const [translationError, setTranslationError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOutside = (event) => {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [menuOpen]);

  async function pickLanguage(event) {
    const nextLanguage = event.target.value;
    setTranslationError(false);
    const { changeSiteLanguage } = await import("../legacyAssets");
    if (await changeSiteLanguage(nextLanguage)) setLanguage(nextLanguage);
    else setTranslationError(true);
  }

  return (
    <div className="showcase">
      <a className="showcase-skip" href="#showcase-main">Skip to content</a>
      <header className="showcase-header" ref={header} onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <div className="showcase-container showcase-header-inner">
          <Link className="showcase-brand" to="/" aria-label="MIBAiO home">
            <img src={logo} alt="MIBAiO" width="96" height="32" />
          </Link>
          <button
            className="showcase-menu-button"
            type="button"
            ref={menuButton}
            aria-controls="showcase-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>Menu</span><span className="showcase-menu-icon" aria-hidden="true" />
          </button>
          <div
            className="showcase-header-links"
            id="showcase-navigation"
            data-open={menuOpen}
            onClick={(event) => { if (event.target.closest("a")) setMenuOpen(false); }}
          >
            <nav aria-label="Main navigation">
              <Link to="/#room-demo" aria-current={pathname === "/" && hash === "#room-demo" ? "location" : undefined}>The demo</Link>
              <Link to="/#products" aria-current={pathname === "/" && hash === "#products" ? "location" : undefined}>Products</Link>
              <Link to="/contact_us" aria-current={pathname.toLowerCase() === "/contact_us" ? "page" : undefined} onPointerEnter={prefetchContact} onFocus={prefetchContact}>Contact</Link>
            </nav>
            {servicesEnabled ? (
              <Suspense fallback={null}><ShopNavigation /></Suspense>
            ) : (
              <Link className="showcase-header-cta" to="/#products">
                Find your kit <span aria-hidden="true">↗</span>
              </Link>
            )}
          </div>
        </div>
      </header>
      <main id="showcase-main" tabIndex={-1}>{children}</main>
      <div id="google_translate_element" hidden />
      <footer className="showcase-footer">
        <div className="showcase-container">
          <div className="showcase-footer-main">
            <Link className="showcase-brand" to="/" aria-label="MIBAiO home">
              <img src={logo} alt="MIBAiO" width="96" height="32" />
            </Link>
            <nav aria-label="Footer navigation">
              <Link to="/about_us">About</Link>

              <Link to="/careers">Careers</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/contact_us">Contact</Link>
              <a href="/MIBAiO%20Brochure.pdf">Brochure <span aria-hidden="true">↗</span></a>
            </nav>
          </div>
          <div className="showcase-footer-legal">
            <span>© {copyrightYear} MIBAiO</span>
            <Link to="/privacyPolicy">Privacy Policy</Link>
            <Link to="/privacyPolicyApp">App Privacy Policy</Link>
            <Link to="/returnnrefund">Returns and Refunds</Link>
            <a href="https://www.instagram.com/mibaio.in/">Instagram</a>
            <a href="https://www.facebook.com/mibaio.in">Facebook</a>
            <label className="showcase-language notranslate">
              Language
              <select value={language} onChange={pickLanguage}>
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="mr">मराठी</option>
              </select>
            </label>
            {translationError && <span role="status">Translation unavailable</span>}
          </div>
        </div>
      </footer>
    </div>
  );
}
