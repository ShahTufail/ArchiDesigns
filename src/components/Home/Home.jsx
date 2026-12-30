import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import services from "../../data.json";
import { studioAddress, studioDirectionsUrl } from "../../location";
import Portfolio from "../Portfolio";
import LocationMap from "../LocationMap";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Architecture &amp; engineering · Srinagar</p>
          <h1>
            A sense of <em>place.</em><br />
            A place to belong.
          </h1>
          <p className="hero-intro">
            Thoughtful architecture and enduring engineering, shaped by the
            landscapes and lives of Jammu &amp; Kashmir.
          </p>
          <div className="hero-actions">
            <Link className="button-light" to="/works">
              Explore selected work <ArrowUpRight size={16} />
            </Link>
            <Link className="button-outline" to="/contact">
              Begin a conversation
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img
            src={new URL("../../assets/work-gallery/bedroom-full.jpeg", import.meta.url).href}
            alt="A mountain home with a steep pitched roof in Kashmir"
            fetchPriority="high"
          />
          <div className="hero-sketch-card" aria-hidden="true">
            <svg viewBox="0 0 120 82" fill="none">
              <path d="M8 43 54 11l58 28-45 34L8 43Z" />
              <path d="M8 43v18l59 17V73m0 0V48M54 11v21m0 0 58 7M17 46l37-25 46 23-33 26" />
              <path d="m28 40 10-7v13l-10 7V40Zm47 17 12-8v12l-12 9V57ZM51 53l9-6v12l-9 6V53Z" />
              <path d="m6 70 62 10 48-35M18 27l37-26 61 31" />
            </svg>
            <span><strong>House form</strong><small>Roofline study</small></span>
          </div>
          <div className="hero-stamp">
            <span className="stamp-icon"><MapPin size={18} strokeWidth={1.4} /></span>
            Srinagar, Kashmir
          </div>
        </div>
        <a className="hero-caption" href="#studio">
          Discover the studio <ArrowDown size={13} />
        </a>
      </section>

      <section className="intro-section" id="studio">
        <div>
          <p className="section-kicker">The studio</p>
          <h2 className="intro-heading">Built with care.<br />Grounded in place.</h2>
        </div>
        <div className="intro-copy">
          <p>
            Led by Er. Tabish Geelani, ArchiDesigns brings over seven years of
            civil-engineering experience to structural design, site
            supervision and project coordination.
          </p>
          <p>
            Based in Srinagar, we create sustainable, cost-efficient solutions
            for residential and infrastructure projects, alongside interior
            design, land surveying and technical drafting.
          </p>
          <Link className="text-link" to="/services">
            Meet our services <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <Portfolio />

      <section className="services-section">
        <div className="services-section-inner">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">From first sketch to site</p>
              <h2>What we do</h2>
            </div>
            <Link className="text-link" to="/services">
              All services <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="services-preview-grid">
            {services.map((service, index) => (
              <article className="service-preview" key={service.title}>
                <span className="service-preview-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="location-section">
        <div className="location-copy">
          <p className="section-kicker">Our home base</p>
          <h2>Made in Srinagar.<br />Made for here.</h2>
          <p>
            Visit us at {studioAddress}.
          </p>
          <a
            className="text-link"
            href={studioDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Navigate with Google Maps <ArrowUpRight size={15} />
          </a>
        </div>
        <LocationMap zoom={13} />
      </section>

      <section className="closing-cta">
        <div>
          <p className="section-kicker">Your idea, thoughtfully built</p>
          <h2>Let’s make a place<br />you’ll always come back to.</h2>
        </div>
        <Link className="button-light" to="/contact">
          Tell us about your project <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  );
}

export default Home;
