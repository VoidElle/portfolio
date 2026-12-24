import { lazy, Suspense, type ComponentType } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { LangProvider } from "./context/LangContext";

const SoilcueApp = lazy(() => import("./soilcue/SoilcueApp"));

function AppInner({ PortfolioApp }: { PortfolioApp: ComponentType }) {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="*" element={<Suspense><PortfolioApp /></Suspense>} />
                <Route path="soilcue/*" element={<Suspense><SoilcueApp /></Suspense>} />
            </Routes>
        </BrowserRouter>
    );
}

function App({ PortfolioApp }: { PortfolioApp: ComponentType }) {
    return (
        <LangProvider>
            <AppInner PortfolioApp={PortfolioApp} />
        </LangProvider>
    );
}
export default App;
