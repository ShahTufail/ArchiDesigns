import { useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Navigation,
  Phone,
  UserRound,
} from "lucide-react";
import {
  studioAddress,
  studioDirectionsUrl,
  studioLandmark,
} from "../../location";
import LocationMap from "../LocationMap";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/ArchiDesignskashmir",
    icon: <Facebook size={18} strokeWidth={1.7} aria-hidden="true" />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/archidesigns_kashmir/",
    icon: <Instagram size={18} strokeWidth={1.7} aria-hidden="true" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/designer-tabish-geelani-5608bb1a4/",
    icon: <Linkedin size={18} strokeWidth={1.7} aria-hidden="true" />,
  },
];

function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message"));
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n${phone ? `Phone: ${phone}\n` : ""}\nMessage:\n${message}`,
    );

    window.location.href = `mailto:info@archidesigns.co.in?subject=${subject}&body=${body}`;
    setStatus(
      "Your email app should open with your message. If it doesn’t, email info@archidesigns.co.in directly.",
    );
  };

  return (
    <>
      <section className="page-intro">
        <p className="section-kicker">We’d love to hear from you</p>
        <h1>Let’s talk<br />about your place.</h1>
        <p>
          Tell us what you’re planning. We’ll get back to you and find a good
          place to begin.
        </p>
      </section>

      <section className="contact-section">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="name">Your name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="How should we address you?"
              autoComplete="name"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="phone">Phone number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="+91 98765 43210"
              autoComplete="tel"
              inputMode="tel"
            />
          </div>
          <div className="form-field">
            <label htmlFor="message">A little about your project</label>
            <textarea
              id="message"
              name="message"
              placeholder="What would you like to make?"
              required
            />
          </div>
          <button className="button-dark" type="submit">
            Prepare an enquiry <span aria-hidden="true">↗</span>
          </button>
          <p className="form-status" aria-live="polite">{status}</p>
        </form>

        <aside className="contact-details">
          <h2>ArchiDesigns, Srinagar</h2>
          <div className="contact-detail">
            <UserRound size={18} aria-hidden="true" />
            <div>
              <strong>Studio lead</strong>
              <span>Er. Tabish Geelani</span>
              <span>Principal Architect &amp; Founder</span>
            </div>
          </div>
          <div className="contact-detail">
            <MapPin size={18} aria-hidden="true" />
            <div>
              <strong>Visit the studio</strong>
              <span>{studioAddress}</span>
              <span>Landmark: {studioLandmark}</span>
              <a
                className="directions-link"
                href={studioDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={14} aria-hidden="true" />
                Get directions
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="contact-detail">
            <Phone size={18} aria-hidden="true" />
            <div>
              <strong>Call us</strong>
              <a href="tel:+919018381436">+91 90183 81436</a>
              <a href="tel:+919797290692">+91 97972 90692</a>
            </div>
          </div>
          <div className="contact-detail">
            <Mail size={18} aria-hidden="true" />
            <div>
              <strong>Email</strong>
              <a href="mailto:info@archidesigns.co.in">
                info@archidesigns.co.in
              </a>
            </div>
          </div>
          <div className="contact-detail">
            <Clock3 size={18} aria-hidden="true" />
            <div>
              <strong>Studio hours</strong>
              <span>Monday – Saturday, 9:00 am – 7:00 pm</span>
            </div>
          </div>
          <div className="contact-socials">
            <h3>Follow the studio</h3>
            <div className="contact-social-links">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  className="contact-social-link"
                  href={href}
                  key={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                >
                  {icon}
                  <span>{label}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <div className="contact-map">
        <LocationMap zoom={17} />
      </div>
    </>
  );
}

export default Contact;
