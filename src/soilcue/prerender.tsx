// Build only (soilcueHtml in vite.config.js): the markup of each Soilcue page, for main.tsx to hydrate.
import { StrictMode, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';

import { AppRoutes } from '../App';
import { LangProvider } from '../context/LangContext';
import type { Lang } from '../context/useLang';
import SoilcueApp from './SoilcueApp';

const Never: ComponentType = () => null;

export const render = (path: string, lang: Lang) => renderToString(
    <StrictMode>
        <LangProvider initial={lang}>
            <StaticRouter location={path}>
                <AppRoutes PortfolioApp={Never} SoilcueApp={SoilcueApp} />
            </StaticRouter>
        </LangProvider>
    </StrictMode>
    // React adds preloads for the images; the browser finds the images themselves just as soon
).replace(/^(<link [^>]*>)+/, '');
