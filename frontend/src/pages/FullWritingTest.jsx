
import { useEffect, useState } from "react";
import "./FullReadingTest.css";
import "./FullWritingTest.css";

const TEST_DURATION = 50 * 60;
const PREPARATION_DURATION = 2 * 60;

const writingTasks = {
    Korean: [
        {
            title: "Task 1 · Message Writing",
            prompt: "친구에게 편지를 쓰세요. 최근에 시작한 새로운 취미에 대해 설명하고, 그 취미를 시작한 이유와 앞으로의 계획을 이야기하세요.",
            instruction: "주어진 주제에 맞게 자신의 생각을 자연스럽고 논리적으로 작성하세요.",
            minimum: 150
        },
        {
            title: "Task 2 · Essay Writing",
            prompt: "많은 사람들은 외국어를 배우는 것이 미래에 중요하다고 생각합니다. 외국어 학습의 장점에 대해 자신의 의견을 쓰고 그 이유를 설명하세요.",
            instruction: "자신의 의견과 이유를 구체적인 예와 함께 작성하세요.",
            minimum: 220
        }
    ],

    Bangla: [
        {
            title: "Task 1 · Message Writing",
            prompt: "তোমার বন্ধুকে একটি চিঠি লেখো। তোমার সাম্প্রতিক কোনো ভ্রমণের অভিজ্ঞতা বর্ণনা করো এবং সেখানে কী কী ভালো লেগেছে তা জানাও।",
            instruction: "বিষয় অনুযায়ী নিজের অভিজ্ঞতা ও অনুভূতি সুন্দরভাবে প্রকাশ করো।",
            minimum: 50
        },
        {
            title: "Task 2 · Essay Writing",
            prompt: "শিক্ষার্থীদের জীবনে প্রযুক্তির ব্যবহার কতটা গুরুত্বপূর্ণ? প্রযুক্তির সুবিধা ও অসুবিধা আলোচনা করে নিজের মতামত লেখো।",
            instruction: "যুক্তি ও প্রাসঙ্গিক উদাহরণ ব্যবহার করে একটি সুসংগঠিত লেখা তৈরি করো।",
            minimum: 100
        }
    ],

    Japanese: [
        {
            title: "Task 1 · Message Writing",
            prompt: "友達に手紙を書いてください。最近始めた新しい趣味について説明し、始めた理由やこれからの計画について書いてください。",
            instruction: "テーマに合わせて、自分の考えや経験を自然に書いてください。",
            minimum: 50
        },
        {
            title: "Task 2 · Essay Writing",
            prompt: "外国語を学ぶことは、将来どのように役立つと思いますか。自分の意見とその理由を、具体的な例を使って説明してください。",
            instruction: "自分の意見を明確にし、理由や例を使って文章をまとめてください。",
            minimum: 100
        }
    ],

    Hindi: [
        {
            title: "Task 1 · Message Writing",
            prompt: "अपने मित्र को एक पत्र लिखिए। अपनी हाल की यात्रा के बारे में बताइए और समझाइए कि आपको वहाँ क्या अच्छा लगा।",
            instruction: "विषय के अनुसार अपने अनुभव और विचार स्पष्ट रूप से लिखिए।",
            minimum: 50
        },
        {
            title: "Task 2 · Essay Writing",
            prompt: "विद्यार्थियों के जीवन में तकनीक का क्या महत्व है? तकनीक के लाभ और हानियों पर चर्चा करते हुए अपने विचार लिखिए।",
            instruction: "अपने विचारों को कारणों और उचित उदाहरणों के साथ व्यवस्थित रूप से प्रस्तुत कीजिए।",
            minimum: 100
        }
    ],

    "Chinese (Mandarin)": [
        {
            title: "Task 1 · Message Writing",
            prompt: "请给你的朋友写一封信，介绍你最近开始的一项新爱好，并说明你为什么喜欢它以及你将来的计划。",
            instruction: "请围绕主题，自然、清楚地表达自己的经历和想法。",
            minimum: 50
        },
        {
            title: "Task 2 · Essay Writing",
            prompt: "你认为学习外语对未来有什么帮助？请表达自己的观点，并用具体的理由和例子进行说明。",
            instruction: "请清楚地表达自己的观点，并用合理的理由和例子组织文章。",
            minimum: 100
        }
    ]
};

function createInitialProgress() {
    return {
        answers: ["", ""],
        currentTask: 0,
        timeLeft: TEST_DURATION,
        preparationTimeLeft: PREPARATION_DURATION,
        examStarted: false,
        instructionsDismissed: false,
        submitted: false
    };
}

function loadProgress(language) {
    try {
        const saved = localStorage.getItem(
            `lingualearn-full-writing-${language}`
        );

        if (!saved) return createInitialProgress();

        const parsed = JSON.parse(saved);

        return {
            ...createInitialProgress(),
            ...parsed,
            answers: Array.isArray(parsed.answers)
                ? [
                    String(parsed.answers[0] || ""),
                    String(parsed.answers[1] || "")
                ]
                : ["", ""],
            currentTask: Math.max(
                0,
                Math.min(Number(parsed.currentTask) || 0, 1)
            ),
            timeLeft: Math.max(
                0,
                Math.min(Number(parsed.timeLeft) || 0, TEST_DURATION)
            ),
            preparationTimeLeft: Math.max(
                0,
                Math.min(
                    Number(parsed.preparationTimeLeft ?? PREPARATION_DURATION),
                    PREPARATION_DURATION
                )
            ),
            examStarted: parsed.examStarted === true,
            instructionsDismissed: parsed.instructionsDismissed === true,
            submitted: parsed.submitted === true
        };
    } catch (error) {
        console.error("Could not load writing test progress:", error);
        return createInitialProgress();
    }
}

function countWords(text, language) {
    const trimmed = text.trim();

    if (!trimmed) return 0;

    // Chinese and Japanese do not normally separate words with spaces.
    if (
        language === "Japanese" ||
        language === "Chinese (Mandarin)"
    ) {
        try {
            const locale = language === "Japanese" ? "ja" : "zh";
            const segmenter = new Intl.Segmenter(locale, {
                granularity: "word"
            });

            return [...segmenter.segment(trimmed)].filter(
                segment => segment.isWordLike
            ).length;
        } catch (error) {
            return Array.from(trimmed).length;
        }
    }

    return trimmed.split(/\s+/).filter(Boolean).length;
}

function FullWritingTest({ language, onBack }) {
    const [progress, setProgress] = useState(
        () => loadProgress(language)
    );

    const storageKey = `lingualearn-full-writing-${language}`;
    const tasks = writingTasks[language] || writingTasks.Korean;
    const currentTask = tasks[progress.currentTask];

    const totalWords = progress.answers.reduce(
        (total, answer) => total + countWords(answer, language),
        0
    );

    const completedTasks = progress.answers.filter(
        answer => answer.trim().length > 0
    ).length;

    const meetsMinimumRequirements = progress.answers.every(
        (answer, index) =>
            countWords(answer, language) >= tasks[index].minimum
    );

    function saveProgress(nextProgress) {
        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(nextProgress)
            );
        } catch (error) {
            console.error("Could not save writing test progress:", error);
        }

        setProgress(nextProgress);
    }

    useEffect(() => {
        setProgress(loadProgress(language));
    }, [language]);

    // Preparation countdown and examination timer.
    useEffect(() => {
        if (progress.submitted) return;

        const timer = setInterval(() => {
            setProgress(previous => {
                if (previous.submitted) return previous;

                let updated;

                if (!previous.examStarted) {
                    if (previous.preparationTimeLeft <= 1) {
                        updated = {
                            ...previous,
                            preparationTimeLeft: 0,
                            examStarted: true,
                            instructionsDismissed: true,
                            timeLeft: TEST_DURATION
                        };
                    } else {
                        updated = {
                            ...previous,
                            preparationTimeLeft:
                                previous.preparationTimeLeft - 1
                        };
                    }
                } else {
                    if (previous.timeLeft <= 1) {
                        updated = {
                            ...previous,
                            timeLeft: 0,
                            submitted: true
                        };
                    } else {
                        updated = {
                            ...previous,
                            timeLeft: previous.timeLeft - 1
                        };
                    }
                }

                try {
                    localStorage.setItem(
                        storageKey,
                        JSON.stringify(updated)
                    );
                } catch (error) {
                    console.error("Could not save writing test progress:", error);
                }

                return updated;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [progress.submitted, storageKey]);

    function updateAnswer(value) {
        if (progress.submitted) return;

        const updatedAnswers = [...progress.answers];
        updatedAnswers[progress.currentTask] = value;

        saveProgress({
            ...progress,
            answers: updatedAnswers
        });
    }

    function goToTask(index) {
        saveProgress({
            ...progress,
            currentTask: Math.max(0, Math.min(index, 1))
        });
    }

    function startExam() {
        if (progress.examStarted || progress.submitted) return;

        saveProgress({
            ...progress,
            examStarted: true,
            instructionsDismissed: true,
            timeLeft: TEST_DURATION
        });
    }

    function dismissInstructions() {
        saveProgress({
            ...progress,
            instructionsDismissed: true
        });
    }

    function submitTest() {
        if (!progress.examStarted || progress.submitted) return;

        if (!meetsMinimumRequirements) {
            window.alert(
                "Please complete both writing tasks with their required minimum word counts before submitting."
            );
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to submit your Writing Examination? You cannot change your responses afterward."
        );

        if (!confirmed) return;

        saveProgress({
            ...progress,
            submitted: true
        });
    }

    function closeInstructions() {
        const confirmed = window.confirm(
            "Are you sure you want to leave the Writing Examination instructions? Your examination has not started, so no attempt will be used."
        );

        if (!confirmed) return;

        localStorage.removeItem(storageKey);
        onBack();
    }

    function exitTest() {
        const confirmed = window.confirm(
            "End your exam?\n\nLeaving now will terminate your current attempt. Your attempt will be terminated, and you won't be able to restart this same test.\n\nAre you sure you want to exit?"
        );

        if (!confirmed) return;

        localStorage.setItem(
            `lingualearn-full-writing-terminated-${language}`,
            "true"
        );

        localStorage.removeItem(storageKey);

        onBack();
    }

    const displayedTime = progress.examStarted
        ? progress.timeLeft
        : progress.preparationTimeLeft;

    const minutes = Math.floor(displayedTime / 60);
    const seconds = displayedTime % 60;

    if (progress.submitted) {
        return (
            <section className="full-reading">
                <div className="full-result-card">
                    <div className="full-result-icon">✍️</div>
                    <p className="full-eyebrow">MOCK TEST COMPLETED</p>
                    <h1>Your Writing Responses</h1>

                    <div className="writing-result-summary">
                        <div>
                            <strong>{completedTasks}/2</strong>
                            <span>Tasks attempted</span>
                        </div>

                        <div>
                            <strong>{totalWords}</strong>
                            <span>Total words</span>
                        </div>
                    </div>

                    <p>
                        Your examination has been submitted. Review your
                        responses below.
                    </p>

                    <div className="writing-result-list">
                        {tasks.map((task, index) => (
                            <article
                                className="writing-result-item"
                                key={index}
                            >
                                <div className="writing-result-heading">
                                    <h2>{task.title}</h2>
                                    <span>
                                        {countWords(progress.answers[index], language)} words
                                    </span>
                                </div>

                                <p className="writing-result-prompt">
                                    {task.prompt}
                                </p>

                                <div className="writing-submitted-answer">
                                    {progress.answers[index].trim()
                                        ? progress.answers[index]
                                        : "No response submitted for this task."}
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="full-actions">
                        <button onClick={onBack}>
                            Back to Exam Preparation
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="full-reading writing-test">

            {!progress.instructionsDismissed && !progress.submitted && (
                <div className="exam-instructions-overlay">
                    <div className="exam-instructions-modal">

                        <button
                            className="exam-instructions-close"
                            onClick={closeInstructions}
                            aria-label="Close examination instructions"
                            type="button"
                        >
                            ×
                        </button>

                        <div className="exam-instructions-icon">✍️</div>

                        <p>PREMIUM MOCK EXAM</p>
                        <h2>Writing Examination Instructions</h2>

                        <p className="exam-instructions-description">
                            You are about to begin your two-task Writing
                            Examination. Please read the instructions carefully.
                        </p>

                        <div className="exam-instruction-detail">
                            <span>Preparation time</span>
                            <strong>2 minutes</strong>
                        </div>

                        <div className="exam-instruction-detail">
                            <span>Examination duration</span>
                            <strong>50 minutes</strong>
                        </div>

                        <div className="exam-instruction-detail">
                            <span>Writing tasks</span>
                            <strong>2 tasks</strong>
                        </div>

                        <ul>
                            <li>Read both writing prompts carefully.</li>
                            <li>You may review the tasks and plan your responses during preparation.</li>
                            <li>The examination starts automatically when preparation time expires.</li>
                            <li>You can move between the two tasks during the examination.</li>
                            <li>Your responses are saved automatically if you refresh the page.</li>
                            <li>The examination timer cannot be paused once started.</li>
                        </ul>

                        <button
                            className="exam-instructions-start"
                            onClick={startExam}
                        >
                            Start Examination Now →
                        </button>

                        <button
                            className="exam-instructions-review"
                            onClick={dismissInstructions}
                        >
                            Review Writing Tasks First
                        </button>
                    </div>
                </div>
            )}

            <header className="full-test-header">
                <div>
                    <p className="full-eyebrow">PREMIUM MOCK EXAM</p>
                    <h1>Full Writing Test</h1>
                    <span>{language} · 2 Tasks · 50 Minutes</span>
                </div>

                <button
                    className="full-exit-button"
                    onClick={exitTest}
                >
                    ← Exit Test
                </button>

                <div
                    className={`full-timer ${
                        progress.examStarted && progress.timeLeft < 300
                            ? "timer-warning"
                            : ""
                    }`}
                >
                    <span>
                        {progress.examStarted
                            ? "EXAM TIME REMAINING"
                            : "PREPARATION TIME"}
                    </span>

                    <strong>
                        {String(minutes).padStart(2, "0")}:
                        {String(seconds).padStart(2, "0")}
                    </strong>
                </div>
            </header>

            <div className="full-progress-card">
                <div>
                    <span>Test progress</span>
                    <strong>{completedTasks}/2 tasks attempted</strong>
                </div>

                <div className="full-progress-track">
                    <div
                        style={{
                            width: `${(completedTasks / 2) * 100}%`
                        }}
                    />
                </div>
            </div>

            {!progress.examStarted && (
                <div className="exam-preparation-banner">
                    <div>
                        <strong>Preparation Period</strong>
                        <p>
                            Review both writing tasks and plan your responses.
                            The examination will begin automatically when time expires.
                        </p>
                    </div>

                    <button onClick={startExam}>
                        Start Examination →
                    </button>
                </div>
            )}

            <div className="writing-test-layout">
                <div className="writing-task-area">
                    <div className="writing-task-tabs">
                        {tasks.map((task, index) => (
                            <button
                                key={index}
                                className={
                                    progress.currentTask === index
                                        ? "writing-task-tab active"
                                        : "writing-task-tab"
                                }
                                onClick={() => goToTask(index)}
                            >
                                <span>Task {index + 1}</span>
                                {progress.answers[index].trim() && (
                                    <span className="writing-task-complete">
                                        ✓
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    <article className="writing-prompt-card">
                        <div className="writing-prompt-heading">
                            <span>WRITING PROMPT</span>
                            <span>Task {progress.currentTask + 1} of 2</span>
                        </div>

                        <h2>{currentTask.title}</h2>
                        <p>{currentTask.prompt}</p>

                        <div className="writing-task-instruction">
                            {currentTask.instruction}
                        </div>

                        <div className="writing-word-target">
                            Minimum required: {currentTask.minimum} words
                        </div>
                    </article>

                    <article className="writing-answer-card">
                        <div className="writing-answer-heading">
                            <div>
                                <h2>Your Response</h2>
                                <p>Write your answer in the selected language.</p>
                            </div>

                            <div className="writing-word-counter">
                                <strong>
                                    {countWords(
                                        progress.answers[progress.currentTask],
                                        language
                                    )}
                                </strong>
                                <span>Words</span>
                            </div>

                            <div className="writing-word-status">
                                {countWords(
                                    progress.answers[progress.currentTask],
                                    language
                                ) >= currentTask.minimum
                                    ? "✓ Minimum word requirement reached"
                                    : `${currentTask.minimum - countWords(
                                        progress.answers[progress.currentTask],
                                        language
                                    )} more words needed`}
                            </div>
                        </div>

                        <textarea
                            value={progress.answers[progress.currentTask]}
                            onChange={event => updateAnswer(event.target.value)}
                            placeholder="Start writing your response here..."
                            disabled={progress.submitted}
                        />

                        <div className="writing-save-note">
                            <span>✓</span>
                            Your response is saved automatically.
                        </div>
                    </article>

                    <div className="writing-task-navigation">
                        <button
                            onClick={() => goToTask(0)}
                            disabled={progress.currentTask === 0}
                        >
                            ← Previous Task
                        </button>

                        {progress.currentTask === 0 ? (
                            <button onClick={() => goToTask(1)}>
                                Next Task →
                            </button>
                        ) : (
                            <button
                                className="writing-submit-button"
                                onClick={submitTest}
                                disabled={!progress.examStarted || !meetsMinimumRequirements}
                            >
                                Submit Examination →
                            </button>
                        )}
                    </div>
                </div>

                <aside className="writing-task-sidebar">
                    <h3>Writing Overview</h3>
                    <p>Track your progress across both tasks.</p>

                    {tasks.map((task, index) => (
                        <button
                            key={index}
                            className={
                                progress.currentTask === index
                                    ? "writing-sidebar-task active"
                                    : "writing-sidebar-task"
                            }
                            onClick={() => goToTask(index)}
                        >
                            <span>
                                <strong>Task {index + 1}</strong>
                                <small>
                                    {countWords(progress.answers[index], language)} words
                                </small>
                            </span>

                            <span>
                                {progress.answers[index].trim()
                                    ? "✓"
                                    : "○"}
                            </span>
                        </button>
                    ))}

                    <div className="writing-sidebar-total">
                        <span>Total words written</span>
                        <strong>{totalWords}</strong>
                    </div>

                    <button
                        className="full-submit-button"
                        onClick={submitTest}
                        disabled={!progress.examStarted}
                    >
                        Submit Full Test
                    </button>
                </aside>
            </div>
        </section>
    );
}

export default FullWritingTest;
