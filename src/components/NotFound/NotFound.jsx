import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found-page">
      <p className="section-kicker">A wrong turn in the plans</p>
      <h1>404</h1>
      <p>
        That page isn’t here. Let’s get you back to the studio.
      </p>
      <Link className="button-dark" to="/">
        Return home <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}

export default NotFound;
