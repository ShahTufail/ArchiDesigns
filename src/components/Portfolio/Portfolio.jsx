import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import MediaImage from "../MediaImage";

const projects = [
  {
    title: "Completed House in the Mountains",
    category: "Residential · Kashmir",
    description:
      "A complete home shaped from the ground up around a steep, mountain-ready roofline.",
    image:
      new URL("../../assets/work-gallery/mountain-home.jpeg", import.meta.url).href,
    alt: "A finished brick villa with a steep green roof in a mountain setting",
  },
  {
    title: "A Villa in its Setting",
    category: "Residential · Exterior design",
    description:
      "A steep-gabled home is set into a landscaped site, balancing a strong roofline with open green space.",
    image: new URL("../../assets/work-gallery/house-lawn.jpeg", import.meta.url).href,
    alt: "A rendered steep-gabled villa set within a landscaped green site",
  },
  {
    title: "Pattern, Light & Welcome",
    category: "Interior design",
    description:
      "A hotel lobby pairs carved feature panels, soft lighting and a warm, carefully layered palette.",
    image: new URL("../../assets/work-gallery/interior-study.jpeg", import.meta.url).href,
    alt: "A warm hotel lobby with carved decorative panels and layered lighting",
  },
  {
    title: "Foundation in Progress",
    category: "Structural · Site work",
    description:
      "Reinforcement steel is laid out across the foundation before the next stage of construction.",
    image: new URL("../../assets/work-gallery/iron-blocks.jpeg", import.meta.url).href,
    alt: "Reinforcement cages arranged across a building foundation",
  },
];

function Portfolio() {
  return (
    <section className="work-section">
      <div className="section-heading-row">
        <div>
          <p className="section-kicker">A selection of our work</p>
          <h2>Ideas, made real.</h2>
        </div>
        <Link className="text-link" to="/works">
          View all work <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-image">
              <MediaImage src={project.image} alt={project.alt} />
            </div>
            <div className="project-meta">
              <h3>{project.title}</h3>
              <span>{project.category}</span>
            </div>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
