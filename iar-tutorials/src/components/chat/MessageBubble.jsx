import MarkdownContent from "../shared/MarkdownContent";

export default function MessageBubble({ message, self }) {
  return (
    <div className={`message ${self ? "message-self" : "message-other"}`}>
      <div className="message-bubble">
        <MarkdownContent content={message} />
      </div>
    </div>
  );
}
