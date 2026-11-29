
import { useState } from "react";
import "./AuthPage.css";

function AuthPage({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const isGitHubDemo =
    window.location.hostname === "nasrumahussain.github.io";

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      // GitHub Pages demonstration login
      if (isGitHubDemo) {
        if (isRegister) {
          setMessage(
            "Account creation is unavailable in demo mode. Please use the demo account."
          );
          return;
        }

        if (
          email.trim().toLowerCase() === "demo@lingualearn.com" &&
          password === "demo1234"
        ) {
          const demoUser = {
            user_id: 0,
            full_name: "Demo User",
            email: "demo@lingualearn.com"
          };

          localStorage.setItem(
            "lingualearn-user",
            JSON.stringify(demoUser)
          );

          onLogin(demoUser);
        } else {
          setMessage("Invalid demo email or password. Please try again.");
        }

        return;
      }

      // Normal local backend authentication
      const endpoint = isRegister ? "register" : "login";

      const response = await fetch(
        `http://localhost:5000/api/auth/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(
            isRegister
              ? { fullName, email, password }
              : { email, password }
          )
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong.");
        return;
      }

      if (isRegister) {
        setMessage("Account created! You can now log in.");
        setIsRegister(false);
        setPassword("");
        return;
      }

      localStorage.setItem("lingualearn-token", data.token);
      localStorage.setItem("lingualearn-user", JSON.stringify(data.user));

      onLogin(data.user);

    } catch (error) {
      setMessage("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">

        <section className="auth-brand-panel">
          <h1>LinguaLearn<span>.</span></h1>

          <div className="auth-brand-content">
            <p className="auth-eyebrow">YOUR LANGUAGE JOURNEY STARTS HERE</p>

            <h2>
              A new language,
              <br />
              a new world to explore.
            </h2>

            <p className="auth-brand-description">
              Learn at your own pace, practice every day,
              and build the confidence to communicate
              with the world.
            </p>
          </div>

          <p className="auth-brand-footer">
            Learn a little every day.
          </p>
        </section>

        <section className="auth-form-panel">
          <div className="auth-form-content">

            <p className="auth-form-label">
              {isRegister ? "GET STARTED" : "WELCOME TO LINGUALEARN"}
            </p>

            <h2>
              {isRegister ? "Create your account" : "Welcome back!"}
            </h2>

            <p className="auth-form-description">
              {isRegister
                ? "Create an account and begin your learning journey."
                : "Log in to continue your language learning journey."}
            </p>

            <form onSubmit={handleSubmit}>

              {isRegister && (
                <div className="auth-input-group">
                  <label htmlFor="fullName">Full name</label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="auth-input-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="auth-input-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />
              </div>

              {isGitHubDemo && !isRegister && (
                  <p
                    className="auth-form-description"
                    style={{
                      marginTop: "20px",
                      marginBottom: "24px",
                      lineHeight: "1.8"
                    }}
                  >
                    Demo account: demo@lingualearn.com
                    <br />
                    Password: demo1234
                  </p>
                )}

            {message && (
              <p className="auth-message" role="status">
                {message}
              </p>
            )}

            <button
              className="auth-submit-button"
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Create Account"
                  : "Log In"}
            </button>

            </form>
            <div className="auth-switch">
              {isRegister
                ? "Already have an account?"
                : "New to LinguaLearn?"}

              <button
                type="button"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setMessage("");
                }}
              >
                {isRegister ? "Log In" : "Create an account"}
              </button>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}

export default AuthPage;
