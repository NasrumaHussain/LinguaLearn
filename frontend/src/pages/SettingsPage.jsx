
import "./SettingsPage.css";

function SettingsPage({
    theme,
    onThemeChange,
    onBack,
    onAbout,
    isPremium,
    onUpgrade,
    premiumExpiry,
    cancelAtPeriodEnd,
    onCancelPremium,
    subscriptionCount
}) {
    return (
        <main className="settings-page">
            <button className="settings-back-button" onClick={onBack}>
                ← Back
            </button>

            <div className="settings-header">
                <p>PERSONALIZE YOUR EXPERIENCE</p>
                <h1>Settings</h1>
                <span>Make LinguaLearn feel comfortable for you.</span>
            </div>

            <section className="settings-section">
                <div className="settings-section-heading">
                    <span className="settings-icon">🎨</span>
                    <div>
                        <h2>Appearance</h2>
                        <p>Choose how LinguaLearn looks.</p>
                    </div>
                </div>

                <div className="theme-options">
                    <button
                        className={`theme-option ${theme === "light" ? "active" : ""}`}
                        onClick={() => onThemeChange("light")}
                    >
                        <span>☀️</span>
                        <strong>Light Mode</strong>
                        <small>Bright and clean</small>
                    </button>

                    <button
                        className={`theme-option ${theme === "dark" ? "active" : ""}`}
                        onClick={() => onThemeChange("dark")}
                    >
                        <span>🌙</span>
                        <strong>Dark Mode</strong>
                        <small>Easy on the eyes</small>
                    </button>
                </div>
            </section>

            <section className="settings-section">
                <div className="settings-section-heading">
                    <span className="settings-icon">👑</span>
                    <div>
                        <h2>Subscription & Plans</h2>
                        <p>Manage your LinguaLearn membership.</p>
                    </div>
                </div>

                <div className="subscription-card">
                    <div className="subscription-card-info">
                        <span className="subscription-plan-label">
                            CURRENT PLAN
                        </span>

                        <h3>
                            {isPremium ? "Premium Plan" : "Free Plan"}
                        </h3>

                        <p>
                            {isPremium
                                ? "You have access to all Reading and Writing mock tests."
                                : "Enjoy regular lessons and free sample mock tests."}
                        </p>
                    </div>

                    <span className={`subscription-status ${isPremium ? "premium" : ""}`}>
                        {isPremium ? "✦ Premium Active" : "Free"}
                    </span>

                    <p className="subscription-usage">
                        Subscriptions used in the last 30 days:{" "}
                        <strong>{subscriptionCount} / 3</strong>
                    </p>

                    {isPremium && (
                        <div className="subscription-management">
                            <p>
                                Your Premium access is active until{" "}
                                {new Date(premiumExpiry).toLocaleDateString()}.
                            </p>

                            <button onClick={onCancelPremium}>
                                Cancel Subscription
                            </button>
                        </div>
                    )}
                </div>

                {!isPremium && (
                    <div className="subscription-upgrade">
                        <div>
                            <h3>Unlock your full potential</h3>
                            <p>
                                Get access to complete Reading and Writing
                                mock tests in all five languages.
                            </p>
                        </div>

                        <button onClick={onUpgrade}>
                            Explore Premium →
                        </button>
                    </div>
                )}

                <p className="subscription-demo-note">
                    Demo feature: No real payment is required.
                </p>
            </section>

            <section className="settings-section">
                <div className="settings-section-heading">
                    <span className="settings-icon">💬</span>
                    <div>
                        <h2>Help & Support</h2>
                        <p>Need a little help? We're here for you.</p>
                    </div>
                </div>

                <div className="settings-help-options">
                    <button onClick={onAbout} className="settings-help-link">
                        <span className="settings-help-icon">❓</span>
                        <span>
                            <strong>Help Center</strong>
                            <small>Find answers to frequently asked questions.</small>
                        </span>
                        <span className="settings-help-arrow">→</span>
                    </button>

                    <button onClick={onAbout} className="settings-help-link">
                        <span className="settings-help-icon">✉️</span>
                        <span>
                            <strong>Contact Support</strong>
                            <small>Get in touch with the LinguaLearn team.</small>
                        </span>
                        <span className="settings-help-arrow">→</span>
                    </button>

                    <button onClick={onAbout} className="settings-help-link">
                        <span className="settings-help-icon">📖</span>
                        <span>
                            <strong>About LinguaLearn</strong>
                            <small>Learn more about our platform.</small>
                        </span>
                        <span className="settings-help-arrow">→</span>
                    </button>
                </div>
            </section>
        </main>
    );
}

export default SettingsPage;
