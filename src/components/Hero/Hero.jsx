import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  const hour = new Date().getHours();

  let greeting;

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 17) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          {greeting}, I'm{" "}
          <span>MAITREYA RAJU</span> 👋
        </h1>

        <p>
          I build beautiful, fast, accessible websites.
        </p>

        <div className="hero-buttons">

          <Link
            to="/projects"
            className="btn btn-primary"
          >
            View My Work
          </Link>

          <Link
            to="/contact"
            className="btn btn-outline"
          >
            Contact Me
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Hero;