import "./Aboutpage.css";
import Skillcard from "../components/Skillcard/Skillcard";
import GitHubStats from "../components/GitHubstats/GitHub";

function About() {
  const skills = [
    { name: "HTML5", level: "Intermediate", percentage: 75, icon: "🌐" },
    { name: "CSS3", level: "Intermediate", percentage: 70, icon: "🎨" },
    { name: "JavaScript", level: "Beginner", percentage: 50, icon: "⚡" },
    { name: "React", level: "Beginner", percentage: 45, icon: "⚛️" },
    { name: "C", level: "Intermediate", percentage: 65, icon: "©️" },
    { name: "Python", level: "Intermediate", percentage: 65, icon: "🐍" },
    { name: "Java", level: "Beginner", percentage: 40, icon: "☕" },
  ];

  return (
    <section className="about-page">
      <div className="page-container">

        {/* ABOUT INTRO */}
        <div className="about-intro">
          <img
            src="/profile.jpg"
            alt="Maitreya"
            className="about-image"
          />

          <h1 className="page-title">About Me</h1>

          <p>
            Hi! I'm Maitreya, a B.Tech CSE student based in India.
            I'm interested in software development, web development,
            and problem solving.
          </p>

          <p>
            I'm currently learning programming, React, and DSA while
            building projects to improve my skills.
          </p>
        </div>


        {/* SKILLS */}
        <div className="skills-section">
          <h2 className="section-title">Skills</h2>

          <div className="skills-grid">
            {skills.map((skill) => (
              <Skillcard
                key={skill.name}
                name={skill.name}
                level={skill.level}
                percentage={skill.percentage}
                icon={skill.icon}
              />
            ))}
          </div>
        </div>


        {/* GITHUB */}
        <div className="github-section">
          <h2 className="section-title">GitHub Activity</h2>

          <GitHubStats username="maitre143" />
        </div>

      </div>
    </section>
  );
}

export default About;