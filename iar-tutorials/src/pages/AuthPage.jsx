import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { useAuth } from "../context/AuthContext";
import { useMessageBox } from "../context/MessageBoxContext";
import { signUp, signIn, signInWithGoogle, resetPassword } from "../firebase/auth";
import "./auth-page.css";

function friendlyAuthError(error) {
  const map = {
    "auth/invalid-email": "That email address doesn't look right.",
    "auth/user-not-found": "No account found with that email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/email-already-in-use": "An account with that email already exists.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
  };
  return map[error?.code] || "Something went wrong. Please try again.";
}

export default function AuthPage() {
  const [mode, setMode] = useState("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);

  const navigate = useNavigate();
  const { user, isAdmin, loading } = useAuth();
  const { showMessage } = useMessageBox();

  useEffect(() => {
    if (!loading && user) {
      navigate(isAdmin ? "/admin" : "/", { replace: true });
    }
  }, [user, isAdmin, loading, navigate]);

  function validate() {
    const next = {};
    if (mode === "signup" && !name.trim()) next.name = "Name is required.";
    if (!email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (!password) next.password = "Password is required.";
    else if (password.length < 6) next.password = "Password must be at least 6 characters.";
    if (mode === "signup" && confirmPassword !== password) {
      next.confirmPassword = "Passwords do not match.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    try {
      if (mode === "signup") {
        await signUp(name.trim(), email.trim(), password);
      } else {
        await signIn(email.trim(), password);
      }
    } catch (error) {
      setErrors({ form: friendlyAuthError(error) });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogle() {
    setGoogleSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (error) {
      setErrors({ form: friendlyAuthError(error) });
    } finally {
      setGoogleSubmitting(false);
    }
  }

  async function handleForgotPassword() {
    if (!email.trim()) {
      setErrors({ email: "Enter your email above first." });
      return;
    }
    try {
      await resetPassword(email.trim());
      showMessage({
        title: "Check your inbox",
        body: `We sent a password reset link to ${email.trim()}.`,
      });
    } catch (error) {
      showMessage({ title: "Couldn't send reset email", body: friendlyAuthError(error) });
    }
  }

  const isSignUp = mode === "signup";

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>{isSignUp ? "Create your account" : "Sign In"}</h1>
          <p>
            {isSignUp
              ? "Join IAR Tutorials and start learning."
              : "Welcome back. Continue your learning journey."}
          </p>
        </div>

        <form className="auth-form" noValidate onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="form-group">
              <label className="form-label" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                className={`form-input ${errors.name ? "input-error" : ""}`}
                type="text"
                placeholder="Your name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <span className="form-error-text">{errors.name}</span>
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className={`form-input ${errors.email ? "input-error" : ""}`}
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <span className="form-error-text">{errors.email}</span>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <div className="password-wrapper">
              <input
                id="password"
                className={`form-input ${errors.password ? "input-error" : ""}`}
                type={showPassword ? "text" : "password"}
                placeholder={isSignUp ? "Create a password" : "Enter your password"}
                autoComplete={isSignUp ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
              >
                <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
              </button>
            </div>
            <span className="form-error-text">{errors.password}</span>
          </div>

          {isSignUp && (
            <div className="form-group">
              <label className="form-label" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                className={`form-input ${errors.confirmPassword ? "input-error" : ""}`}
                type={showPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <span className="form-error-text">{errors.confirmPassword}</span>
            </div>
          )}

          {!isSignUp && (
            <button type="button" className="forgot-password" onClick={handleForgotPassword}>
              Forgot password?
            </button>
          )}

          {errors.form && <p className="auth-form-error">{errors.form}</p>}

          <Button type="submit" variant="primary" className="auth-submit" disabled={submitting}>
            {submitting ? "Please wait..." : isSignUp ? "Sign Up" : "Sign In"}
          </Button>
        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <Button variant="google" onClick={handleGoogle} disabled={googleSubmitting}>
          <i className="fab fa-google"></i>
          {googleSubmitting ? "Connecting..." : "Continue with Google"}
        </Button>

        <div className="auth-footer">
          {isSignUp ? (
            <>
              Already have an account?{" "}
              <button type="button" className="auth-toggle-link" onClick={() => setMode("signin")}>
                Sign in
              </button>
            </>
          ) : (
            <>
              Don&apos;t have an account?{" "}
              <button type="button" className="auth-toggle-link" onClick={() => setMode("signup")}>
                Sign up
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
