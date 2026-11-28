
import { useState } from "react";
import "./ExamPreparationPage.css";
import FullReadingTest from "./FullReadingTest";
import FullWritingTest from "./FullWritingTest";

const languages = [
    { name: "Korean", flag: "🇰🇷" },
    { name: "Bangla", flag: "🇧🇩" },
    { name: "Japanese", flag: "🇯🇵" },
    { name: "Hindi", flag: "🇮🇳" },
    { name: "Chinese (Mandarin)", flag: "🇨🇳" },
];

const readingSamples = {
    Korean: {
        passage: "안녕하세요. 저는 미나입니다. 저는 서울에 살아요. 매일 아침 7시에 일어나서 학교에 갑니다. 학교에서 한국어를 공부하고 친구들과 점심을 먹습니다.",
        passageTranslation: "Hello. I am Mina. I live in Seoul. Every morning, I wake up at 7 and go to school. I study Korean at school and eat lunch with my friends.",
        questions: [
            {
                question: "미나는 어디에 살아요?",
                translation: "Where does Mina live?",
                options: [
                    { text: "서울", translation: "Seoul" },
                    { text: "부산", translation: "Busan" },
                    { text: "제주", translation: "Jeju" }
                ],
                correct: 0
            },
            {
                question: "미나는 몇 시에 일어나요?",
                translation: "What time does Mina wake up?",
                options: [
                    { text: "7시", translation: "7 o'clock" },
                    { text: "6시", translation: "6 o'clock" },
                    { text: "8시", translation: "8 o'clock" }
                ],
                correct: 0
            },
            {
                question: "미나는 학교에서 무엇을 공부해요?",
                translation: "What does Mina study at school?",
                options: [
                    { text: "한국어", translation: "Korean" },
                    { text: "영어", translation: "English" },
                    { text: "일본어", translation: "Japanese" }
                ],
                correct: 0
            }
        ]
    },

    Bangla: {
        passage: "আমার নাম মিনা। আমি ঢাকায় থাকি। প্রতিদিন সকালে সাতটায় ঘুম থেকে উঠি এবং বিশ্ববিদ্যালয়ে যাই। সেখানে আমি বাংলা পড়ি এবং বন্ধুদের সঙ্গে দুপুরের খাবার খাই।",
        passageTranslation: "My name is Mina. I live in Dhaka. Every morning, I wake up at seven and go to university. There, I study Bangla and eat lunch with my friends.",
        questions: [
            {
                question: "মিনা কোথায় থাকে?",
                translation: "Where does Mina live?",
                options: [
                    { text: "ঢাকায়", translation: "In Dhaka" },
                    { text: "চট্টগ্রামে", translation: "In Chattogram" },
                    { text: "সিলেটে", translation: "In Sylhet" }
                ],
                correct: 0
            },
            {
                question: "মিনা কখন ঘুম থেকে ওঠে?",
                translation: "When does Mina wake up?",
                options: [
                    { text: "সাতটায়", translation: "At seven" },
                    { text: "ছয়টায়", translation: "At six" },
                    { text: "আটটায়", translation: "At eight" }
                ],
                correct: 0
            },
            {
                question: "মিনা বিশ্ববিদ্যালয়ে কী পড়ে?",
                translation: "What does Mina study at university?",
                options: [
                    { text: "বাংলা", translation: "Bangla" },
                    { text: "ইংরেজি", translation: "English" },
                    { text: "জাপানি", translation: "Japanese" }
                ],
                correct: 0
            }
        ]
    },

    Japanese: {
        passage: "こんにちは。私はミナです。東京に住んでいます。毎朝7時に起きて、学校へ行きます。学校で日本語を勉強して、友達と昼ご飯を食べます。",
        passageTranslation: "Hello. I am Mina. I live in Tokyo. Every morning, I wake up at 7 and go to school. I study Japanese at school and eat lunch with my friends.",
        questions: [
            {
                question: "ミナはどこに住んでいますか。",
                translation: "Where does Mina live?",
                options: [
                    { text: "東京", translation: "Tokyo" },
                    { text: "大阪", translation: "Osaka" },
                    { text: "京都", translation: "Kyoto" }
                ],
                correct: 0
            },
            {
                question: "ミナは何時に起きますか。",
                translation: "What time does Mina wake up?",
                options: [
                    { text: "7時", translation: "7 o'clock" },
                    { text: "6時", translation: "6 o'clock" },
                    { text: "8時", translation: "8 o'clock" }
                ],
                correct: 0
            },
            {
                question: "ミナは学校で何を勉強しますか。",
                translation: "What does Mina study at school?",
                options: [
                    { text: "日本語", translation: "Japanese" },
                    { text: "英語", translation: "English" },
                    { text: "韓国語", translation: "Korean" }
                ],
                correct: 0
            }
        ]
    },

    Hindi: {
        passage: "नमस्ते। मेरा नाम मीना है। मैं दिल्ली में रहती हूँ। मैं हर सुबह सात बजे उठती हूँ और स्कूल जाती हूँ। स्कूल में मैं हिंदी पढ़ती हूँ और अपने दोस्तों के साथ दोपहर का खाना खाती हूँ।",
        passageTranslation: "Hello. My name is Meena. I live in Delhi. Every morning, I wake up at seven and go to school. At school, I study Hindi and eat lunch with my friends.",
        questions: [
            {
                question: "मीना कहाँ रहती है?",
                translation: "Where does Meena live?",
                options: [
                    { text: "दिल्ली", translation: "Delhi" },
                    { text: "मुंबई", translation: "Mumbai" },
                    { text: "जयपुर", translation: "Jaipur" }
                ],
                correct: 0
            },
            {
                question: "मीना कितने बजे उठती है?",
                translation: "What time does Meena wake up?",
                options: [
                    { text: "सात बजे", translation: "At seven" },
                    { text: "छह बजे", translation: "At six" },
                    { text: "आठ बजे", translation: "At eight" }
                ],
                correct: 0
            },
            {
                question: "मीना स्कूल में क्या पढ़ती है?",
                translation: "What does Meena study at school?",
                options: [
                    { text: "हिंदी", translation: "Hindi" },
                    { text: "अंग्रेज़ी", translation: "English" },
                    { text: "जापानी", translation: "Japanese" }
                ],
                correct: 0
            }
        ]
    },

    "Chinese (Mandarin)": {
        passage: "你好！我叫米娜。我住在北京。每天早上七点，我起床去学校。在学校，我学习中文，和朋友一起吃午饭。",
        passageTranslation: "Hello! My name is Mina. I live in Beijing. Every morning at seven, I get up and go to school. At school, I study Chinese and eat lunch with my friends.",
        questions: [
            {
                question: "米娜住在哪里？",
                translation: "Where does Mina live?",
                options: [
                    { text: "北京", translation: "Beijing" },
                    { text: "上海", translation: "Shanghai" },
                    { text: "广州", translation: "Guangzhou" }
                ],
                correct: 0
            },
            {
                question: "米娜早上几点起床？",
                translation: "What time does Mina wake up?",
                options: [
                    { text: "七点", translation: "Seven o'clock" },
                    { text: "六点", translation: "Six o'clock" },
                    { text: "八点", translation: "Eight o'clock" }
                ],
                correct: 0
            },
            {
                question: "米娜在学校学习什么？",
                translation: "What does Mina study at school?",
                options: [
                    { text: "中文", translation: "Chinese" },
                    { text: "英语", translation: "English" },
                    { text: "日语", translation: "Japanese" }
                ],
                correct: 0
            }
        ]
    }
};

const writingSamples = {
    Korean: {
        prompt: "자기소개를 하고 평소의 하루 일과에 대해 쓰세요.",
        translation: "Introduce yourself and write about your usual daily routine."
    },
    Bangla: {
        prompt: "নিজের পরিচয় দিন এবং আপনার প্রতিদিনের কাজ সম্পর্কে লিখুন।",
        translation: "Introduce yourself and write about your daily activities."
    },
    Japanese: {
        prompt: "自己紹介をして、普段の一日の過ごし方について書いてください。",
        translation: "Introduce yourself and write about how you usually spend your day."
    },
    Hindi: {
        prompt: "अपना परिचय दीजिए और अपनी दैनिक दिनचर्या के बारे में लिखिए।",
        translation: "Introduce yourself and write about your daily routine."
    },
    "Chinese (Mandarin)": {
        prompt: "请介绍一下自己，并写一写你平时的一天。",
        translation: "Introduce yourself and write about a typical day in your life."
    }
};

function ExamPreparationPage({ onBack, isPremium, onUpgrade }) {

    const [selectedCategory, setSelectedCategory] = useState(
        () => localStorage.getItem("lingualearn-exam-category") || ""
    );

    const [selectedLanguage, setSelectedLanguage] = useState(
        () => localStorage.getItem("lingualearn-exam-language") || ""
    );

    const [selectedTest, setSelectedTest] = useState(
        () => localStorage.getItem("lingualearn-exam-test") || ""
    );

    const [answers, setAnswers] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("lingualearn-reading-answers")
            ) || {};
        } catch {
            return {};
        }
    });

    const [submitted, setSubmitted] = useState(
        () => localStorage.getItem("lingualearn-reading-submitted") === "true"
    );

    const [writingAnswer, setWritingAnswer] = useState(
        () => localStorage.getItem(
            `lingualearn-writing-answer-${localStorage.getItem("lingualearn-exam-language") || ""}`
        ) || ""
    );

    const [writingSubmitted, setWritingSubmitted] = useState(
        () => localStorage.getItem(
            `lingualearn-writing-submitted-${localStorage.getItem("lingualearn-exam-language") || ""}`
        ) === "true"
    );


    function chooseCategory(category) {
        setSelectedCategory(category);
        setSelectedLanguage("");
        setSelectedTest("");

        localStorage.setItem("lingualearn-exam-category", category);
        localStorage.removeItem("lingualearn-exam-language");
        localStorage.removeItem("lingualearn-exam-test");
    }

    function chooseLanguage(language) {
        setSelectedLanguage(language);
        setSelectedTest("");

        localStorage.setItem("lingualearn-exam-language", language);
        localStorage.removeItem("lingualearn-exam-test");
    }

    function unlockFullAttempt() {
        if (!isPremium) {
            onUpgrade();
            return;
        }

        chooseTest("full");
    }

    
    function chooseTest(test) {
        // Prevent restarting an attempt that was already terminated.
        if (test === "full") {
            const terminationKey =
                `lingualearn-full-${selectedCategory.toLowerCase()}-terminated-${selectedLanguage}`;

            if (localStorage.getItem(terminationKey) === "true") {
                window.alert(
                    "This Full Mock Test attempt has already been terminated. You cannot restart the same test."
                );
                return;
            }
        }

        setSelectedTest(test);

        // Do not delete Full Test progress here.
        // Existing attempts must survive page refreshes and navigation.

        setAnswers({});
        setSubmitted(false);
        setWritingAnswer("");
        setWritingSubmitted(false);

        localStorage.setItem("lingualearn-exam-test", test);
        localStorage.removeItem("lingualearn-reading-answers");
        localStorage.removeItem("lingualearn-reading-submitted");

        localStorage.removeItem(
            `lingualearn-writing-answer-${selectedLanguage}`
        );

        localStorage.removeItem(
            `lingualearn-writing-submitted-${selectedLanguage}`
        );
    }


    function goBack() {
        if (selectedTest) {
            setSelectedTest("");
            localStorage.removeItem("lingualearn-exam-test");
        } else if (selectedLanguage) {
            setSelectedLanguage("");
            setSelectedTest("");

            localStorage.removeItem("lingualearn-exam-language");
            localStorage.removeItem("lingualearn-exam-test");
        } else if (selectedCategory) {
            setSelectedCategory("");
            setSelectedLanguage("");
            setSelectedTest("");

            localStorage.removeItem("lingualearn-exam-category");
            localStorage.removeItem("lingualearn-exam-language");
            localStorage.removeItem("lingualearn-exam-test");
        } else {
            onBack();
        }
    }

    function selectAnswer(questionIndex, optionIndex) {
        if (submitted) return;

        const updatedAnswers = {
            ...answers,
            [questionIndex]: optionIndex
        };

        setAnswers(updatedAnswers);

        localStorage.setItem(
            "lingualearn-reading-answers",
            JSON.stringify(updatedAnswers)
        );
    }

    function submitReadingTest() {
        if (Object.keys(answers).length !== 3) return;

        setSubmitted(true);

        localStorage.setItem(
            "lingualearn-reading-submitted",
            "true"
        );
    }

    function retryReadingTest() {
        setAnswers({});
        setSubmitted(false);

        localStorage.removeItem("lingualearn-reading-answers");
        localStorage.removeItem("lingualearn-reading-submitted");
    }

    function updateWritingAnswer(value) {
        setWritingAnswer(value);

        localStorage.setItem(
            `lingualearn-writing-answer-${selectedLanguage}`,
            value
        );
    }

    function submitWritingTest() {
        if (!writingAnswer.trim()) return;

        setWritingSubmitted(true);

        localStorage.setItem(
            `lingualearn-writing-submitted-${selectedLanguage}`,
            "true"
        );
    }

    function retryWritingTest() {
        setWritingAnswer("");
        setWritingSubmitted(false);

        localStorage.removeItem(
            `lingualearn-writing-answer-${selectedLanguage}`
        );

        localStorage.removeItem(
            `lingualearn-writing-submitted-${selectedLanguage}`
        );
    }

    return (
        <main className="exam-page">
              {!((selectedCategory === "Reading" || selectedCategory === "Writing") && selectedTest === "full") && (                <button className="exam-back-button" onClick={goBack}>
                    ← Back
                </button>
            )}

            {!selectedCategory && (
                <>
                    <header className="exam-header">
                        <p>CHALLENGE YOURSELF</p>
                        <h1>Exam Preparation</h1>
                        <span>
                            Build your skills with language mock tests.
                        </span>
                    </header>

                    <section className="exam-category-grid">
                        <button
                            className="exam-category-card reading-card"
                            onClick={() => chooseCategory("Reading")}
                        >
                            <span className="exam-category-icon">📖</span>
                            <h2>Reading</h2>
                            <p>
                                Read passages and test your understanding
                                with comprehension questions.
                            </p>
                            <span className="exam-card-link">
                                Explore Reading Tests →
                            </span>
                        </button>

                        <button
                            className="exam-category-card writing-card"
                            onClick={() => chooseCategory("Writing")}
                        >
                            <span className="exam-category-icon">✍️</span>
                            <h2>Writing</h2>
                            <p>
                                Practice expressing your ideas through
                                structured writing tasks.
                            </p>
                            <span className="exam-card-link">
                                Explore Writing Tests →
                            </span>
                        </button>
                    </section>
                </>
            )}

            {selectedCategory && !selectedLanguage && (
                <>
                    <header className="exam-header">
                        <p>{selectedCategory.toUpperCase()} PRACTICE</p>
                        <h1>Choose a Language</h1>
                        <span>
                            Select the language you want to practise.
                        </span>
                    </header>

                    <section className="exam-language-grid">
                        {languages.map((language) => (
                            <button
                                key={language.name}
                                className="exam-language-card"
                                onClick={() => chooseLanguage(language.name)}
                            >
                                <span>{language.flag}</span>
                                <strong>{language.name}</strong>
                                <span className="exam-language-arrow">→</span>
                            </button>
                        ))}
                    </section>
                </>
            )}

            {selectedLanguage && !selectedTest && (
                <>
                    <header className="exam-header">
                        <p>{selectedCategory.toUpperCase()} MOCK TESTS</p>
                        <h1>{selectedLanguage}</h1>
                        <span>
                            Choose a sample test or unlock the full test collection.
                        </span>
                    </header>

                    <section className="exam-test-list">
                        <article className="exam-test-card">
                            <div>
                                <span className="exam-test-tag free-tag">
                                    FREE SAMPLE
                                </span>
                                <h2>{selectedCategory} Sample Test</h2>
                                <p>
                                    Try a short sample to experience the test format.
                                </p>
                            </div>

                            <button onClick={() => chooseTest("sample")}>
                                Start Sample →
                            </button>
                        </article>

                        <article className="exam-test-card locked-test-card">
                            <div>
                                <span className="exam-test-tag premium-tag">
                                    👑 PREMIUM
                                </span>
                                <h2>Full Mock Tests</h2>
                                <p>
                                    Access complete practice tests and challenge
                                    your language skills.
                                </p>
                            </div>

                            <button onClick={unlockFullAttempt}>
                                {isPremium ? "Start Full Test →" : "Upgrade to Premium →"}
                            </button>

                        </article>
                    </section>
                </>
            )}

            {selectedTest && selectedCategory === "Reading" && selectedTest === "sample" && (
                <section className="reading-test">
                    {!submitted ? (
                        <>
                            <div className="reading-test-banner">
                                <div>
                                    <p>YOUR READING CHALLENGE</p>
                                    <h1>Reading Sample Test</h1>
                                    <span>{selectedLanguage} · Beginner Level</span>
                                </div>
                                <div className="reading-banner-icon">📚</div>
                            </div>

                            <div className="reading-test-progress">
                                <div>
                                    <span>Sample Assessment</span>
                                    <strong>{Object.keys(answers).length} / 3 answered</strong>
                                </div>
                                <div className="reading-progress-track">
                                    <div
                                        style={{
                                            width: `${(Object.keys(answers).length / 3) * 100}%`
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="reading-passage-card">
                                <div className="reading-section-heading">
                                    <span>📖</span>
                                    <div>
                                        <h2>Reading Passage</h2>
                                        <p>Read the passage carefully before answering.</p>
                                    </div>
                                </div>

                                <p className="reading-native-passage">
                                    {readingSamples[selectedLanguage].passage}
                                </p>

                                <div className="reading-translation">
                                    <strong>English Translation</strong>
                                    <p>{readingSamples[selectedLanguage].passageTranslation}</p>
                                </div>
                            </div>

                            <div className="reading-questions-heading">
                                <div>
                                    <p>TEST YOUR UNDERSTANDING</p>
                                    <h2>Comprehension Questions</h2>
                                </div>
                                <span>3 Questions</span>
                            </div>

                            <div className="reading-question-list">
                                {readingSamples[selectedLanguage].questions.map((question, index) => (
                                    <article className="reading-question-card" key={index}>
                                        <div className="reading-question-number">
                                            Question {index + 1}
                                        </div>

                                        <h3>{question.question}</h3>
                                        <p className="reading-question-translation">
                                            {question.translation}
                                        </p>

                                        <div className="reading-options">
                                            {question.options.map((option, optionIndex) => (
                                                <button
                                                    key={optionIndex}
                                                    className={`reading-option ${
                                                        answers[index] === optionIndex
                                                            ? "selected-option"
                                                            : ""
                                                    }`}
                                                    onClick={() => selectAnswer(index, optionIndex)}
                                                >
                                                    <span className="reading-option-letter">
                                                        {String.fromCharCode(65 + optionIndex)}
                                                    </span>
                                                    <span className="reading-option-text">
                                                        <strong>{option.text}</strong>
                                                        <small>{option.translation}</small>
                                                    </span>
                                                    {answers[index] === optionIndex && (
                                                        <span className="reading-option-check">✓</span>
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </article>
                                ))}
                            </div>

                            <div className="reading-submit-area">
                                <p>
                                    {Object.keys(answers).length < 3
                                        ? "Answer all three questions before submitting."
                                        : "Great! You're ready to submit your answers."}
                                </p>

                                <button
                                    className="reading-submit-button"
                                    onClick={submitReadingTest}
                                    disabled={Object.keys(answers).length !== 3}
                                >
                                    Submit Answers →
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="reading-results">
                            <div className="reading-result-icon">🏆</div>
                            <p className="reading-result-label">TEST COMPLETED</p>
                            <h1>Your Results</h1>

                            <div className="reading-score-circle">
                                <strong>
                                    {readingSamples[selectedLanguage].questions.filter(
                                        (question, index) => answers[index] === question.correct
                                    ).length}
                                    /3
                                </strong>
                                <span>Your Score</span>
                            </div>

                            <h2>
                                {readingSamples[selectedLanguage].questions.every(
                                    (question, index) => answers[index] === question.correct
                                )
                                    ? "Excellent work!"
                                    : "Good effort! Keep practising."}
                            </h2>

                            <p className="reading-result-description">
                                You answered{" "}
                                {readingSamples[selectedLanguage].questions.filter(
                                    (question, index) => answers[index] === question.correct
                                ).length}{" "}
                                out of 3 questions correctly.
                            </p>

                            <div className="reading-result-review">
                                {readingSamples[selectedLanguage].questions.map((question, index) => {
                                    const isCorrect = answers[index] === question.correct;

                                    return (
                                        <div className="reading-review-item" key={index}>
                                            <span className={isCorrect ? "review-correct" : "review-incorrect"}>
                                                {isCorrect ? "✓" : "✕"}
                                            </span>
                                            <div>
                                                <strong>Question {index + 1}</strong>
                                                <p>
                                                    {isCorrect
                                                        ? "Correct answer"
                                                        : `Correct answer: ${question.options[question.correct].text}`}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="reading-result-actions">
                                <button onClick={retryReadingTest}>
                                    ↻ Try Again
                                </button>
                                <button onClick={goBack}>
                                    ← Back to Tests
                                </button>
                            </div>
                        </div>
                    )}
                </section>
            )}

            {selectedTest && selectedCategory === "Writing" && selectedTest === "sample" && (
                <section className="writing-test">
                    {!writingSubmitted ? (
                        <>
                            <div className="writing-test-banner">
                                <div>
                                    <p>YOUR WRITING CHALLENGE</p>
                                    <h1>Writing Sample Test</h1>
                                    <span>{selectedLanguage} · Beginner Level</span>
                                </div>
                                <div className="writing-banner-icon">✍️</div>
                            </div>

                            <div className="writing-prompt-card">
                                <div className="writing-section-heading">
                                    <span>📝</span>
                                    <div>
                                        <h2>Writing Task</h2>
                                        <p>Read the prompt and write your response.</p>
                                    </div>
                                </div>

                                <p className="writing-native-prompt">
                                    {writingSamples[selectedLanguage].prompt}
                                </p>

                                <div className="writing-translation">
                                    <strong>English Translation · Sample Practice</strong>
                                    <p>{writingSamples[selectedLanguage].translation}</p>
                                </div>
                            </div>

                            <div className="writing-response-card">
                                <div className="writing-response-heading">
                                    <h2>Your Response</h2>
                                    <span>
                                        {writingAnswer.trim()
                                            ? writingAnswer.trim().split(/\s+/).length
                                            : 0} words
                                    </span>
                                </div>

                                <textarea
                                    value={writingAnswer}
                                    onChange={(e) => updateWritingAnswer(e.target.value)}
                                    placeholder="Write your response here..."
                                    rows={9}
                                />

                                <p className="writing-response-note">
                                    Express your ideas clearly and use complete sentences.
                                </p>

                                <button
                                    className="writing-submit-button"
                                    onClick={submitWritingTest}
                                    disabled={!writingAnswer.trim()}
                                >
                                    Submit Writing →
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="writing-results">
                            <div className="writing-result-icon">🏆</div>
                            <p className="writing-result-label">SUBMISSION COMPLETE</p>
                            <h1>Your Writing Has Been Submitted!</h1>

                            <p className="writing-result-description">
                                Your response has been recorded successfully.
                            </p>

                            <div className="writing-submitted-response">
                                <h2>Your Submitted Response</h2>
                                <p>{writingAnswer}</p>
                                <span>
                                    {writingAnswer.trim().split(/\s+/).length} words
                                </span>
                            </div>

                            <p className="writing-result-note">
                                This sample provides a writing submission experience.
                                It does not automatically grade your writing.
                            </p>

                            <div className="writing-result-actions">
                                <button onClick={retryWritingTest}>
                                    ↻ Try Again
                                </button>
                                <button onClick={goBack}>
                                    ← Back to Tests
                                </button>
                            </div>
                        </div>
                    )}
                </section>
            )}

            {selectedCategory === "Reading" && selectedTest === "full" && (
                <FullReadingTest
                    language={selectedLanguage}
                    onBack={() => {
                        setSelectedTest("");
                        localStorage.removeItem("lingualearn-exam-test");
                    }}
                />
            )}

            {selectedCategory === "Writing" && selectedTest === "full" && (
                <FullWritingTest
                    language={selectedLanguage}
                    onBack={() => {
                        setSelectedTest("");
                        localStorage.removeItem("lingualearn-exam-test");
                    }}
                />
            )}

        {selectedTest &&
            !(selectedCategory === "Reading" && selectedTest === "sample") &&
            !(selectedCategory === "Writing" && selectedTest === "sample") &&
            !((selectedCategory === "Reading" || selectedCategory === "Writing") && selectedTest === "full") && (
                <section className="exam-test-placeholder">
                    <span>📝</span>
                    <h1>
                        {selectedTest === "sample" ? "Sample Test" : "Full Mock Test"}
                    </h1>
                    <h2>{selectedCategory} · {selectedLanguage}</h2>
                    <p>
                        Your {selectedCategory.toLowerCase()} assessment
                        will appear here.
                    </p>
                    <p className="exam-placeholder-note">
                        We will add this assessment next.
                    </p>
                </section>
            )}
        </main>
    );
}

export default ExamPreparationPage;
