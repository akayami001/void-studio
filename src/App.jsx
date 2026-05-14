import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import Home from "./pages/Home";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import Cursor from "./components/Layout/Cursor";
import Navbar from "./components/Layout/Navbar";
import "./index.css";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Cursor />
        <Navbar />
        <Suspense
          fallback={
            <div className="fixed inset-0 bg-[#0a0a0a] flex items-center justify-center">
              <div className="text-white/30 text-xs tracking-[0.4em] uppercase">
                Loading
              </div>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
