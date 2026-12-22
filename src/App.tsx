import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import RootLayout from "./components/RootLayout";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import Projects from "./pages/Projects";
import { LangProvider } from "./context/LangContext";

const SoilcueApp = lazy(() => import("./soilcue/SoilcueApp"));

function AppInner() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<RootLayout />}>
                    <Route index element={<Home />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="projects/:slug" element={<CaseStudy />} />
                </Route>
                <Route path="soilcue/*" element={<Suspense><SoilcueApp /></Suspense>} />
            </Routes>
        </BrowserRouter>
    );
}

function App() {
    return (
        <LangProvider>
            <AppInner />
        </LangProvider>
    );
}
export default App;
