import { useEffect, useLayoutEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';

import { SITE } from '../data/site';
import { useLang } from '../context/useLang';
import { COPY } from './content';
import Landing from './Landing';
import Privacy from './Privacy';
import Sprout from './icons/sprout.svg?react';
import './soilcue.css';

/** Everything under /soilcue: own nav, footer and always-light colours, outside RootLayout. */
export default function SoilcueApp() {
    const { lang, setLang } = useLang();
    const { key, hash } = useLocation();
    const t = COPY[lang];
    const mail = `mailto:${SITE.email}`;

    useLayoutEffect(() => {
        const root = document.documentElement;
        const meta = document.querySelector('meta[name="theme-color"]');
        const previous = meta?.getAttribute('content');
        root.classList.add('sc-page');
        meta?.setAttribute('content', getComputedStyle(root).getPropertyValue('--sc-paper').trim());
        return () => {
            root.classList.remove('sc-page');
            if (previous) meta?.setAttribute('content', previous);
        };
    }, []);

    useEffect(() => {
        const target = hash ? document.getElementById(hash.slice(1)) : null;
        if (target) target.scrollIntoView();
        else window.scrollTo({ top: 0, behavior: 'instant' });
    }, [key, hash]);

    return (
        <div className="sc">
            <a className="sc-skip" href="#sc-main">{t.skip}</a>

            <header className="sc-header">
                <div className="sc-nav">
                    <Link className="sc-brand" to="/soilcue">
                        <span className="sc-mark" aria-hidden="true"><Sprout /></span>
                        Soilcue
                    </Link>
                    <nav aria-label={t.navLabel}>
                        <Link to="/soilcue#why">{t.nav.why}</Link>
                        <Link to="/soilcue#accessibility">{t.nav.accessibility}</Link>
                        <Link to="/soilcue#questions">{t.nav.questions}</Link>
                    </nav>
                    <button type="button" className="sc-lang" lang={t.switchLang} onClick={() => setLang(lang === 'en' ? 'it' : 'en')}>
                        {t.switchTo}
                    </button>
                </div>
            </header>

            <main id="sc-main" tabIndex={-1}>
                <Routes>
                    <Route index element={<Landing t={t} mail={mail} />} />
                    <Route path="privacy" element={<Privacy t={t} mail={mail} />} />
                    <Route path="*" element={<Landing t={t} mail={mail} />} />
                </Routes>
            </main>

            <footer className="sc-footer">
                <p className="sc-footer-name">Soilcue</p>
                <p className="sc-footer-links">
                    <Link to="/soilcue/privacy">{t.footer.privacy}</Link>
                    <a href={mail}>{t.footer.contact}</a>
                </p>
                <p className="sc-footer-note">{t.footer.note}</p>
            </footer>
        </div>
    );
}
