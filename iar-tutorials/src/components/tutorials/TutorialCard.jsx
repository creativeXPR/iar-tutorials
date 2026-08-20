export default function TutorialCard({ tutorial, active, onClick, cardRef }) {
  return (
    <div
      ref={cardRef}
      className={`tutorial-card ${active ? "active" : ""}`}
      role="group"
      onClick={onClick}
    >
      <div className="card-icon">
        <i className={tutorial.icon || "fa-solid fa-book"}></i>
      </div>
      <h2 className="card-title">{tutorial.title}</h2>
      <p className="card-description">{tutorial.description}</p>
    </div>
  );
}
