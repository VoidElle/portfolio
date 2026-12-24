import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';

import { SITE } from '../data/site';
import { useLang } from '../context/useLang';
import { COPY } from './content';
import Landing from './Landing';
import Doc from './Doc';
import AppIcon from './icons/app_icon.svg?react';
import './soilcue.css';

declare global {
    // set by the script after #root in a prerendered page (boot.html)
    interface Window {
        /** The first load, until its place is settled. */
        scFirst?: { moved: boolean; key?: string };
        scLive?: () => void;
    }
}

/** Font and hero images, or 1.5 s, whichever comes first. */
const assetsReady = () => Promise.race([
    Promise.allSettled([
        document.fonts.load('500 1em Gabarito'),
        // lazy ones may be hidden at this width and never load
        ...[...document.querySelectorAll<HTMLImageElement>('.sc-hero img:not([loading="lazy"])')].map(img => img.decode()),
    ]),
    new Promise(resolve => setTimeout(resolve, 1500)),
]);

/** Everything under /soilcue: own nav, footer and always-light colours, outside RootLayout. */
export default function SoilcueApp() {
    const { lang, setLang } = useLang();
    const { key, hash, pathname } = useLocation();
    const type = useNavigationType();
    const t = COPY[lang];
    const mail = `mailto:${SITE.email}`;

    // the landing opens on the green hero: browser bar and overscroll follow it
    const home = !/^\/soilcue\/(privacy|accessibility)\/?$/.test(pathname);
    useLayoutEffect(() => {
        const root = document.documentElement;
        const meta = document.querySelector('meta[name="theme-color"]');
        const previous = meta?.getAttribute('content');
        root.classList.add('sc-page');
        root.classList.toggle('sc-home', home);
        meta?.setAttribute('content', getComputedStyle(root).getPropertyValue(home ? '--sc-fern' : '--sc-paper').trim());
        return () => {
            root.classList.remove('sc-page', 'sc-home');
            if (previous) meta?.setAttribute('content', previous);
        };
    }, [home]);

    // description and share tags follow the language; the titles are set by each page
    useEffect(() => {
        const page = pathname.replace(/\/$/, '').split('/').pop();
        const [title, description] = page === 'privacy' ? [t.privacy.documentTitle, t.meta.privacyDescription]
            : page === 'accessibility' ? [t.accessibility.documentTitle, t.meta.accessibilityDescription]
                : [t.title, t.meta.description];
        const restore = Object.entries({
            description,
            'og:title': title, 'og:description': description, 'og:locale': t.meta.locale, 'og:image:alt': t.meta.imageAlt,
            'twitter:title': title, 'twitter:description': description, 'twitter:image:alt': t.meta.imageAlt,
        }).map(([name, value]) => {
            const tag = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
            const previous = tag?.getAttribute('content');
            tag?.setAttribute('content', value);
            return () => { if (previous != null) tag?.setAttribute('content', previous); };
        });
        return () => restore.forEach(undo => undo());
    }, [t, pathname]);

    // hydrated: the buttons answer, and do what was pressed while they did not
    useEffect(() => window.scLive?.(), []);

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
        // A prerendered page is already in place when this runs (at the top, at its anchor, or restored
        // by boot.html), and may have been scrolled since: then it is left alone.
        const first = window.scFirst;
        if (first) first.key ??= key;
        const initial = first?.key === key ? first : undefined;
        if (first && !initial) window.scFirst = undefined;
        const place = () => {
            if (initial?.moved) return;
            if (saved !== undefined) window.scrollTo({ top: saved, behavior: 'instant' });
            else if (target) target.scrollIntoView({ behavior: initial ? 'instant' : 'auto' });
            else if (!initial) window.scrollTo({ top: 0, behavior: 'instant' });
        };
        place();
        // first load: place again once the font has set the heights
        let left = false;
        if (initial) {
            assetsReady().then(() => {
                if (left) return;
                place();
                window.scFirst = undefined;
            });
        }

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
            left = true;
            clearTimeout(timer);
            window.removeEventListener('scroll', later);
            window.removeEventListener('pagehide', save);
            document.removeEventListener('click', save, true);
        };
    }, [key, hash, type]);

    // A followed link takes the keyboard with it: to its section, or to the new page. Never on first load.
    const page = useRef(pathname);
    useEffect(() => {
        const turned = page.current !== pathname;
        page.current = pathname;
        const section = hash && type !== 'POP' ? document.getElementById(hash.slice(1)) : null;
        const goal = section ?? (turned ? document.getElementById('sc-main') : null);
        if (!goal || goal.contains(document.activeElement)) return;
        goal.tabIndex = -1;
        goal.focus({ preventScroll: true });
    }, [key, hash, type, pathname]);

    return (
        <div className="sc">
            <a className="sc-skip" href="#sc-main">{t.skip}</a>

            <header className="sc-header">
                <div className="sc-nav sc-load">
                    <Link className="sc-brand" to="/soilcue">
                        <span className="sc-mark" aria-hidden="true"><AppIcon /></span>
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
                    <Route index element={<Landing t={t} lang={lang} />} />
                    <Route path="privacy" element={<Doc key="privacy" page={t.privacy} mail={mail} back={t.back} />} />
                    <Route path="accessibility" element={<Doc key="accessibility" page={t.accessibility} mail={mail} back={t.back} />} />
                    <Route path="*" element={<Landing t={t} lang={lang} />} />
                </Routes>
            </main>

            <footer className="sc-footer">
                <p className="sc-footer-name">Soilcue</p>
                <p className="sc-footer-links">
                    <Link to="/soilcue/privacy">{t.footer.privacy}</Link>
                    <Link to="/soilcue/accessibility">{t.footer.accessibility}</Link>
                    <a href={mail}>{t.footer.contact}</a>
                </p>
                <p className="sc-footer-note">{t.footer.note}</p>
                <p className="sc-footer-legal">{t.legal}</p>
            </footer>
        </div>
    );
}
