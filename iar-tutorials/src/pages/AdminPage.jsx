import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminTutorialCard from "../components/admin/AdminTutorialCard";
import { subscribeTutorials, createTutorial } from "../firebase/tutorials";
import "./admin-page.css";

export default function AdminPage() {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = subscribeTutorials(
      (data) => {
        setTutorials(data);
        setLoading(false);
      },
      { onlyPublished: false }
    );
    return unsubscribe;
  }, []);

  async function handleNewTutorial() {
    if (creating) return;
    setCreating(true);
    try {
      const id = await createTutorial({});
      navigate(`/admin/tutorial/${id}`);
    } finally {
      setCreating(false);
    }
  }

  if (loading) return null;

  return (
    <main className="admin-page">
      <h1 className="admin-title">Your Tutorials</h1>

      {tutorials.length === 0 ? (
        <div className="empty-state">
          <h3>No tutorials yet</h3>
          <p>Create your first tutorial to get started.</p>
          <button className="primary-btn" onClick={handleNewTutorial} disabled={creating}>
            + New Tutorial
          </button>
        </div>
      ) : (
        <div className="grid-container">
          {tutorials.map((tutorial) => (
            <AdminTutorialCard key={tutorial.id} tutorial={tutorial} />
          ))}
          <button
            className="tutorial-card new-tutorial-card"
            onClick={handleNewTutorial}
            disabled={creating}
          >
            <div className="add-icon">
              <i className="fas fa-plus"></i>
            </div>
            <h3>New Tutorial</h3>
          </button>
        </div>
      )}
    </main>
  );
}
