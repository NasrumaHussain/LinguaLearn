
import { useState } from "react";
import "./Navbar.css";

function Navbar({
  onHome,
  onDashboard,
  onSavedWords,
  onPractice,
  onAIChat,
  onProfile,
  onSettings,
  onAbout,
  onLogout,
}) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleMenuClick = (callback) => {
    setShowProfileMenu(false);
    callback?.();
  };

  return (
    <nav className="navbar">
      <button className="brand" onClick={onHome}>
        <span className="brand-icon">📖</span>
        LinguaLearn<span className="brand-dot">.</span>
      </button>

      <div className="navbar-links">

        <button className="navbar-link" onClick={onHome}>
          Home
        </button>

        <button className="navbar-link dashboard-link" onClick={onDashboard}>
          Dashboard
        </button>

        <button className="navbar-link" onClick={onSavedWords}>
          Saved Words
        </button>

        <button className="navbar-link" onClick={onPractice}>
          Practice
        </button>

        <button className="navbar-link" onClick={onAIChat}>
          AI Tutor
        </button>

        <div className="profile-container">
          <button
            className="profile-button"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            aria-label="Open profile menu"
            aria-expanded={showProfileMenu}
          >
            👤
          </button>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <div className="dropdown-heading">
                MY ACCOUNT
              </div>

              <button onClick={() => handleMenuClick(onProfile)}>
                My Profile
              </button>

              <div className="dropdown-divider"></div>

              <button onClick={() => handleMenuClick(onSettings)}>
                ⚙️ Settings
              </button>

              <button onClick={() => handleMenuClick(onAbout)}>
                ℹ️ About LinguaLearn
              </button>

              <div className="dropdown-divider"></div>

              <button onClick={() => handleMenuClick(onLogout)}>
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
