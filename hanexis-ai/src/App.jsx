import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./Pages/Home";
import Solutions from "./Pages/Solutions";
import Industries from "./Pages/Industries";
import Pricing from "./Pages/Pricing";
import Docs from "./Pages/Docs";
import Features from "./Pages/Features";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import BookDemo from "./Pages/BookDemo";
import ExplorePlatform from "./Pages/ExplorePlatform";

const App = () => {

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  return (
    <BrowserRouter>

      <ScrollToTop />

      <div className="bg-black min-h-screen text-white">

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/book-demo" element={<BookDemo />} />
          <Route
            path="/explore-platform"
            element={<ExplorePlatform />}
          />
        </Routes>

        <Footer />

      </div>

    </BrowserRouter>
  );
};

export default App;