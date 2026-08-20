import { useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import "./admin-tutorial-card.css";

export default function AdminTutorialCard({ tutorial }) {
  const navigate = useNavigate();

  return (
    <div className="tutorial-card">
      <span className={`status-badge ${tutorial.status}`}>{tutorial.status}</span>
      <div className="card-icon">
        <i className={tutorial.icon || "fa-solid fa-code"}></i>
      </div>
      <h3>{tutorial.title}</h3>
      <p>{tutorial.description}</p>
      <span className="meta">{(tutorial.chapters || []).length} chapters</span>

      <div className="tutorial-card-actions">
        <Button variant="secondary" onClick={() => navigate(`/admin/tutorial/${tutorial.id}`)}>
          Open Tutorial
        </Button>
        <Button
          variant="secondary"
          onClick={() => navigate(`/admin/tutorial/${tutorial.id}/inquiries`)}
        >
          <i className="fas fa-comment-dots"></i> Inquiries
        </Button>
      </div>
    </div>
  );
}
