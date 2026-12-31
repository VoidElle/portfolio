import { Route, Routes } from "react-router-dom";

import RootLayout from "./components/RootLayout";
import Home from "./pages/Home";
import CaseStudy from "./pages/CaseStudy";
import Projects from "./pages/Projects";
import { TranslationsProvider } from "./context/TranslationsProvider";

/** The portfolio's routes and words. */
export default function PortfolioApp() {
    return (
        <TranslationsProvider>
            <Routes>
                <Route element={<RootLayout />}>
                    <Route index element={<Home />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="projects/:slug" element={<CaseStudy />} />
                </Route>
            </Routes>
        </TranslationsProvider>
    );
}
