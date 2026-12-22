import { useEffect, useLayoutEffect } from 'react';
import { Link, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';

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
    const type = useNavigationType();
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
        const previous = history.scrollRestoration;
        history.scrollRestoration = 'manual';
        return () => { history.scrollRestoration = previous; };
    }, []);

    // Reload, back and forward keep the place; a followed link starts at the top (or its anchor).
    // The browser cannot do it: it restores before this lazy page has its height.
    useEffect(() => {
        const saved: number | undefined = type === 'POP' ? history.state?.scY : undefined;
        const target = hash ? document.getElementById(hash.slice(1)) : null;
        if (saved !== undefined) window.scrollTo({ top: saved, behavior: 'instant' });
        else if (target) target.scrollIntoView();
        else window.scrollTo({ top: 0, behavior: 'instant' });

        // kept in the history entry itself; debounced because browsers limit replaceState
        let timer = 0;
        const save = () => {
            clearTimeout(timer);
            history.replaceState({ ...history.state, scY: window.scrollY }, '');
        };
        const later = () => {
            clearTimeout(timer);
            timer = window.setTimeout(save, 150);
        };
        window.addEventListener('scroll', later, { passive: true });
        window.addEventListener('pagehide', save);
        document.addEventListener('click', save, true); // before a link leaves this entry
        return () => {
            clearTimeout(timer);
            window.removeEventListener('scroll', later);
            window.removeEventListener('pagehide', save);
            document.removeEventListener('click', save, true);
        };
    }, [key, hash, type]);

    return (
        <div className="sc">
            <a className="sc-skip" href="#sc-main">{t.skip}</a>

            <header className="sc-header">
                <div className="sc-nav sc-load">
                    <Link className="sc-brand" to="/soilcue">
                        <span className="sc-mark" aria-hidden="true"><Sprout /></span>
                        Soilcue
                    </Link>
                    <nav aria-label={t.navLabel}>
                        <Link to="/soilcue#why">{t.nav.why}</Link>
                        <Link to="/soilcue#questions">{t.nav.questions}</Link>
                    </nav>
                    <button type="button" className="sc-lang" lang={t.switchLang} onClick={() => setLang(lang === 'en' ? 'it' : 'en')}>
                        {t.switchTo}
                    </button>
                </div>
            </header>

            <main id="sc-main" tabIndex={-1}>
                <Routes>
                    <Route index element={<Landing t={t} lang={lang} mail={mail} />} />
                    <Route path="privacy" element={<Privacy t={t} mail={mail} />} />
                    <Route path="*" element={<Landing t={t} lang={lang} mail={mail} />} />
                </Routes>
            </main>

            <footer className="sc-footer">
                <p className="sc-footer-name">Soilcue</p>
                <p className="sc-footer-links">
                    <Link to="/soilcue/privacy">{t.footer.privacy}</Link>
                    <a href={mail}>{t.footer.contact}</a>
                </p>
                <p className="sc-footer-note">{t.footer.note}</p>
                {/* Apple's credit lines, in English: no official translation found */}
                <p className="sc-footer-legal" lang="en">
                    Apple, the Apple logo and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries.
                    App Store is a service mark of Apple Inc., registered in the U.S. and other countries.
                </p>
            </footer>
        </div>
    );
}
