import React, { lazy, type ComponentType } from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';

import './styles/tailwind.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
    throw new Error('Failed to find the root element');
}

const tree = (PortfolioApp: ComponentType, SoilcueApp?: ComponentType) => (
    <React.StrictMode>
        <App PortfolioApp={PortfolioApp} SoilcueApp={SoilcueApp} />
    </React.StrictMode>
);
const render = (PortfolioApp: ComponentType) => ReactDOM.createRoot(rootElement).render(tree(PortfolioApp));

const loadPortfolio = () => import('./PortfolioApp');
if (rootElement.dataset.prerendered !== undefined) {
    // a Soilcue page, already drawn: hydrate with its chunk in hand, so that no fallback replaces it
    import('./soilcue/SoilcueApp').then(soilcue => ReactDOM.hydrateRoot(rootElement, tree(lazy(loadPortfolio), soilcue.default)));
} else if (location.pathname.startsWith('/soilcue')) {
    render(lazy(loadPortfolio));
} else {
    // fetched before the first render: a Suspense fallback would hold the page back 300 ms (React's throttle)
    loadPortfolio().then(portfolio => render(portfolio.default));
}
