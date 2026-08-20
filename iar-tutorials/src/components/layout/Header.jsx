import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { signOutUser } from "../../firebase/auth";
import "./header.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  useEffect(() => {
    function handleClick(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  async function handleSignOut() {
    setOpen(false);
    await signOutUser();
    navigate("/");
  }

  return (
    <header className="site-header">
      <Link to="/" className="site-logo">
        IAR Tutorials
      </Link>
      <div style={{ position: "relative" }}>
        <button
          ref={buttonRef}
          className="menu-button"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <i className="fas fa-ellipsis-v"></i>
        </button>
        <div ref={dropdownRef} className={`menu-modal ${open ? "open" : ""}`} role="menu">
          {isAdmin && (
            <button role="menuitem" onClick={() => { setOpen(false); navigate("/admin"); }}>
              Admin dashboard
            </button>
          )}
          {user ? (
            <button role="menuitem" onClick={handleSignOut}>
              Sign out
            </button>
          ) : (
            <button role="menuitem" onClick={() => { setOpen(false); navigate("/auth"); }}>
              Sign in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
