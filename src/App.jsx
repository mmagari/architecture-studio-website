import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Portfolio from "./pages/portfolio/PortfolioLanding";
import PortfolioCategory from "./pages/portfolio/PortfolioCategory";
import PortfolioProject from "./pages/portfolio/PortfolioProject";

import Contact from "./pages/Contact";
import useHreflang from "./hooks/useHreflang";
import useSchema from "./hooks/useSchema";

import OfferLanding from "./pages/Offer/OfferLanding";
import OfferPrivate from "./pages/Offer/OfferPrivate";
import OfferCommercial from "./pages/Offer/OfferCommercial";
import OfferVitrail from "./pages/Offer/OfferVitrail";


function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div className="page-transition" key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />

        <Route path="oferta">
          <Route index element={<OfferLanding />} />
          <Route path="prywatne" element={<OfferPrivate />} />
          <Route path="komercyjne" element={<OfferCommercial />} />
          <Route path="witraze" element={<OfferVitrail />} />
        </Route>

        <Route path="offer">
          <Route index element={<OfferLanding />} />
          <Route path="private" element={<OfferPrivate />} />
          <Route path="commercial" element={<OfferCommercial />} />
          <Route path="vitrail" element={<OfferVitrail />} />
        </Route>

        <Route path="portfolio">
          <Route index element={<Portfolio />} />
          <Route path=":category" element={<PortfolioCategory />} />
          <Route path=":category/:project" element={<PortfolioProject />} />
        </Route>

        <Route path="kontakt" element={<Contact />} />
        <Route path="contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default function App() {
  useHreflang();
  useSchema();

  return (
    <>
      <ScrollToTop />
      <Header />

      <main>
        <AnimatedRoutes />
      </main>

      <Footer />
    </>
  );
}
