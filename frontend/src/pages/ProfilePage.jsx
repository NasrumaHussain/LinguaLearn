
import { useState, useEffect } from "react";
import "./ProfilePage.css";

function ProfilePage({
    currentUser,
    onUserUpdate,
    selectedLanguage,
    completedLessons,
    savedWords,
    onBack
}) {
    const [fullName, setFullName] = useState(currentUser?.fullName || "");
    const [email, setEmail] = useState(currentUser?.email || "");

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [profileMessage, setProfileMessage] = useState("");
    const [passwordMessage, setPasswordMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);

    const token = localStorage.getItem("lingualearn-token");

    useEffect(() => {
        setFullName(currentUser?.fullName || "");
        setEmail(currentUser?.email || "");
    }, [currentUser]);

    async function handleProfileUpdate(event) {
        event.preventDefault();
        setProfileMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/users/profile",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ fullName, email })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update profile.");
            }

            onUserUpdate(data.user);
            setProfileMessage("Profile updated successfully!");
        } catch (error) {
            setProfileMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function handlePasswordChange(event) {
        event.preventDefault();
        setPasswordMessage("");

        if (newPassword !== confirmPassword) {
            setPasswordMessage("Your new passwords do not match.");
            return;
        }

        if (newPassword.length < 8) {
            setPasswordMessage("Password must contain at least 8 characters.");
            return;
        }

        setPasswordLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/users/password",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        currentPassword,
                        newPassword
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to change password.");
            }

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setPasswordMessage("Password changed successfully!");
        } catch (error) {
            setPasswordMessage(error.message);
        } finally {
            setPasswordLoading(false);
        }
    }

    const initials = (currentUser?.fullName || "User")
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <main className="profile-page">
            <button className="profile-back-button" onClick={onBack}>
                ← Back
            </button>

            <header className="profile-header">
                <p>YOUR PERSONAL SPACE</p>
                <h1>My Profile</h1>
                <span>Manage your account and follow your learning journey.</span>
            </header>

            <section className="profile-section">
                <div className="profile-section-heading">
                    <span className="profile-section-icon">👤</span>
                    <div>
                        <h2>Personal Information</h2>
                        <p>Your LinguaLearn account details.</p>
                    </div>
                </div>

                <div className="profile-user-card">
                    <div className="profile-avatar">{initials}</div>
                    <div>
                        <h3>{currentUser?.fullName || "User"}</h3>
                        <p>{currentUser?.email || ""}</p>
                        <span>LinguaLearn Member</span>
                    </div>
                </div>

                <form className="profile-form" onSubmit={handleProfileUpdate}>
                    <div className="profile-form-group">
                        <label htmlFor="profile-name">Full Name</label>
                        <input
                            id="profile-name"
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="profile-form-group">
                        <label htmlFor="profile-email">Email Address</label>
                        <input
                            id="profile-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        className="profile-save-button"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : "Save Changes"}
                    </button>

                    {profileMessage && (
                        <p className="profile-status">{profileMessage}</p>
                    )}
                </form>
            </section>

            <section className="profile-section">
                <div className="profile-section-heading">
                    <span className="profile-section-icon">📊</span>
                    <div>
                        <h2>Learning Overview</h2>
                        <p>A quick look at your current learning activity.</p>
                    </div>
                </div>

                <div className="profile-stats">
                    <div className="profile-stat-card">
                        <span>📚</span>
                        <p>Lessons Completed</p>
                        <h3>{completedLessons.length}</h3>
                    </div>

                    <div className="profile-stat-card">
                        <span>♡</span>
                        <p>Saved Words</p>
                        <h3>{savedWords.length}</h3>
                    </div>

                    <div className="profile-stat-card">
                        <span>🌐</span>
                        <p>Learning Language</p>
                        <h3>{selectedLanguage || "Not selected"}</h3>
                    </div>
                </div>

                <div className="profile-progress-info">
                    <div>
                        <strong>Lesson Progress</strong>
                        <span>{completedLessons.length} of 3 lessons</span>
                    </div>

                    <div className="profile-progress-track">
                        <div
                            className="profile-progress-fill"
                            style={{
                                width: `${Math.min(
                                    (completedLessons.length / 3) * 100,
                                    100
                                )}%`
                            }}
                        ></div>
                    </div>
                </div>
            </section>

            <section className="profile-section">
                <div className="profile-section-heading">
                    <span className="profile-section-icon">🔒</span>
                    <div>
                        <h2>Change Password</h2>
                        <p>Update your password to keep your account secure.</p>
                    </div>
                </div>

                <form className="profile-form" onSubmit={handlePasswordChange}>
                    <div className="profile-form-group">
                        <label htmlFor="current-password">Current Password</label>
                        <input
                            id="current-password"
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="profile-form-group">
                        <label htmlFor="new-password">New Password</label>
                        <input
                            id="new-password"
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            minLength={8}
                            required
                        />
                    </div>

                    <div className="profile-form-group">
                        <label htmlFor="confirm-password">Confirm New Password</label>
                        <input
                            id="confirm-password"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            minLength={8}
                            required
                        />
                    </div>

                    <button
                        className="profile-save-button"
                        type="submit"
                        disabled={passwordLoading}
                    >
                        {passwordLoading ? "Updating..." : "Update Password"}
                    </button>

                    {passwordMessage && (
                        <p className="profile-status">{passwordMessage}</p>
                    )}
                </form>
            </section>
        </main>
    );
}

export default ProfilePage;
