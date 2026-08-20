import { createContext, useCallback, useContext, useRef, useState } from "react";
import MessageBox from "../components/ui/MessageBox";

const MessageBoxContext = createContext(null);

const INITIAL_STATE = {
  phase: "closed",
  title: "",
  body: null,
  mode: "info",
  confirmLabel: "",
  cancelLabel: "",
  danger: false,
};

export function MessageBoxProvider({ children }) {
  const [state, setState] = useState(INITIAL_STATE);
  const confirmCallback = useRef(null);
  const closeTimer = useRef(null);

  const openBox = useCallback((opts) => {
    setState((prev) => {
      if (prev.phase === "open" || prev.phase === "opening") {
        return { ...prev, ...opts };
      }
      if (closeTimer.current) clearTimeout(closeTimer.current);
      closeTimer.current = setTimeout(() => {
        setState((s) => (s.phase === "opening" ? { ...s, phase: "open" } : s));
      }, 600);
      return { ...INITIAL_STATE, ...opts, phase: "opening" };
    });
  }, []);

  const showMessage = useCallback(
    ({ title, body }) => {
      confirmCallback.current = null;
      openBox({ title, body, mode: "info" });
    },
    [openBox]
  );

  const showConfirm = useCallback(
    ({ title, body, confirmLabel, cancelLabel, danger, onConfirm }) => {
      confirmCallback.current = onConfirm || null;
      openBox({ title, body, mode: "confirm", confirmLabel, cancelLabel, danger: !!danger });
    },
    [openBox]
  );

  const close = useCallback(() => {
    setState((prev) => {
      if (prev.phase !== "open") return prev;
      if (closeTimer.current) clearTimeout(closeTimer.current);
      closeTimer.current = setTimeout(() => {
        setState(INITIAL_STATE);
      }, 500);
      return { ...prev, phase: "closing" };
    });
  }, []);

  const handleConfirm = useCallback(() => {
    const cb = confirmCallback.current;
    close();
    if (cb) cb();
  }, [close]);

  return (
    <MessageBoxContext.Provider value={{ showMessage, showConfirm, close }}>
      {children}
      <MessageBox state={state} onClose={close} onConfirm={handleConfirm} />
    </MessageBoxContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMessageBox() {
  const ctx = useContext(MessageBoxContext);
  if (!ctx) throw new Error("useMessageBox must be used within MessageBoxProvider");
  return ctx;
}
