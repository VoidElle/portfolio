import React, { useEffect, useState } from 'react';
import en from '../assets/lang/en.json';
import type { Lang, Translations } from './useLang';
import { LangContext, useLang } from './useLang';

const translations: Partial<Record<Lang, Translations>> = { en };

async function loadLang(lang: Lang): Promise<Translations> {
    if (translations[lang]) return translations[lang]!;
    // Only non-default languages need dynamic loading; 'en' is already bundled
    if (lang === 'it') {
        const mod = await import('../assets/lang/it.json');
        translations['it'] = mod.default as Translations;
    }
    return translations[lang]!;
}

/** Adds `t()` to the language picked by LangProvider, and switches only once the words are here. */
export const TranslationsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { lang, setLang: pickLang } = useLang();
    const [loadedLang, setLoadedLang] = useState<Lang>('en');

    // Eagerly preload the initial language (may differ from 'en')
    useEffect(() => {
        loadLang(lang).then(() => setLoadedLang(lang));
    }, []);

    const setLang = (l: Lang) => {
        loadLang(l).then(() => {
            pickLang(l);
            setLoadedLang(l);
        });
    };

    const t = (key: string): any => {
        const activeLang = translations[lang] ?? translations[loadedLang] ?? translations['en']!;
        const keys = key.split('.');
        let val: any = activeLang;
        for (const k of keys) {
            if (val == null) return key;
            val = val[k];
        }
        return val ?? key;
    };

    return (
        <LangContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LangContext.Provider>
    );
};
