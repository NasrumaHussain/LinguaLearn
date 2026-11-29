
import { useState, useEffect, useRef } from "react";
import "./AIChatPage.css";

const API_URL = "https://lingualearn-backend-j8rh.onrender.com";

const languages = [
    "Korean",
    "Bangla",
    "Japanese",
    "Hindi",
    "Mandarin Chinese"
];

const levels = [
    "Beginner",
    "Intermediate",
    "Advanced"
];

const speechLanguages = {
    Korean: "ko-KR",
    Bangla: "bn-BD",
    Japanese: "ja-JP",
    Hindi: "hi-IN",
    "Mandarin Chinese": "zh-CN"
};

function AIChatPage() {
    const [language, setLanguage] = useState(() => {
        const saved = localStorage.getItem("lingualearn-ai-language");
        return languages.includes(saved) ? saved : "Korean";
    });

    const [level, setLevel] = useState("Beginner");
    const [messages, setMessages] = useState(() => {
        const saved = localStorage.getItem("lingualearn-ai-language") || "Korean";
        return JSON.parse(
            localStorage.getItem(`lingualearn-ai-chat-${saved}`) || "[]"
        );
    });

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [historyLoading, setHistoryLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [recording, setRecording] = useState(false);
    const [error, setError] = useState("");

    const [languageOpen, setLanguageOpen] = useState(false);
    const [levelOpen, setLevelOpen] = useState(false);

    const recognitionRef = useRef(null);

    // Save selected language
    useEffect(() => {
        localStorage.setItem("lingualearn-ai-language", language);
    }, [language]);

    // Save conversation separately for each language
    useEffect(() => {
        localStorage.setItem(
            `lingualearn-ai-chat-${language}`,
            JSON.stringify(messages)
        );
    }, [messages, language]);

    // Load conversation when language changes
    useEffect(() => {
        const savedMessages = localStorage.getItem(
            `lingualearn-ai-chat-${language}`
        );

        setMessages(savedMessages ? JSON.parse(savedMessages) : []);
        setError("");
    }, [language]);

    // Stop recording if the page is closed
    useEffect(() => {
        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.abort();
            }
        };
    }, []);

    // Start voice recognition
    function handleVoiceInput() {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            setError(
                "Voice input is not supported in this browser. Please use Chrome or Edge."
            );
            return;
        }

        if (recording && recognitionRef.current) {
            recognitionRef.current.stop();
            return;
        }

        setError("");

        const recognition = new SpeechRecognition();

        recognition.lang = speechLanguages[language];
        recognition.continuous = true;
        recognition.interimResults = false;

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;

            setInput((previous) =>
                previous.trim()
                    ? `${previous.trim()} ${transcript}`
                    : transcript
            );
        };

        recognition.onerror = (event) => {
            if (event.error === "no-speech") {
                setError("No speech was detected. Please try recording again.");
            } else if (event.error !== "aborted") {
                setError(
                    "Voice recognition failed. Please check your microphone and try again."
                );
            }
        };

        recognition.onend = () => {
            setRecording(false);
        };

        try {
            recognitionRef.current = recognition;
            recognition.start();
            setRecording(true);
        } catch (err) {
            setRecording(false);
            setError("Could not start voice recording. Please try again.");
        }
    }

    // Send conversation to online AI server
    async function sendToAI(conversation) {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                `${API_URL}/api/ai/chat`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        language,
                        level,
                        messages: conversation
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "The AI tutor could not respond."
                );
            }

            setMessages([
                ...conversation,
                {
                    role: "model",
                    text: data.reply
                }
            ]);

        } catch (err) {
            setError(
                err.message === "Failed to fetch"
                    ? "Could not connect to the AI tutor. Please try again."
                    : err.message
            );
        } finally {
            setLoading(false);
        }
    }

    // Send a new message
    async function handleSend(event) {
        event.preventDefault();

        if (
            !input.trim() ||
            loading ||
            historyLoading ||
            deleting ||
            recording
        ) {
            return;
        }

        const updatedMessages = [
            ...messages,
            {
                role: "user",
                text: input.trim()
            }
        ];

        setMessages(updatedMessages);
        setInput("");

        await sendToAI(updatedMessages);
    }

    // Retry the latest message
    function handleRetry() {
        if (
            !loading &&
            !historyLoading &&
            messages.length > 0
        ) {
            sendToAI(messages);
        }
    }

    // Start a new chat for the selected language
    function handleNewChat() {
        const confirmed = window.confirm(
            `Are you sure you want to delete your ${language} chat history?`
        );

        if (!confirmed) return;

        setDeleting(true);
        setError("");
        setMessages([]);
        setInput("");

        localStorage.removeItem(`lingualearn-ai-chat-${language}`);

        setDeleting(false);
    }

    return (
        <main className="ai-chat-page">

            <header className="ai-chat-header">
                <p className="ai-chat-eyebrow">
                    AI CONVERSATION PRACTICE
                </p>

                <h1>Practice speaking with AI</h1>

                <p className="ai-chat-subtitle">
                    Build confidence through everyday conversations.
                </p>
            </header>

            <div className="ai-chat-settings">

                <div className="ai-setting">
                    <label>Choose a language</label>

                    <div className="ai-custom-dropdown">
                        <button
                            type="button"
                            className="ai-dropdown-button"
                            onClick={() => {
                                setLanguageOpen(!languageOpen);
                                setLevelOpen(false);
                            }}
                            disabled={
                                loading ||
                                historyLoading ||
                                deleting ||
                                recording
                            }
                        >
                            <span>{language}</span>
                            <span className="ai-dropdown-arrow">⌄</span>
                        </button>

                        {languageOpen && (
                            <div className="ai-dropdown-menu">
                                {languages.map((item) => (
                                    <button
                                        type="button"
                                        key={item}
                                        className={
                                            language === item
                                                ? "ai-dropdown-option selected"
                                                : "ai-dropdown-option"
                                        }
                                        onClick={() => {
                                            setLanguage(item);
                                            setLanguageOpen(false);
                                        }}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="ai-setting">
                    <label>Your level</label>

                    <div className="ai-custom-dropdown">
                        <button
                            type="button"
                            className="ai-dropdown-button"
                            onClick={() => {
                                setLevelOpen(!levelOpen);
                                setLanguageOpen(false);
                            }}
                            disabled={
                                loading ||
                                historyLoading ||
                                deleting ||
                                recording
                            }
                        >
                            <span>{level}</span>
                            <span className="ai-dropdown-arrow">⌄</span>
                        </button>

                        {levelOpen && (
                            <div className="ai-dropdown-menu">
                                {levels.map((item) => (
                                    <button
                                        type="button"
                                        key={item}
                                        className={
                                            level === item
                                                ? "ai-dropdown-option selected"
                                                : "ai-dropdown-option"
                                        }
                                        onClick={() => {
                                            setLevel(item);
                                            setLevelOpen(false);
                                        }}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

            </div>

            <section className="ai-chat-box">

                <div className="ai-chat-top">
                    <button
                        type="button"
                        className="new-chat-icon"
                        onClick={handleNewChat}
                        disabled={
                            deleting ||
                            loading ||
                            historyLoading ||
                            recording ||
                            messages.length === 0
                        }
                        title="Start a new chat"
                    >
                        +
                    </button>
                </div>

                <div className="ai-chat-messages">

                    {historyLoading && (
                        <p className="ai-status">
                            Loading your conversation...
                        </p>
                    )}

                    {!historyLoading && messages.length === 0 && (
                        <div className="ai-chat-welcome">
                            <h2>Let's start a conversation!</h2>
                            <p>
                                Introduce yourself or ask a question
                                in your selected language.
                            </p>
                        </div>
                    )}

                    {!historyLoading && messages.map((message, index) => (
                        <div
                            key={index}
                            className={`ai-message ${
                                message.role === "user"
                                    ? "user-message"
                                    : "bot-message"
                            }`}
                        >
                            <span>
                                {message.role === "user"
                                    ? "You"
                                    : "LinguaLearn AI"}
                            </span>

                            <p>{message.text}</p>
                        </div>
                    ))}

                    {loading && (
                        <p className="ai-status">
                            Your AI tutor is thinking...
                        </p>
                    )}

                    {error && (
                        <div className="ai-error">
                            <p>{error}</p>

                            <button
                                type="button"
                                onClick={handleRetry}
                                disabled={loading || historyLoading}
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                </div>

                <form
                    className="ai-chat-input"
                    onSubmit={handleSend}
                >
                    <input
                        type="text"
                        placeholder={
                            recording
                                ? "Listening... speak now"
                                : "Type your message..."
                        }
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        disabled={
                            loading ||
                            historyLoading ||
                            deleting ||
                            recording
                        }
                    />

                    <button
                        type="button"
                        className={`ai-mic-button ${
                            recording ? "recording" : ""
                        }`}
                        onClick={handleVoiceInput}
                        disabled={loading || historyLoading || deleting}
                        title={
                            recording
                                ? "Stop recording"
                                : "Record a voice message"
                        }
                    >
                        {recording ? "■" : "🎙"}
                    </button>

                    <button
                        type="submit"
                        disabled={
                            loading ||
                            historyLoading ||
                            deleting ||
                            recording ||
                            !input.trim()
                        }
                    >
                        {loading ? "Sending..." : "Send"}
                    </button>
                </form>

            </section>

        </main>
    );
}

export default AIChatPage;
