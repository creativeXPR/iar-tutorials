import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../components/ui/Button";
import InquiryList from "../components/admin/InquiryList";
import ConversationView from "../components/chat/ConversationView";
import { useAuth } from "../context/AuthContext";
import { getTutorialOnce } from "../firebase/tutorials";
import { subscribeInquiries, subscribeReplies, sendAdminReply, markInquiryRead } from "../firebase/inquiries";
import "./admin-inquiries-page.css";

export default function AdminInquiriesPage() {
  const { tutorialId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [tutorialTitle, setTutorialTitle] = useState("");
  const [inquiries, setInquiries] = useState([]);
  const [activeInquiry, setActiveInquiry] = useState(null);

  useEffect(() => {
    getTutorialOnce(tutorialId).then((tutorial) => setTutorialTitle(tutorial?.title || ""));
  }, [tutorialId]);

  useEffect(() => {
    const unsubscribe = subscribeInquiries(tutorialId, setInquiries);
    return unsubscribe;
  }, [tutorialId]);

  function handleSelect(inquiry) {
    setActiveInquiry(inquiry);
    if (inquiry.unreadByAdmin) {
      markInquiryRead(tutorialId, inquiry.id);
    }
  }

  return (
    <main className="admin-inquiries-page">
      <div className="admin-inquiries-header">
        <Button variant="secondary" onClick={() => navigate("/admin")}>
          <i className="fas fa-arrow-left"></i> Back
        </Button>
        <h2>{tutorialTitle} &middot; Inquiries</h2>
      </div>

      <div className="admin-inquiries-layout">
        <aside className="admin-inquiries-sidebar">
          <InquiryList inquiries={inquiries} activeId={activeInquiry?.id} onSelect={handleSelect} />
        </aside>

        <section className="admin-inquiries-conversation">
          {activeInquiry ? (
            <AdminConversationPane
              key={activeInquiry.id}
              tutorialId={tutorialId}
              inquiry={activeInquiry}
              admin={user}
            />
          ) : (
            <div className="admin-inquiries-placeholder">
              <i className="fas fa-comments"></i>
              <p>Select a learner to view the conversation.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function AdminConversationPane({ tutorialId, inquiry, admin }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    return subscribeReplies(tutorialId, inquiry.id, setMessages);
  }, [tutorialId, inquiry.id]);

  return (
    <ConversationView
      messages={messages}
      viewerRole="admin"
      onSend={(text) => sendAdminReply(tutorialId, inquiry.id, admin, text)}
      placeholder={`Reply to ${inquiry.userName || inquiry.userEmail}...`}
    />
  );
}
