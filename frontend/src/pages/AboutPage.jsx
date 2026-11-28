
import "./AboutPage.css";
import { useState } from "react";

function AboutPage({
    onBack,
    onLessons,
    onSentences,
    onSavedWords,
    onPractice,
    onDashboard,
    onAIChat
}) {

  const [feedback, setFeedback] = useState("");
  const [feedbackStatus, setFeedbackStatus] = useState("");
  const [feedbackLoading, setFeedbackLoading] = useState(false);

      
      async function handleFeedbackSubmit(event) {
          event.preventDefault();

          if (!feedback.trim()) return;

          setFeedbackLoading(true);
          setFeedbackStatus("");

          try {
              const token = localStorage.getItem("lingualearn-token");

              const response = await fetch("http://localhost:5000/api/feedback", {
                  method: "POST",
                  headers: {
                      "Content-Type": "application/json",
                      Authorization: `Bearer ${token}`
                  },
                  body: JSON.stringify({
                      message: feedback.trim()
                  })
              });

              const data = await response.json();

              if (!response.ok) {
                  throw new Error(data.message || "Unable to send feedback.");
              }

              setFeedback("");
              setFeedbackStatus("success");
          } catch (error) {
              setFeedbackStatus("error");
          } finally {
              setFeedbackLoading(false);
          }
      }

    const features = [
        {
            icon: "📚",
            title: "Interactive Lessons",
            description:
                "Explore organized lessons and learn useful vocabulary at your own pace.",
            action: onLessons
        },
        {
            icon: "💬",
            title: "Everyday Sentences",
            description:
                "Understand practical expressions and sentences used in daily conversations.",
            action: onSentences
        },
        {
            icon: "⭐",
            title: "Saved Words",
            description:
                "Save important vocabulary and revisit the words you want to remember.",
            action: onSavedWords
        },
        {
            icon: "✍️",
            title: "Practice Quizzes",
            description:
                "Test your knowledge with vocabulary and sentence-based practice.",
            action: onPractice
        },
        {
            icon: "📊",
            title: "Learning Progress",
            description:
                "Keep track of your completed lessons and quiz performance.",
            action: onDashboard
        },
        {
            icon: "🤖",
            title: "AI Language Tutor",
            description:
                "Practice conversations with an AI tutor and receive helpful corrections.",
            action: onAIChat
        }
    ];

    const languages = [
        { flag: "🇰🇷", name: "Korean" },
        { flag: "🇧🇩", name: "Bangla" },
        { flag: "🇯🇵", name: "Japanese" },
        { flag: "🇮🇳", name: "Hindi" },
        { flag: "🇨🇳", name: "Chinese (Mandarin)" }
    ];

    return (
        <main className="about-page">
            <button className="about-back-button" onClick={onBack}>
                ← Back
            </button>

            <section className="about-hero">
                <span className="about-icon">📖</span>
                <p className="about-eyebrow">WELCOME TO LINGUALEARN</p>
                <h1>Discover the Joy of Learning Languages</h1>
                <p className="about-hero-description">
                    Learn new words, understand everyday conversations,
                    and build your language skills one step at a time.
                </p>
            </section>

            <section className="about-introduction">
                <span className="about-section-label">WHO WE ARE</span>
                <h2>About LinguaLearn</h2>
                <p>
                    LinguaLearn is a language-learning platform designed
                    to make learning new languages simple, engaging, and
                    accessible. It brings together lessons, vocabulary,
                    everyday sentences, quizzes, progress tracking, and
                    AI-powered conversation practice in one place.
                </p>
            </section>

            <section className="about-section">
                <div className="about-section-heading">
                    <span className="about-section-label">EXPLORE THE PLATFORM</span>
                    <h2>What You Can Do</h2>
                    <p>
                        Everything you need to support your language-learning journey.
                    </p>
                </div>

                <div className="about-features">
                    {features.map((feature, index) => (
                        <div
                            className="about-feature-card"
                            key={index}
                            onClick={feature.action}
                            role="button"
                            tabIndex={0}
                            style={{ cursor: "pointer" }}
                            onKeyDown={(event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                    event.preventDefault();
                                    feature.action?.();
                                }
                            }}
                        >
                            <span className="about-feature-icon">
                                {feature.icon}
                            </span>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="about-section about-language-section">
                <div className="about-section-heading">
                    <span className="about-section-label">LEARN YOUR WAY</span>
                    <h2>Languages Available</h2>
                    <p>
                        Choose from five languages and explore their vocabulary
                        and everyday expressions.
                    </p>
                </div>

                <div className="about-languages">
                    {languages.map((language) => (
                        <div className="about-language-item" key={language.name}>
                            <span>{language.flag}</span>
                            <span>{language.name}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="about-approach">
                <span className="about-section-label">OUR APPROACH</span>
                <h2>Small Steps, Meaningful Progress</h2>
                <p>
                    Learning a language takes time and consistent practice.
                    LinguaLearn brings together structured lessons, useful
                    vocabulary, sentence learning, interactive quizzes,
                    and AI conversation practice to help learners develop
                    their skills through regular learning.
                </p>
            </section>

            <section className="about-support">
                <div className="about-section-heading">
                    <span className="about-section-label">WE'RE HERE TO HELP</span>
                    <h2>Contact & Support</h2>
                    <p>
                        Have a question, need help, or want to share an idea?
                        We'd love to hear from you.
                    </p>
                </div>

                <div className="about-support-grid">

                    <div className="about-support-card">
                        <h3>Contact Us <span className="about-support-icon">📧</span></h3>
                        <p>Get in touch with the LinguaLearn team.</p>
                        <a href="mailto:support@lingualearn.com">
                            support@lingualearn.com
                        </a>
                    </div>

                    <div className="about-support-card">
                        <h3>Help & Support <span className="about-support-icon">❓</span></h3>
                        <p>Find answers to some common questions.</p>

                        <div className="about-faq">
                            <details>
                                <summary>How do I start learning?</summary>
                                <p>Choose a language from the home page and explore its available lessons.</p>
                            </details>

                            <details>
                                <summary>How can I save words?</summary>
                                <p>Use the save option beside vocabulary words to revisit them later.</p>
                            </details>

                            <details>
                                <summary>Where can I see my progress?</summary>
                                <p>Visit your Dashboard to view your learning progress.</p>
                            </details>

                            <details>
                                <summary>How do I use the AI tutor?</summary>
                                <p>Open AI Chat, select your language and level, and start a conversation.</p>
                            </details>

                            <details>
                                <summary>Can I change my language?</summary>
                                <p>Return to the home page and choose another language.</p>
                            </details>
                        </div>
                    </div>

                    <div className="about-support-card about-feedback-card">
                        <h3>Share Your Feedback <span className="about-support-icon">💌</span></h3>
                        <p>
                            Have suggestions or found something that needs improvement?
                            Let us know!
                        </p>

                        
                      <form onSubmit={handleFeedbackSubmit}>
                          <textarea
                              name="feedback"
                              value={feedback}
                              onChange={(event) => setFeedback(event.target.value)}
                              placeholder="Write your feedback here..."
                              required
                              rows="4"
                              disabled={feedbackLoading}
                          />

                          <button type="submit" disabled={feedbackLoading}>
                              {feedbackLoading ? "Sending..." : "Send Feedback →"}
                          </button>

                          {feedbackStatus === "success" && (
                              <div className="feedback-success">
                                  <span>🎉</span>
                                  <h4>Thank You for Your Feedback!</h4>
                                  <p>
                                      Your feedback has been successfully submitted and received.
                                      We appreciate your help in improving LinguaLearn!
                                  </p>
                              </div>
                          )}

                          {feedbackStatus === "error" && (
                              <p className="feedback-error">
                                  Sorry, we couldn't submit your feedback. Please try again.
                              </p>
                          )}
                      </form>

                    </div>

                </div>
</section>

            <footer className="about-footer">
                <span>📖</span>
                <p>LinguaLearn — Learn a little every day.</p>
                <span className="about-footer-small">
                    Made for curious minds and lifelong learners. ✨
                </span>
            </footer>
        </main>
    );
}

export default AboutPage;
