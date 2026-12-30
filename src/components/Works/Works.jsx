import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import MediaImage from "../MediaImage";

const mediaAssets = import.meta.glob("../../assets/work-gallery/*.{jpeg,mp4}", {
  eager: true,
  import: "default",
  query: "?url",
});
const videoPosters = import.meta.glob("../../assets/work-gallery/posters/*.jpeg", {
  eager: true,
  import: "default",
  query: "?url",
});

const galleryItems = Object.entries(mediaAssets)
  .map(([path, src]) => {
    const file = path.split("/").pop();
    const type = file.endsWith(".mp4") ? "video" : "image";
    const title = file
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
    const posterPath = `../../assets/work-gallery/posters/${file.replace(/\.mp4$/, "-poster.jpeg")}`;

    return {
      file,
      src,
      type,
      title,
      alt: title,
      poster: videoPosters[posterPath],
    };
  })
  .sort((left, right) => left.file.localeCompare(right.file));

const expertise = [
  "Structural design & analysis",
  "AutoCAD drafting & BIM modeling",
  "Site supervision & construction management",
  "Soil mechanics & foundation engineering",
  "Urban drainage & planning",
];

const sectors = [
  {
    title: "Residential",
    description:
      "Contemporary homes with thoughtful layouts, enduring materials and a sense of place.",
  },
  {
    title: "Commercial",
    description:
      "Efficient, accessible spaces shaped around the people and businesses that use them.",
  },
  {
    title: "Industrial",
    description:
      "Robust structures planned for safe, practical and seamless operations.",
  },
  {
    title: "Institutional",
    description:
      "Purpose-built learning spaces designed to support students and communities.",
  },
];

function GalleryVideo({ item }) {
  const [status, setStatus] = useState("idle");

  return (
    <div className={`gallery-video-frame gallery-video-${status}`} aria-busy={status === "loading"}>
      {status === "loading" && (
        <span className="media-image-skeleton" aria-hidden="true" />
      )}
      {status === "error" && (
        <span className="media-image-error" role="status">
          Video unavailable
        </span>
      )}
      <video
        controls
        playsInline
        preload="none"
        poster={item.poster}
        aria-label={item.title}
        onLoadStart={() => setStatus("loading")}
        onWaiting={() => setStatus("loading")}
        onCanPlay={() => setStatus("idle")}
        onPlaying={() => setStatus("idle")}
        onError={() => setStatus("error")}
      >
        <source src={item.src} type="video/mp4" />
        Your browser does not support video playback.
      </video>
    </div>
  );
}

function Works() {
  const [galleryOpen, setGalleryOpen] = useState(false);

  return (
    <>
      <section className="page-intro">
        <p className="section-kicker">Selected work</p>
        <h1>Ideas, made<br />to stand.</h1>
        <p>
          A closer look at our homes, interiors, structural details and work on
          site across Kashmir.
        </p>
      </section>

      <section className="projects-section" aria-label="Selected projects">
        <div className="project-full-grid">
          <article className="project-card">
            <div className="project-image">
              <MediaImage
                src={new URL("../../assets/work-gallery/pop-marking.jpeg", import.meta.url).href}
                alt="Villa design with a steep, multi-gabled roof"
              />
            </div>
            <div className="project-meta">
              <h3>It all starts with a foundation and a vision</h3>
              <span>Residential · Kashmir</span>
            </div>
            <p>
              A complete home, planned from the ground up to have its distinctive
              roofline and mountain setting. In Sha Allah
            </p>
          </article>

          <article className="project-card">
            <div className="project-image">
              <MediaImage
                src={new URL("../../assets/work-gallery/under-construction-2.jpeg", import.meta.url).href}
                alt="A steep-roofed home taking shape on site"
              />
            </div>
            <div className="project-meta">
              <h3>A Home Taking Shape</h3>
              <span>Residential · On site</span>
            </div>
            <p>
              Masonry and roof framing bring this steep-roofed home from its
              foundation toward a finished place to live.
            </p>
          </article>
        </div>

        <section className="work-gallery" aria-labelledby="gallery-title">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">From the studio and site</p>
              <h2 id="gallery-title">A closer look.</h2>
            </div>
            <button
              className="button-dark"
              type="button"
              aria-expanded={galleryOpen}
              aria-controls="project-gallery"
              onClick={() => setGalleryOpen((open) => !open)}
            >
              {galleryOpen ? "Hide gallery" : "Load project gallery"}
              <ArrowUpRight size={16} />
            </button>
          </div>
          {galleryOpen && (
            <div className="work-gallery-grid" id="project-gallery">
              {galleryItems.map((item) => (
                <article className="gallery-item" key={item.file}>
                  {item.type === "video" ? (
                    <GalleryVideo item={item} />
                  ) : (
                    <MediaImage
                      src={item.src}
                      alt={item.alt}
                      className="gallery-image-frame"
                    />
                  )}
                  {item.type === "video" && (
                    <span className="gallery-video-label"><Play size={12} /> Video</span>
                  )}
                  <h3>{item.title}</h3>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="practice-section" aria-labelledby="practice-title">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">Areas of practice</p>
              <h2 id="practice-title">Different needs.<br />One thoughtful approach.</h2>
            </div>
          </div>
          <div className="practice-grid">
            {sectors.map((sector, index) => (
              <article className="practice-item" key={sector.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{sector.title}</h3>
                <p>{sector.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="expertise-strip" aria-labelledby="expertise-title">
          <div>
            <p className="section-kicker">Our approach</p>
            <h2 id="expertise-title">A practical eye for every detail.</h2>
          </div>
          <div className="expertise-list">
            {expertise.map((item) => <span key={item}>{item}</span>)}
          </div>
        </section>
      </section>

      <section className="closing-cta">
        <div>
          <p className="section-kicker">Have something in mind?</p>
          <h2>Let’s shape what comes next.</h2>
        </div>
        <Link className="button-light" to="/contact">
          Start a conversation <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  );
}

export default Works;
