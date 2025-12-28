
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import Artists from "./Artists";
import Trending from "./Trending";
import Hero from "./Hero";
import Pricing from "./Pricing";
import Contact from "./Contact";
import BitcoinArtwork from "./BitcoinArtwork";
import About from "./About";
import Store from "./Store";

function Home() {
  return (
    <>
      <Hero />
      <BitcoinArtwork />
      <Trending />
      <Artists />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/store" element={<Store />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
