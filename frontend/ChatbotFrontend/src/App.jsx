
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://127.0.0.1:8000/api/chat/send/";

function App() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! 💚 Welcome to MindCare. This is a safe space to share what's on your mind. How are you feeling today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (customMessage) => {
    const userMessage = (customMessage || input).trim();

    if (!userMessage || loading) return;

    setMessages((previous) => [
      ...previous,
      { sender: "user", text: userMessage },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(API_URL, {
        message: userMessage,
      });

      setMessages((previous) => [
        ...previous,
        {
          sender: "bot",
          text: response.data.ai_response,
        },
      ]);
    } catch (error) {
      console.log("API Error:", error);

      const errorMessage =
        error.response?.data?.error ||
        "I'm having trouble connecting right now. Please try again in a moment.";

      setMessages((previous) => [
        ...previous,
        { sender: "bot", text: errorMessage },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        sender: "bot",
        text: "Hello again! 💚 What's on your mind today?",
      },
    ]);
  };

  const suggestions = [
    "I'm feeling stressed",
    "I feel anxious",
    "I need some motivation",
    "Help me relax",
  ];

  return (
    <div className="mindcare-app">

      {/* Decorative background */}
      <div className="background-orb orb-one"></div>
      <div className="background-orb orb-two"></div>

      <main className="main-layout">

        {/* Left welcome section */}
        <section className="welcome-section">

          <div className="brand">
            <div className="brand-icon">✿</div>
            <span>MindCare</span>
          </div>

          <div className="welcome-content">
            <span className="eyebrow">YOUR PERSONAL WELLNESS SPACE</span>

            <h1>
              Your feelings
              <br />
              <span>matter.</span>
            </h1>

            <p>
              Take a deep breath. You don't have to figure
              everything out at once. Sometimes, talking
              about it is the first step.
            </p>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000&q=85"
                alt="Peaceful sunrise over a green landscape"
              />
              <div className="image-overlay">
                <span>✦</span>
                <p>A little peace, one conversation at a time.</p>
              </div>
            </div>

            <div className="wellness-note">
              <span>✧</span>
              <p>It's okay to slow down and take care of yourself.</p>
            </div>
          </div>

          <div className="left-footer">
            Made with care for your wellbeing
          </div>

        </section>

        {/* Right chat section */}
        <section className="chat-section">

          <div className="chat-card">

            {/* Header */}
            <header className="chat-header">
              <div className="bot-profile">
                <div className="bot-avatar">✿</div>

                <div>
                  <h2>MindCare Assistant</h2>
                  <div className="online-status">
                    <span className="status-dot"></span>
                    Here to listen
                  </div>
                </div>
              </div>

              <button
                className="clear-button"
                onClick={clearChat}
                title="Clear conversation"
              >
                ↻ <span>Clear</span>
              </button>
            </header>

            {/* Chat messages */}
            <div className="chat-body">

              <div className="date-divider">
                <span>YOUR WELLNESS SPACE</span>
              </div>

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`message-row ${message.sender}`}
                >
                  {message.sender === "bot" && (
                    <div className="small-avatar">✿</div>
                  )}

                  <div className="message-content">
                    <div className="message-bubble">
                      {message.text}
                    </div>

                    <span className="message-time">
                      {message.sender === "bot"
                        ? "MindCare"
                        : "You"}
                    </span>
                  </div>
                </div>
              ))}

              {/* Animated typing indicator */}
              {loading && (
                <div className="message-row bot">
                  <div className="small-avatar">✿</div>

                  <div className="message-content">
                    <div className="typing-bubble">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    <span className="message-time">
                      MindCare is thinking...
                    </span>
                  </div>
                </div>
              )}

              <div ref={chatEndRef}></div>
            </div>

            {/* Suggested messages */}
            {messages.length === 1 && (
              <div className="suggestion-area">
                <p>Not sure where to start? Try one of these:</p>

                <div className="suggestion-list">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => sendMessage(suggestion)}
                      disabled={loading}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input area */}
            <div className="chat-input-area">
              <div className="input-wrapper">
                <input
                  type="text"
                  placeholder="Share what's on your mind..."
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") sendMessage();
                  }}
                  disabled={loading}
                />

                <button
                  className="send-button"
                  onClick={() => sendMessage()}
                  disabled={loading || !input.trim()}
                  title="Send message"
                >
                  ↑
                </button>
              </div>

              <p className="input-hint">
                Take your time. This is your space. 💚
              </p>
            </div>

          </div>

          <p className="disclaimer">
            MindCare provides general emotional support, not professional
            mental health care or emergency assistance.
          </p>

        </section>
      </main>
    </div>
  );
}

export default App;
