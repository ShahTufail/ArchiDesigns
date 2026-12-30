import { ArrowUpRight, Building2, Compass, House, PencilRuler } from "lucide-react";
import { Link } from "react-router-dom";
import services from "../../data.json";

const serviceIcons = {
  "interior-designing": Building2,
  "structural-home-designs": House,
  "land-surveying": Compass,
  draftsmanship: PencilRuler,
};

function Services() {
  return (
    <>
      <section className="page-intro">
        <p className="section-kicker">How we can help</p>
        <h1>Good design.<br />Sound structure.</h1>
        <p>
          A considered set of design and engineering services, bringing clarity
          from the first measure to the final drawing.
        </p>
      </section>

      <section className="service-list-section" aria-label="Our services">
        <div className="service-list">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon] || Building2;
            return (
              <article className="service-row" key={service.title}>
                <span className="service-row-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <Icon className="service-row-icon" aria-hidden="true" />
                <span className="service-row-arrow" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="closing-cta">
        <div>
          <p className="section-kicker">A good place to begin</p>
          <h2>Tell us what you’re planning.</h2>
        </div>
        <Link className="button-light" to="/contact">
          Talk with our team <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  );
}

export default Services;
