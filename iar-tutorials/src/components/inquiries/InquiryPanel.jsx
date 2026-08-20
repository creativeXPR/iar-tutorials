import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ConversationView from "../chat/ConversationView";
import Button from "../ui/Button";
import { useAuth } from "../../context/AuthContext";
import { sendUserMessage, subscribeReplies } from "../../firebase/inquiries";
import "./inquiry-panel.css";

export default function InquiryPanel({ tutorialId, tutorialTitle, open, onClose }) {
  const { user } = useAuth();
  const [rendered, setRendered] = useState(false);
  const [entered, setEntered] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRendered(true);
      const raf = requestAnimationFrame(() => setEntered(true));
      return () => cancelAnimationFrame(raf);
    }
    if (rendered) {
      setEntered(false);
      const timer = setTimeout(() => setRendered(false), 350);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape" && open) onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!rendered) return null;

  return (
    <div className={`inquiry-overlay ${entered ? "open" : ""}`}>
      <div className="inquiry-backdrop" onClick={onClose}></div>
      <div className="inquiry-sheet" role="dialog" aria-modal="true" aria-label="Tutorial inquiries">
        <div className="inquiry-sheet-header">
          <div>
            <div className="inquiry-sheet-eyebrow">Inquiries</div>
            <h3 className="inquiry-sheet-title">{tutorialTitle}</h3>
          </div>
          <button className="icon-btn" aria-label="Close inquiries" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        {user ? (
          <InquiryConversation key={user.uid} tutorialId={tutorialId} user={user} />
        ) : (
          <div className="inquiry-signin-prompt">
            <p>Sign in to ask questions about this tutorial.</p>
            <Button
              variant="primary"
              onClick={() => {
                onClose();
                navigate("/auth");
              }}
            >
              Sign in
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function InquiryConversation({ tutorialId, user }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    return subscribeReplies(tutorialId, user.uid, setMessages);
  }, [tutorialId, user]);

  return (
    <ConversationView
      messages={messages}
      viewerRole="user"
      onSend={(text) => sendUserMessage(tutorialId, user, text)}
      placeholder="Ask about this tutorial..."
      emptyState={
        <>
          <h2>Have a question?</h2>
          <p>Ask about this tutorial and an instructor will reply here.</p>
        </>
      }
    />
  );
}
