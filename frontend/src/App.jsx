
import { useState, useEffect } from 'react';
import './App.css';

import LessonPage from './pages/LessonPage';
import Navbar from "./components/Navbar";
import ProgressCard from "./components/ProgressCard";
import SavedWordsPage from "./pages/SavedWordsPage";
import DashboardPage from "./pages/DashboardPage";
import SentencePage from "./pages/SentencePage";
import SentencePracticePage from "./pages/SentencePracticePage";
import SentenceLanguagePage from "./pages/SentenceLanguagePage";
import PracticePage from "./pages/PracticePage";
import AuthPage from './pages/AuthPage';
import AIChatPage from "./pages/AIChatPage";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";
import CompletedLessonsPage from "./pages/CompletedLessonsPage";
import ExamPreparationPage from "./pages/ExamPreparationPage";
import PremiumCheckoutPage from "./pages/PremiumCheckoutPage";

const SUBSCRIPTION_HISTORY_KEY = "lingualearn-subscription-history";
const SUBSCRIPTION_LIMIT = 3;
const SUBSCRIPTION_WINDOW = 30 * 24 * 60 * 60 * 1000;

function getSubscriptionHistory() {
    try {
        const history = JSON.parse(
            localStorage.getItem(SUBSCRIPTION_HISTORY_KEY)
        ) || [];

        const cutoff = Date.now() - SUBSCRIPTION_WINDOW;

        return history.filter(
            (timestamp) =>
                typeof timestamp === "number" &&
                timestamp <= Date.now() &&
                timestamp > cutoff
        );
    } catch {
        return [];
    }
}


function App() {
    const [savedNavigation] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("lingualearn-navigation")
            ) || {};
        } catch {
            return {};
        }
    });

    const [languages, setLanguages] = useState([]);

    
    useEffect(() => {
        async function fetchLanguages() {
            const flags = {
                Korean: "🇰🇷",
                Bangla: "🇧🇩",
                Japanese: "🇯🇵",
                Hindi: "🇮🇳",
                "Chinese (Mandarin)": "🇨🇳",
            };

            try {
                const response = await fetch("http://localhost:5000/api/languages");
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error("Could not fetch languages");
                }

                setLanguages(
                    data.languages.map((language) => ({
                        id: language.language_id,
                        name: language.language_name,
                        native: language.native_name,
                        flag: flags[language.language_name] || "🌐",
                    }))
                );
            } catch (error) {
                console.warn("Using demo language data:", error);

                setLanguages([
                    { id: 1, name: "Korean", native: "한국어", flag: "🇰🇷" },
                    { id: 2, name: "Bangla", native: "বাংলা", flag: "🇧🇩" },
                    { id: 3, name: "Japanese", native: "日本語", flag: "🇯🇵" },
                    { id: 4, name: "Hindi", native: "हिन्दी", flag: "🇮🇳" },
                    { id: 5, name: "Chinese (Mandarin)", native: "普通话", flag: "🇨🇳" },
                ]);
            }
        }

        fetchLanguages();
    }, []);


    const [selectedLanguage, setSelectedLanguage] = useState(
        savedNavigation.selectedLanguage || ""
    );

    const [showLessons, setShowLessons] = useState(
        Boolean(savedNavigation.showLessons)
    );

    const [showSavedWords, setShowSavedWords] = useState(
        Boolean(savedNavigation.showSavedWords)
    );

    const [showDashboard, setShowDashboard] = useState(
        Boolean(savedNavigation.showDashboard)
    );

    const [showSentences, setShowSentences] = useState(
        Boolean(savedNavigation.showSentences)
    );

    const [showSentencePractice, setShowSentencePractice] = useState(
        Boolean(savedNavigation.showSentencePractice)
    );

    const [practiceLanguage, setPracticeLanguage] = useState(
        savedNavigation.practiceLanguage || "Korean"
    );

    const [showSentenceLanguage, setShowSentenceLanguage] = useState(
        Boolean(savedNavigation.showSentenceLanguage)
    );

    const [showPractice, setShowPractice] = useState(
        Boolean(savedNavigation.showPractice)
    );

    const [showAIChat, setShowAIChat] = useState(
        Boolean(savedNavigation.showAIChat)
    );

    const [showSettings, setShowSettings] = useState(
        Boolean(savedNavigation.showSettings)
    );

    const [showPremiumCheckout, setShowPremiumCheckout] = useState(
    Boolean(savedNavigation.showPremiumCheckout)
    );

    const [premiumReturnTo, setPremiumReturnTo] = useState(
        savedNavigation.premiumReturnTo || "settings"
    );

    const [showProfile, setShowProfile] = useState(
        Boolean(savedNavigation.showProfile)
    );

    const [showAbout, setShowAbout] = useState(
        Boolean(savedNavigation.showAbout)
    );

    const [selectedLanguageId, setSelectedLanguageId] = useState(
        savedNavigation.selectedLanguageId || null
    );

    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("lingualearn-theme") || "light";
    });

    const [premiumExpiry, setPremiumExpiry] = useState(() => {
    const expiry = Number(
        localStorage.getItem("lingualearn-premium-expiry")
    );

    const premiumActive =
        localStorage.getItem("lingualearn-premium") === "true";

    return premiumActive && expiry > Date.now() ? expiry : null;
    });

    const [cancelAtPeriodEnd, setCancelAtPeriodEnd] = useState(() => {
        const expiry = Number(
            localStorage.getItem("lingualearn-premium-expiry")
        );

        const premiumActive =
            localStorage.getItem("lingualearn-premium") === "true";

        return (
            premiumActive &&
            expiry > Date.now() &&
            localStorage.getItem("lingualearn-premium-cancel-at-period-end") === "true"
        );
    });

    const [isPremium, setIsPremium] = useState(() => {
        const expiry = Number(
            localStorage.getItem("lingualearn-premium-expiry")
        );

        const active =
            localStorage.getItem("lingualearn-premium") === "true" &&
            expiry > Date.now();

        if (!active) {
            localStorage.removeItem("lingualearn-premium");
            localStorage.removeItem("lingualearn-premium-expiry");
            localStorage.removeItem("lingualearn-premium-cancel-at-period-end");
        }

        return active;
    });

    const [showCompletedLessons, setShowCompletedLessons] = useState(
    Boolean(savedNavigation.showCompletedLessons)
    );

    const [showExamPreparation, setShowExamPreparation] = useState(
    savedNavigation.showExamPreparation || false
    );

    // Restore completed lessons when the app loads.
    const [completedLessons, setCompletedLessons] = useState(() => {
    try {
        const savedLessons = JSON.parse(
            localStorage.getItem("lingualearn-completed-lessons")
        ) || [];

        return savedLessons.map((lesson) => {
            if (typeof lesson !== "string") {
                return lesson;
            }

            if (lesson === "Basic Words") {
                return {
                    title: "Basic Words",
                    language: "Korean"
                };
            }

            if (lesson === "Greetings") {
                return {
                    title: "Greetings",
                    language: "Japanese"
                };
            }

            return {
                title: lesson,
                language: "Language not recorded"
            };
        });
      } catch {
          return [];
      }
  });

    // Save completed lessons whenever progress changes.
    useEffect(() => {
        localStorage.setItem(
            "lingualearn-completed-lessons",
            JSON.stringify(completedLessons)
        );
    }, [completedLessons]);

    const [savedWords, setSavedWords] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("lingualearn-saved-words")
            ) || [];
        } catch {
            return [];
        }
    });

    
    const [currentUser, setCurrentUser] = useState(() => {
        const storedUser = localStorage.getItem("lingualearn-user");

        if (storedUser) {
            return JSON.parse(storedUser);
        }

        // Temporary access for the GitHub Pages demo
        if (window.location.hostname === "nasrumahussain.github.io") {
            return {
                user_id: 0,
                full_name: "Demo User",
                email: "demo@lingualearn.com"
            };
        }

        return null;
    });


    useEffect(() => {
        if (!currentUser) return;

        localStorage.setItem(
            "lingualearn-navigation",
            JSON.stringify({
                selectedLanguage,
                selectedLanguageId,
                practiceLanguage,
                showLessons,
                showSavedWords,
                showDashboard,
                showSentences,
                showSentencePractice,
                showSentenceLanguage,
                showPractice,
                showAIChat,
                showSettings,
                showProfile,
                showAbout,
                showCompletedLessons,
                showExamPreparation,
                showPremiumCheckout,
                premiumReturnTo,
            })
        );
    }, [
        currentUser,
        selectedLanguage,
        selectedLanguageId,
        practiceLanguage,
        showLessons,
        showSavedWords,
        showDashboard,
        showSentences,
        showSentencePractice,
        showSentenceLanguage,
        showPractice,
        showAIChat,
        showSettings,
        showProfile,
        showAbout,
        showCompletedLessons,
        showExamPreparation,
        showPremiumCheckout,
        premiumReturnTo
    ]);

    useEffect(() => {
        localStorage.setItem(
            "lingualearn-saved-words",
            JSON.stringify(savedWords)
        );
    }, [savedWords]);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("lingualearn-theme", theme);
    }, [theme]);

    useEffect(() => {
        if (!premiumExpiry) return;

        let timer;

        function expirePremium() {
            localStorage.removeItem("lingualearn-premium");
            localStorage.removeItem("lingualearn-premium-expiry");
            localStorage.removeItem("lingualearn-premium-cancel-at-period-end");

            setIsPremium(false);
            setPremiumExpiry(null);
            setCancelAtPeriodEnd(false);
        }

        function checkExpiry() {
            const remainingTime = premiumExpiry - Date.now();

            if (remainingTime <= 0) {
                expirePremium();
                return;
            }

            timer = setTimeout(
                checkExpiry,
                Math.min(remainingTime, 2147483647)
            );
        }

        checkExpiry();

        return () => clearTimeout(timer);
    }, [premiumExpiry]);

    function toggleSavedWord(word) {
        setSavedWords((previous) => {
            const alreadySaved = previous.some(
                (item) =>
                    item.word === word.word &&
                    item.language === word.language &&
                    item.lesson === word.lesson
            );

            if (alreadySaved) {
                return previous.filter(
                    (item) =>
                        !(
                            item.word === word.word &&
                            item.language === word.language &&
                            item.lesson === word.lesson
                        )
                );
            }

            return [...previous, word];
        });
    }

    function goHome() {
        setShowDashboard(false);
        setShowSavedWords(false);
        setShowLessons(false);
        setShowSentences(false);
        setShowSentencePractice(false);
        setShowSentenceLanguage(false);
        setShowPractice(false);
        setShowAIChat(false);
        setShowSettings(false);
        setShowProfile(false);
        setShowAbout(false);
        setShowCompletedLessons(false);
        setShowExamPreparation(false);
        setShowPremiumCheckout(false);
    }

    function openSavedWords() {
        setShowAbout(false);
        setShowProfile(false);
        setShowDashboard(false);
        setShowSavedWords(true);
        setShowLessons(false);
        setShowSentences(false);
        setShowSentencePractice(false);
        setShowSentenceLanguage(false);
        setShowPractice(false);
        setShowSettings(false);
        setShowAIChat(false);
        setShowCompletedLessons(false);
    }

    function openDashboard() {
        setShowAbout(false);
        setShowProfile(false);
        setShowDashboard(true);
        setShowSavedWords(false);
        setShowLessons(false);
        setShowSentences(false);
        setShowSentencePractice(false);
        setShowSentenceLanguage(false);
        setShowPractice(false);
        setShowSettings(false);
        setShowAIChat(false);
        setShowCompletedLessons(false);
    }

    function openSentenceLearning() {
        setShowAbout(false);
        setShowProfile(false);
        setShowDashboard(false);
        setShowSavedWords(false);
        setShowLessons(false);
        setShowSentences(true);
        setShowSentencePractice(false);
        setShowSentenceLanguage(true);
        setShowPractice(false);
        setShowSettings(false);
        setShowAIChat(false);
        setShowCompletedLessons(false);
    }

    function openSentencePractice(language) {
        setPracticeLanguage(language);
        setShowProfile(false);
        setShowSentences(false);
        setShowSentencePractice(true);
        setShowSentenceLanguage(false);
        setShowPractice(false);
    }

    function openPractice() {
        setShowAbout(false);
        setShowProfile(false);
        setShowPractice(true);
        setShowLessons(false);
        setShowSavedWords(false);
        setShowDashboard(false);
        setShowSentences(false);
        setShowSentencePractice(false);
        setShowSentenceLanguage(false);
        setShowSettings(false);
        setShowAIChat(false);
        setShowCompletedLessons(false);
    }

    function openAIChat() {
        setShowAbout(false);
        setShowProfile(false);
        setShowAIChat(true);
        setShowDashboard(false);
        setShowSavedWords(false);
        setShowLessons(false);
        setShowSentences(false);
        setShowSentencePractice(false);
        setShowSentenceLanguage(false);
        setShowPractice(false);
        setShowSettings(false);
        setShowCompletedLessons(false);
    }

    function openSettings() {
        setShowSettings(true);
        setShowProfile(false);
        setShowAbout(false);
        setShowDashboard(false);
        setShowSavedWords(false);
        setShowLessons(false);
        setShowSentences(false);
        setShowSentencePractice(false);
        setShowSentenceLanguage(false);
        setShowPractice(false);
        setShowAIChat(false);
        setShowCompletedLessons(false);
        setShowExamPreparation(false);
    }

    function openProfile() {
        setShowProfile(true);
        setShowSettings(false);
        setShowAbout(false);
        setShowDashboard(false);
        setShowSavedWords(false);
        setShowLessons(false);
        setShowSentences(false);
        setShowSentencePractice(false);
        setShowSentenceLanguage(false);
        setShowPractice(false);
        setShowAIChat(false);
        setShowCompletedLessons(false);
    }

    function openAbout() {
        setShowAbout(true);
        setShowProfile(false);
        setShowSettings(false);
        setShowDashboard(false);
        setShowSavedWords(false);
        setShowLessons(false);
        setShowSentences(false);
        setShowSentencePractice(false);
        setShowSentenceLanguage(false);
        setShowPractice(false);
        setShowAIChat(false);
        setShowCompletedLessons(false);
        setShowExamPreparation(false);
    }

    function openCompletedLessons() {
    setShowCompletedLessons(true);
    setShowDashboard(false);
    setShowSavedWords(false);
    setShowLessons(false);
    setShowSentences(false);
    setShowSentencePractice(false);
    setShowSentenceLanguage(false);
    setShowPractice(false);
    setShowAIChat(false);
    setShowSettings(false);
    setShowProfile(false);
    setShowAbout(false);
    }

    function openPremiumCheckout(returnTo = "settings") {
        const history = getSubscriptionHistory();

        if (history.length >= SUBSCRIPTION_LIMIT) {
            window.alert(
                "You have reached the limit of 3 subscriptions within 30 days. Please try again when your previous subscription record expires."
            );
            return;
        }

        setPremiumReturnTo(returnTo);
        setShowPremiumCheckout(true);

        setShowSettings(false);
        setShowExamPreparation(false);
        setShowProfile(false);
        setShowAbout(false);
        setShowDashboard(false);
        setShowSavedWords(false);
        setShowLessons(false);
        setShowSentences(false);
        setShowSentencePractice(false);
        setShowSentenceLanguage(false);
        setShowPractice(false);
        setShowAIChat(false);
        setShowCompletedLessons(false);
    }

    function activatePremium() {
        const history = getSubscriptionHistory();

        if (history.length >= SUBSCRIPTION_LIMIT) {
            window.alert(
                "You have reached the limit of 3 subscriptions within 30 days."
            );

            setShowPremiumCheckout(false);
            setShowSettings(true);
            return;
        }

        const now = Date.now();
        const expiry = now + SUBSCRIPTION_WINDOW;

        history.push(now);

        localStorage.setItem(
            SUBSCRIPTION_HISTORY_KEY,
            JSON.stringify(history)
        );

        localStorage.setItem("lingualearn-premium", "true");
        localStorage.setItem("lingualearn-premium-expiry", String(expiry));
        localStorage.removeItem("lingualearn-premium-cancel-at-period-end");

        setIsPremium(true);
        setPremiumExpiry(expiry);
        setCancelAtPeriodEnd(false);

        setShowPremiumCheckout(false);

        if (premiumReturnTo === "exam") {
            setShowExamPreparation(true);
            setShowSettings(false);
        } else {
            setShowSettings(true);
            setShowExamPreparation(false);
        }
    }

    function cancelPremium() {
        if (!isPremium) return;

        const confirmed = window.confirm(
            "Are you sure you want to cancel your Premium subscription? Your Premium access will end immediately. This subscription will still count toward your 3 subscriptions within 30 days."
        );

        if (!confirmed) return;

        localStorage.removeItem("lingualearn-premium");
        localStorage.removeItem("lingualearn-premium-expiry");
        localStorage.removeItem("lingualearn-premium-cancel-at-period-end");

        setIsPremium(false);
        setPremiumExpiry(null);
        setCancelAtPeriodEnd(false);
    }

    function openExamPreparation() {
        setShowExamPreparation(true);
        setShowDashboard(false);
        setShowSavedWords(false);
        setShowLessons(false);
        setShowSentences(false);
        setShowSentencePractice(false);
        setShowSentenceLanguage(false);
        setShowPractice(false);
        setShowAIChat(false);
        setShowSettings(false);
        setShowProfile(false);
        setShowAbout(false);
        setShowCompletedLessons(false);
        }

    const navbarProps = {
        onHome: goHome,
        onDashboard: openDashboard,
        onSavedWords: openSavedWords,
        onLearn: goHome,
        onPractice: openPractice,
        onAIChat: openAIChat,
        onProfile: openProfile,
        onSettings: openSettings,
        onAbout: openAbout,
        onLogout: () => {
            localStorage.removeItem("lingualearn-token");
            localStorage.removeItem("lingualearn-user");
            localStorage.removeItem("lingualearn-navigation");
            localStorage.removeItem("lingualearn-selected-lesson");
            setCurrentUser(null);
            goHome();
        },
    };

    if (!currentUser) {
        return (
            <AuthPage
                onLogin={(user) => {
                    setCurrentUser(user);
                    localStorage.setItem(
                        "lingualearn-user",
                        JSON.stringify(user)
                    );
                }}
            />
        );
    }

    if (showPremiumCheckout) {
        return (
            <PremiumCheckoutPage
                onBack={() => {
                    setShowPremiumCheckout(false);

                    if (premiumReturnTo === "exam") {
                        setShowExamPreparation(true);
                    } else {
                        setShowSettings(true);
                    }
                }}
                onPaymentSuccess={activatePremium}
            />
        );
    }

    if (showProfile) {
        return (
            <>
                <Navbar {...navbarProps} />
                <ProfilePage
                    currentUser={currentUser}
                    onUserUpdate={(updatedUser) => {
                        setCurrentUser(updatedUser);
                        localStorage.setItem(
                            "lingualearn-user",
                            JSON.stringify(updatedUser)
                        );
                    }}
                    selectedLanguage={selectedLanguage}
                    completedLessons={completedLessons}
                    savedWords={savedWords}
                    onBack={goHome}
                />
            </>
        );
    }

    if (showExamPreparation) {
    return (
            <>
                <Navbar {...navbarProps} />
                <ExamPreparationPage
                    isPremium={isPremium}
                    onBack={goHome}
                    onUpgrade={() => openPremiumCheckout("exam")}
                />
            </>
            );
        }

    if (showSettings) {
        return (
            <>
                <Navbar {...navbarProps} />
                <SettingsPage
                    theme={theme}
                    onThemeChange={setTheme}
                    onBack={goHome}
                    onAbout={openAbout}
                    isPremium={isPremium}
                    onUpgrade={() => openPremiumCheckout("settings")}
                    premiumExpiry={premiumExpiry}
                    cancelAtPeriodEnd={cancelAtPeriodEnd}
                    onCancelPremium={cancelPremium}
                    subscriptionCount={getSubscriptionHistory().length}
                />
            </>
        );
    }

    if (showAbout) {
        return (
            <>
                <Navbar {...navbarProps} />
                <AboutPage
                    onBack={goHome}
                    onLessons={goHome}
                    onSentences={openSentenceLearning}
                    onSavedWords={openSavedWords}
                    onPractice={openPractice}
                    onDashboard={openDashboard}
                    onAIChat={openAIChat}
                />
            </>
        );
    }

    if (showSentenceLanguage) {
        return (
            <>
                <Navbar {...navbarProps} />
                <SentenceLanguagePage
                    onSelectLanguage={(language) => {
                        setSelectedLanguage(language);
                        localStorage.setItem(
                            "lingualearn-sentence-language",
                            language
                        );
                        setShowSentenceLanguage(false);
                        setShowSentences(true);
                    }}
                    onBack={goHome}
                />
            </>
        );
    }

    if (showSentencePractice) {
        return (
            <>
                <Navbar {...navbarProps} />
                <SentencePracticePage
                    language={practiceLanguage}
                    onBack={() => {
                        setShowSentencePractice(false);
                        setShowSentences(true);
                    }}
                />
            </>
        );
    }

    if (showSentences) {
        return (
            <>
                <Navbar {...navbarProps} />
                <SentencePage
                    language={selectedLanguage || "Korean"}
                    onBack={goHome}
                    onPractice={openSentencePractice}
                />
            </>
        );
    }

    if (showCompletedLessons) {
    return (
        <>
            <Navbar {...navbarProps} />
            <CompletedLessonsPage
                completedLessons={completedLessons}
                onBack={openDashboard}
            />
        </>
        );
    }

    if (showDashboard) {
        return (
            <>
                <Navbar {...navbarProps} />
                <DashboardPage
                    selectedLanguage={selectedLanguage}
                    completedLessons={completedLessons}
                    savedWords={savedWords}
                    onShowCompletedLessons={openCompletedLessons}
                    onShowSavedWords={openSavedWords}
                    onContinueLearning={() => {
                        setSelectedLanguage(selectedLanguage || "Korean");
                        setShowDashboard(false);
                        setShowLessons(true);
                    }}
                />
            </>
        );
    }

    if (showSavedWords) {
        return (
            <>
                <Navbar {...navbarProps} />
                <SavedWordsPage
                    savedWords={savedWords}
                    onRemove={toggleSavedWord}
                    onBack={goHome}
                />
            </>
        );
    }

    if (showLessons) {
        return (
            <>
                <Navbar {...navbarProps} />
                <LessonPage
                    language={selectedLanguage}
                    languageId={selectedLanguageId}
                    savedWords={savedWords}
                    onToggleSave={toggleSavedWord}
                    onBack={goHome}
                    onLessonComplete={(lessonTitle) => {
                      setCompletedLessons((previous) => {
                          const alreadyCompleted = previous.some(
                              (lesson) =>
                                  typeof lesson === "object" &&
                                  lesson.title === lessonTitle &&
                                  lesson.language === selectedLanguage
                          );

                          if (alreadyCompleted) {
                              return previous;
                          }

                          return [
                              ...previous,
                              {
                                  title: lessonTitle,
                                  language: selectedLanguage
                              }
                          ];
                      });
                  }}
                />
            </>
        );
    }

    if (showPractice) {
        return (
            <>
                <Navbar {...navbarProps} />
                <PracticePage onBack={goHome} />
            </>
        );
    }

    if (showAIChat) {
        return (
            <>
                <Navbar {...navbarProps} />
                <AIChatPage />
            </>
        );
    }

    return (
        <>
            <Navbar {...navbarProps} />

            <main className="home-page">
                <section className="hero-section">
                    <div className="hero-content">
                        <p className="hero-label">✦ Welcome back! ✦</p>

                        <h1>
                            Choose your
                            <br />
                            next language.
                        </h1>

                        <p className="hero-description">
                            A new language, a new world to explore.
                        </p>
                    </div>
                </section>

                <ProgressCard
                    completed={completedLessons.length}
                    total={3}
                />

                <section className="language-section">
                    <div className="language-container">
                        {languages.map((language) => (
                            <button
                                key={language.name}
                                className="language-card"
                                onClick={() => {
                                    setSelectedLanguage(language.name);
                                    setSelectedLanguageId(language.id);
                                    setShowLessons(true);
                                }}
                            >
                                <div className="language-card-top">
                                    <span className="language-flag">
                                        {language.flag}
                                    </span>

                                    <span className="language-arrow">
                                        →
                                    </span>
                                </div>

                                <h2>{language.name}</h2>
                                <p>{language.native}</p>
                            </button>
                        ))}
                    </div>
                </section>

                <section className="sentence-feature-section">
                    <div className="sentence-feature-card">
                        <div className="sentence-feature-content">
                            <p className="sentence-feature-label">
                                PRACTICE & IMPROVE
                            </p>

                            <h2>Learn sentences, speak with confidence.</h2>

                            <p>
                                Explore useful everyday sentences, understand their meanings,
                                and practice real-life conversations.
                            </p>

                            <button onClick={openSentenceLearning}>
                                Explore Sentences →
                            </button>
                        </div>

                        <div className="sentence-feature-icon">
                            💬
                        </div>
                    </div>
                </section>

                <section className="exam-feature-section">
                    <div className="exam-feature-card">
                        <div className="exam-feature-content">
                            <p>PREPARE & ACHIEVE</p>

                            <h2>Ready to test your language skills?</h2>

                            <span>
                                Challenge yourself with Reading and Writing mock tests
                                designed for your language-learning journey.
                            </span>

                            <button onClick={openExamPreparation}>
                                Explore Exam Preparation →
                            </button>
                        </div>

                        <div className="exam-feature-icons">
                            <span>📖</span>
                            <span>✍️</span>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}

export default App;
