import React, { useEffect, useState } from 'react';
import type { Lang } from './useLang';
import { LangContext } from './useLang';

/** Picks and remembers the language. The portfolio's words come with its own chunk (TranslationsProvider). */
export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [lang, setLangState] = useState<Lang>(() => {
        const stored = localStorage.getItem('lang');
        if (stored === 'en' || stored === 'it') return stored;
        return navigator.language.startsWith('it') ? 'it' : 'en';
    });

    const setLang = (l: Lang) => {
        setLangState(l);
        localStorage.setItem('lang', l);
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
