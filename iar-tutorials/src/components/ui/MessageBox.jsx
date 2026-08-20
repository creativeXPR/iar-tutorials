import { useEffect, useRef } from "react";
import Button from "./Button";
import "./message-box.css";

export default function MessageBox({ state, onClose, onConfirm }) {
  const { phase, title, body, mode, confirmLabel, cancelLabel, danger } = state;
  const cardRef = useRef(null);

  const visible = phase !== "closed";
  const isOpen = phase === "open" || phase === "opening" || phase === "closing";

  useEffect(() => {
    if (phase === "opening") {
      cardRef.current?.focus();
      document.body.style.overflow = "hidden";
    }
    if (phase === "closed") {
      document.body.style.overflow = "";
    }
  }, [phase]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape" && phase === "open") {
        onClose();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [phase, onClose]);

  if (!visible) return null;

  const classNames = [
    "message-modal",
    isOpen && "is-open",
    (phase === "opening" || phase === "open") && "is-opening",
    phase === "closing" && "is-closing",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classNames}
      role="dialog"
      aria-modal="true"
      onClick={(event) => {
        if (event.target === event.currentTarget || event.target.closest(".paper")) {
          onClose();
        }
      }}
    >
      <div className="message-paper-overlay">
        <div className="paper paper-left"></div>
        <div className="paper paper-right"></div>
      </div>

      <div className="message-modal-card" ref={cardRef} tabIndex={-1}>
        <button className="modal-close-btn" aria-label="Close message" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>

        <div className="message-modal-content">
          <h2>{title}</h2>
          {typeof body === "string" ? <p>{body}</p> : body}

          {mode === "confirm" && (
            <div className="modal-actions">
              <Button variant="secondary" onClick={onClose}>
                {cancelLabel || "Cancel"}
              </Button>
              <Button variant={danger ? "danger" : "primary"} onClick={onConfirm}>
                {confirmLabel || "Confirm"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
