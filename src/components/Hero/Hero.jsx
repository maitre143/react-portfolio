import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Good Morning, I'm{" "}
          <span>MAITREYA RAJU</span> 👋
        </h1>

        <p>
          I build beautiful, fast, accessible websites.
        </p>

        <div className="hero-buttons">

          <Link to="/projects" className="btn btn-primary">
            View My Work
          </Link>

          <Link to="/contact" className="btn btn-outline">
            Contact Me
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Hero;