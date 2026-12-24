import React, { useEffect, useState } from 'react';
import type { Lang } from './useLang';
import { LangContext } from './useLang';

/** Picks and remembers the language. The portfolio's words come with its own chunk (TranslationsProvider). */
export const LangProvider: React.FC<{ children: React.ReactNode; initial?: Lang }> = ({ children, initial }) => {
    const [lang, setLangState] = useState<Lang>(() => {
        if (initial) return initial; // the build-time render, where there is no browser
        // blocked storage must not take the page down
        let stored: string | null = null;
        try { stored = localStorage.getItem('lang'); } catch { /* as if never chosen */ }
        if (stored === 'en' || stored === 'it') return stored;
        return navigator.language.startsWith('it') ? 'it' : 'en';
    });

    const setLang = (l: Lang) => {
        setLangState(l);
        try { localStorage.setItem('lang', l); } catch { /* not remembered */ }
    };

    useEffect(() => {
        document.documentElement.setAttribute('lang', lang);
    }, [lang]);

    return (
        <LangContext.Provider value={{ lang, setLang, t: key => key }}>
            {children}
        </LangContext.Provider>
    );
};
