import { BrowserRouter } from "react-router-dom";

import { LangProvider } from "./context/LangContext";
import PortfolioApp from "./PortfolioApp";

function App() {
    return (
        <LangProvider>
            <BrowserRouter>
                <PortfolioApp />
            </BrowserRouter>
        </LangProvider>
    );
}
export default App;
