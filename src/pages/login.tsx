import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { missingSupabaseEnvironment, supabase } from "../lib/supabase";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Login — CYWORK";
    if (!supabase) return;

    let active = true;
    let authChangeObserved = false;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      authChangeObserved = true;
      if (active && session) navigate("/", { replace: true });
    });

    void supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (active && !authChangeObserved && !sessionError && data.session) {
        navigate("/", { replace: true });
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [navigate]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!supabase) {
      setError("Authentication is unavailable. Check the Supabase configuration.");
      return;
    }

    setSubmitting(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) {
        setError("Email or password is incorrect.");
        return;
      }
      navigate("/", { replace: true });
    } catch {
      setError("Unable to reach the authentication service.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-label="CYWORK secure access">
        <aside className="auth-story">
          <a className="wordmark wordmark-light" href="/" aria-label="CYWORK home"><span className="brand-mark">C</span> CYWORK</a>
          <div className="story-copy">
            <p className="eyebrow"><span className="status-dot" /> SECURITY, WITH INTENTION</p>
            <h2>Your next<br />step in <em>cyber<br />awareness.</em></h2>
            <p>Explore how everyday devices shape digital trust. Learn in a controlled, thoughtful environment.</p>
          </div>
          <span className="story-note">BUILT FOR RESPONSIBLE RESEARCH</span>
        </aside>
        <section className="auth-panel" aria-labelledby="login-title">
          <div className="auth-topline"><span>MEMBER ACCESS</span><span className="auth-lock">◎ ENCRYPTED SESSION</span></div>
          <p className="eyebrow">WELCOME BACK</p>
          <h1 id="login-title">Sign in to CYWORK</h1>
          <p className="auth-description">Enter your details to continue to the testing environment.</p>
          <form className="auth-form" onSubmit={handleLogin}>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" required />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
            </div>
            <div className="form-meta"><label className="remember"><input type="checkbox" /> <span>Remember me</span></label><a href="mailto:security@cywork.local?subject=Password%20assistance">Forgot password?</a></div>
            <button className="sign-in-button" type="submit" disabled={submitting || missingSupabaseEnvironment}>
              {submitting ? "Signing in…" : "Sign in securely"}
            </button>
            {(error || missingSupabaseEnvironment) && <p className="form-message" role="alert">{error || "Authentication configuration is missing."}</p>}
          </form>
          <p className="auth-help">Need access? <a href="mailto:security@cywork.local">Contact your administrator</a></p>
          <div className="auth-bottomline"><span>USB HID</span><i>·</i><span>BLUETOOTH HID</span><i>·</i><span>SECURITY TESTING</span></div>
        </section>
      </section>
      <footer className="page-footer auth-footer">CYWORK A MORE CONSCIOUS DIGITAL WORLD</footer>
    </main>
  );
}
