import { useState } from "react";
import "./index.css";

function App() {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {

    if (!question.trim()) return;

    const userMessage = {
      type: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/ask",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: question,
          }),
        }
      );

      const data = await response.json();

      const botMessage = {
        type: "bot",
        text: data.answer,
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {

      console.log(error);

      const errorMessage = {
        type: "bot",
        text: "Connection to backend lost.",
      };

      setMessages((prev) => [...prev, errorMessage]);
    }

    setQuestion("");
    setLoading(false);
  };

  return (

    <div className="app">

      <div className="chat-container">

        <div className="sidebar">

          <div className="logo-box">
            FOREST RAG
          </div>

          <button className="menu-btn">
            CHAT
          </button>

          <button className="menu-btn">
            PDFS
          </button>

          <button className="menu-btn">
            HISTORY
          </button>

          <div className="about-box">

            <h2>ABOUT</h2>

            <br />

            Ask questions about your documents and let the system retrieve intelligent answers from your uploaded files.

            <br />
            <br />

            Pixel AI Assistant

          </div>

        </div>

        <div className="main-chat">

          <div className="header">

            <h1>FOREST RAG BOT</h1>

            <p>
              Your document companion
            </p>

          </div>

          <div className="messages">

            {
              messages.length === 0 && (
                <div className="message bot">
                  Hello traveler. Ask me anything about your uploaded documents.
                </div>
              )
            }

            {
              messages.map((msg, index) => (
                <div
                  key={index}
                  className={`message ${msg.type}`}
                >
                  {msg.text}
                </div>
              ))
            }

            {
              loading && (
                <div className="loading">
                  Thinking...
                </div>
              )
            }

          </div>

          <div className="input-area">

            <textarea
              className="input-box"
              rows="3"
              placeholder="Ask anything about your documents..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />

            <button
              className="send-btn"
              onClick={askQuestion}
            >
              SEND
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;