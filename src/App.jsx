import {
  BrowserRouter as Router,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import fullLogo from "./assets/logo_full.png";
import NavBar from "./components/NavBar";
import Home from "./components/Home";
import Services from "./components/Services/Services";
import Works from "./components/Works/Works";
import Contact from "./components/Contact/Contact";
import NotFound from "./components/NotFound";
import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="wordmark footer-wordmark" to="/" aria-label="ArchiDesigns home">
          <img
            className="footer-full-logo"
            src={fullLogo}
            alt="ArchiDesigns, Engineers & Architects"
          />
        </Link>
        <p className="footer-note">Thoughtful spaces, shaped by place.<br />Srinagar, Jammu &amp; Kashmir</p>
        <div className="footer-links">
          <Link to="/services">Services</Link>
          <Link to="/works">Selected work</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <a className="footer-email" href="mailto:info@archidesigns.co.in">
          Start a conversation <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ArchiDesigns</span>
        <span>Architecture · Engineering · Srinagar</span>
      </div>
    </footer>
  );
}

function App() {
  return (
    <Router basename="/">
      <ScrollToTop />
      <div className="site-shell">
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/works" element={<Works />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
