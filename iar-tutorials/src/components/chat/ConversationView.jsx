import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";
import "./conversation-view.css";

export default function ConversationView({
  messages,
  viewerRole,
  onSend,
  emptyState,
  placeholder = "Type a message...",
  disabled = false,
  disabledMessage = "",
}) {
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  function autoResize() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }

  async function handleSend() {
    const text = draft.trim();
    if (!text || sending || disabled) return;

    setSending(true);
    setError("");
    try {
      await onSend(text);
      setDraft("");
      requestAnimationFrame(autoResize);
    } catch {
      setError("Message failed to send. Please try again.");
    } finally {
      setSending(false);
    }
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="conversation-view">
      <div className="conversation-messages">
        {messages.length === 0 ? (
          <div className="conversation-empty">{emptyState}</div>
        ) : (
          messages.map((item) => (
            <MessageBubble
              key={item.id}
              message={item.message}
              self={item.senderRole === viewerRole}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && <div className="conversation-error">{error}</div>}

      <div className="conversation-input-area">
        <div className="conversation-input-wrapper">
          <textarea
            ref={textareaRef}
            className="conversation-textarea"
            rows={1}
            placeholder={disabled ? disabledMessage || placeholder : placeholder}
            value={draft}
            disabled={disabled}
            onChange={(event) => {
              setDraft(event.target.value);
              autoResize();
            }}
            onKeyDown={handleKeyDown}
          />
        </div>
        <button
          className="conversation-send-button"
          aria-label="Send message"
          disabled={disabled || sending || draft.trim() === ""}
          onClick={handleSend}
        >
          <i className={sending ? "fas fa-circle-notch fa-spin" : "fas fa-paper-plane"}></i>
        </button>
      </div>
    </div>
  );
}
