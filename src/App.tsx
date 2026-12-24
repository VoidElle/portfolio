import { lazy, Suspense, type ComponentType } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { LangProvider } from "./context/LangContext";

const LazySoilcueApp = lazy(() => import("./soilcue/SoilcueApp"));

type Pages = { PortfolioApp: ComponentType; SoilcueApp?: ComponentType };

/** Shared with the build-time render (soilcue/prerender.tsx): hydration needs the same tree. */
export function AppRoutes({ PortfolioApp, SoilcueApp = LazySoilcueApp }: Pages) {
    return (
        <Routes>
            <Route path="*" element={<Suspense><PortfolioApp /></Suspense>} />
            <Route path="soilcue/*" element={<Suspense><SoilcueApp /></Suspense>} />
        </Routes>
    );
}

function App(pages: Pages) {
    return (
        <LangProvider>
            <BrowserRouter>
                <AppRoutes {...pages} />
            </BrowserRouter>
        </LangProvider>
    );
}
export default App;
