
import "./CompletedLessonsPage.css";

function CompletedLessonsPage({ completedLessons, onBack }) {
  return (
    <main className="completed-lessons-page">

      <button className="completed-lessons-back" onClick={onBack}>
        ← Back to Dashboard
      </button>

      <section className="completed-lessons-header">
        <p>YOUR LEARNING PROGRESS</p>
        <h1>Completed Lessons</h1>
        <span>
          You have completed {completedLessons.length} lesson
          {completedLessons.length !== 1 ? "s" : ""}.
        </span>
      </section>

      {completedLessons.length > 0 ? (
        <section className="completed-lessons-list">
          {completedLessons.map((lesson, index) => {
            const lessonTitle =
              typeof lesson === "string" ? lesson : lesson.title;

            const lessonLanguage =
              typeof lesson === "string"
                ? "Language not recorded"
                : lesson.language;

            return (
              <div
                className="completed-lesson-item"
                key={`${lessonTitle}-${lessonLanguage}-${index}`}
              >
                <div className="completed-lesson-number">
                  {index + 1}
                </div>

                <div className="completed-lesson-info">
                  <h3>{lessonTitle}</h3>
                  <p>{lessonLanguage}</p>
                </div>

                <span className="completed-lesson-check">✓</span>
              </div>
            );
          })}
        </section>
      ) : (
        <section className="completed-lessons-empty">
          <div>📚</div>
          <h2>No completed lessons yet</h2>
          <p>
            Your completed lessons will appear here.
            Start learning to build your progress!
          </p>
        </section>
      )}

    </main>
  );
}

export default CompletedLessonsPage;
