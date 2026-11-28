
import "./DashboardPage.css";
import ProgressCard from "../components/ProgressCard";

function DashboardPage({
  selectedLanguage,
  completedLessons,
  savedWords,
  onContinueLearning,
  onShowCompletedLessons,
  onShowSavedWords,
}) {
  return (
    <main className="dashboard-page">

      <section className="dashboard-header">
        <p className="dashboard-label">YOUR LEARNING SPACE</p>
        <h1>Welcome to your dashboard.</h1>
        <p>
          Keep track of your progress and continue your
          language-learning journey.
        </p>
      </section>

      <section className="dashboard-stats">

        <button
          className="dashboard-stat-card dashboard-stat-clickable"
          onClick={onShowCompletedLessons}
          aria-label="View completed lessons"
        >
          <div className="dashboard-stat-icon">📚</div>
          <span>Lessons Completed</span>
          <h2>{completedLessons.length}</h2>
          <p>View your completed lessons →</p>
        </button>

        <button
          className="dashboard-stat-card dashboard-stat-clickable"
          onClick={onShowSavedWords}
          aria-label="View saved words"
        >
          <div className="dashboard-stat-icon">♡</div>
          <span>Saved Words</span>
          <h2>{savedWords.length}</h2>
          <p>View your vocabulary collection →</p>
        </button>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon">🌐</div>
          <span>Learning Language</span>
          <h2>{selectedLanguage || "Not selected"}</h2>
          <p>Your current learning choice</p>
        </div>

      </section>

      <section className="dashboard-progress">
        <h2>Your Overall Progress</h2>

        <ProgressCard
          completed={completedLessons.length}
          total={3}
        />
      </section>

      <section className="continue-learning">
        <div>
          <p className="dashboard-label">PICK UP WHERE YOU LEFT OFF</p>
          <h2>Ready for your next lesson?</h2>
          <p>
            Continue learning and build your vocabulary
            one step at a time.
          </p>
        </div>

        <button onClick={onContinueLearning}>
          Continue Learning →
        </button>
      </section>

    </main>
  );
}

export default DashboardPage;
