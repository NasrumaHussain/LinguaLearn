
import { useState, useEffect } from "react";
import "./LessonPage.css";
import VocabularyPage from "./VocabularyPage";

const languageBanners = {
  korean: "https://tong.visitkorea.or.kr/cms/resource/55/2757855_image2_1.jpg",
  bangla: "https://api.tourexpertsbangladesh.com/files/public/uploads/images/72025/Featured-Image.jpg-2025-08-12T13-27-55.336Z.jpg",
  japanese: "https://cdn.jalan.jp/jalan/images/pict3L/Y6/Y367896/Y367896407.jpg",
  hindi: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/8e/cf/22/caption.jpg?h=-1&s=1&w=1200",
  chinese: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1600",
};

function getLanguageBanner(language) {
  const name = language.toLowerCase();

  if (name.includes("korean")) return languageBanners.korean;
  if (name.includes("bangla")) return languageBanners.bangla;
  if (name.includes("japanese")) return languageBanners.japanese;
  if (name.includes("hindi")) return languageBanners.hindi;
  if (name.includes("chinese") || name.includes("mandarin")) {
    return languageBanners.chinese;
  }

  return languageBanners.korean;
}

function LessonPage({
  language,
  languageId,
  onBack,
  onLessonComplete,
  savedWords,
  onToggleSave
}) {
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(() => {
      try {
          const saved = JSON.parse(
              localStorage.getItem("lingualearn-selected-lesson")
          );

          if (saved && saved.languageId === languageId) {
              return saved.lesson;
          }

          return null;
      } catch {
          return null;
      }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLessons() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/lessons/${languageId}`
        );

        const data = await response.json();

        if (data.success) {
          setLessons(data.lessons);
        } else {
          setError(data.message || "Unable to load lessons.");
        }
      } catch (error) {
        console.error("Error fetching lessons:", error);
        setError("Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    }

    if (languageId) {
      fetchLessons();
    }
  }, [languageId]);

  useEffect(() => {
    if (selectedLesson) {
        localStorage.setItem(
            "lingualearn-selected-lesson",
            JSON.stringify({
                languageId,
                lesson: selectedLesson
            })
          );
      } else {
          localStorage.removeItem("lingualearn-selected-lesson");
      }
  }, [selectedLesson, languageId]);

  if (selectedLesson) {
    return (
      <VocabularyPage
        language={language}
        lesson={selectedLesson.lesson_title}
        onBack={() => setSelectedLesson(null)}
        onComplete={() => onLessonComplete(selectedLesson.lesson_title)}
        savedWords={savedWords}
        onToggleSave={onToggleSave}
      />
    );
  }

  return (
    <div className="lesson-page">
      <button className="back-button" onClick={onBack}>
        ← All Languages
      </button>

      <header
        className="lesson-header"
        style={{
          backgroundImage: `linear-gradient(
            90deg,
            rgba(18, 35, 59, 0.78),
            rgba(18, 35, 59, 0.30)
          ), url("${getLanguageBanner(language)}")`,
        }}
      >
        <p className="lesson-label">YOUR LEARNING JOURNEY</p>
        <h1>Learn {language}</h1>
        <p>
          Start with the basics and build your skills one lesson at a time.
        </p>
      </header>

      <h2 className="lesson-section-title">Beginner Lessons</h2>

      {loading && <p>Loading lessons...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && lessons.length === 0 && (
        <p>No lessons are available for this language yet.</p>
      )}

      <div className="lesson-container">
        {!loading && !error && lessons.map((lesson) => (
          <div className="lesson-card" key={lesson.lesson_id}>
            <span className="lesson-number">
              {String(lesson.lesson_number).padStart(2, "0")}
            </span>

            <h3>{lesson.lesson_title}</h3>
            <p>{lesson.description}</p>

            <button
              className="start-button"
              onClick={() => setSelectedLesson(lesson)}
            >
              Start Learning →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LessonPage;
