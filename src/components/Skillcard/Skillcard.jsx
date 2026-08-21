import "./Skillcard.css";

function Skillcard({ name, level, percentage, icon }) {
  return (
    <div className="skill-card">

      <div className="skill-icon">
        {icon}
      </div>

      <h3>{name}</h3>

      <span className="skill-level">
        {level}
      </span>

      <div className="skill-bar">
        <div
          className="skill-progress"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

    </div>
  );
}

export default Skillcard;