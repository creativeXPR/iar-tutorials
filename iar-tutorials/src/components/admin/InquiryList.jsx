import { formatRelativeTime } from "../../utils/time";
import "./inquiry-list.css";

export default function InquiryList({ inquiries, activeId, onSelect }) {
  if (inquiries.length === 0) {
    return <div className="inquiry-list-empty">No inquiries yet for this tutorial.</div>;
  }

  return (
    <div className="inquiry-list">
      {inquiries.map((inquiry) => (
        <button
          key={inquiry.id}
          className={`inquiry-list-item ${inquiry.id === activeId ? "active" : ""}`}
          onClick={() => onSelect(inquiry)}
        >
          <div className="inquiry-list-item-top">
            <span className="inquiry-list-name">{inquiry.userName || inquiry.userEmail}</span>
            {inquiry.unreadByAdmin && <span className="inquiry-unread-dot" aria-label="Unread" />}
          </div>
          <span className="inquiry-list-email">{inquiry.userEmail}</span>
          <span className="inquiry-list-preview">{inquiry.lastMessage}</span>
          <div className="inquiry-list-item-bottom">
            <span className={`inquiry-status ${inquiry.status}`}>{inquiry.status}</span>
            <span className="inquiry-list-time">{formatRelativeTime(inquiry.lastMessageAt)}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
