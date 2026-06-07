
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import CartDrawer from './composants/CartDrawer.jsx';
import SocialWidget from './composants/SocialWidget.jsx';
import PageTransition from './composants/PageTransition.jsx';
import Navigation from './composants/nav.jsx';
import ScrollToTop from './composants/scrolltop.jsx';
import Footer from './composants/footer.jsx';
import CookieBanner from './composants/CookieBanner.jsx';

import Home from './pages/home.jsx';
import CatalogPage from './pages/catalogue.jsx';
import B2b from './pages/b2b.jsx';
import Apropos from './pages/apropos.jsx';
import Contact from './pages/contact.jsx';
import Builder from './pages/BikeBuilder.jsx';
import PPage from './pages/ProductPage.jsx';
import MentionsLegales from './pages/mentions.jsx';
import Confidentialite from './pages/confidentialite.jsx';
import CGV from './pages/CGV.jsx';
import Cookies from './pages/cookies.jsx';
import NotFound from './pages/404.jsx';

export default function App() {
  return (
    <Router>
      <CartProvider>
        <div className="app-shell min-h-screen font-sans overflow-x-hidden text-white antialiased">
          <ScrollToTop />
          <PageTransition />
          <Navigation />
          <CartDrawer />
          <SocialWidget />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogue" element={<CatalogPage />} />
            <Route path="/b2b" element={<B2b />} />
            <Route path="/a-propos" element={<Apropos />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/product/:id" element={<PPage />} />
            <Route path="/legal/mentions" element={<MentionsLegales />} />
            <Route path="/legal/confidentialite" element={<Confidentialite />} />
            <Route path="/legal/cgv" element={<CGV />} />
            <Route path="/legal/cookies" element={<Cookies />} />
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />
          <CookieBanner />
        </div>
      </CartProvider>
    </Router>
  );
}
