import React, { lazy, type ComponentType } from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';

import './styles/tailwind.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
    throw new Error('Failed to find the root element');
}

const root = ReactDOM.createRoot(rootElement);
const render = (PortfolioApp: ComponentType) => root.render(
    <React.StrictMode>
        <App PortfolioApp={PortfolioApp} />
    </React.StrictMode>
);

const loadPortfolio = () => import('./PortfolioApp');
if (location.pathname.startsWith('/soilcue')) {
    render(lazy(loadPortfolio));
} else {
    // fetched before the first render: a Suspense fallback would hold the page back 300 ms (React's throttle)
    loadPortfolio().then(portfolio => render(portfolio.default));
}
