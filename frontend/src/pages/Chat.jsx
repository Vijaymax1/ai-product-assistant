import { useState, useEffect, useRef } from 'react';
import { sendMessage, getChatHistory, clearChatHistory } from '../services/api';

const SESSION_KEY = 'ai_chat_session_id';

const SUGGESTIONS = [
  '💻 Suggest a laptop under ₹50,000',
  '📱 Best smartphone for photography',
  '🎧 What accessories are available?',
  '⚖️ Compare Lenovo IdeaPad vs HP Pavilion',
  '🔋 Which laptop has the best battery life?',
  '💰 Show me products under ₹2,000',
];

function TypingIndicator() {
  return (
    <div className="message-row">
      <div className="message-avatar ai">🤖</div>
      <div className="message-bubble assistant">
        <div className="typing-indicator">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
        </div>
      </div>
    </div>
  );
}

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const messagesEndRef = useRef(null);

  // Init session
  useEffect(() => {
    let sid = localStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = crypto.randomUUID();
      localStorage.setItem(SESSION_KEY, sid);
    }
    setSessionId(sid);

    // Load existing history
    getChatHistory(sid).then(res => {
      if (res.data.messages.length > 0) {
        setMessages(res.data.messages);
      } else {
        // Welcome message
        setMessages([{
          role: 'assistant',
          content: "👋 Hi! I'm your AI product assistant.\n\nI can help you find the perfect tech product based on your needs and budget. Try asking me something from the suggestions on the left, or type your own question!",
        }]);
      }
    }).catch(() => {
      setMessages([{
        role: 'assistant',
        content: "👋 Hi! I'm your AI product assistant. How can I help you today?",
      }]);
    });
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (text) => {
    const message = (text || input).trim();
    if (!message || loading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: message }]);
    setLoading(true);

    try {
      const res = await sendMessage(message, sessionId);
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.message }]);
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '⚠️ Could not reach the backend. Make sure Django is running on port 8000.',
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    await clearChatHistory(sessionId).catch(() => {});
    setMessages([{
      role: 'assistant',
      content: "Chat cleared! How can I help you today?",
    }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="page-container" style={{ paddingBottom: 0 }}>
      <div className="chat-layout">
        {/* Sidebar */}
        <aside className="chat-sidebar">
          <h3>Quick Questions</h3>
          {SUGGESTIONS.map((s, i) => (
            <button key={i} className="chat-suggestion" onClick={() => handleSend(s)}>
              {s}
            </button>
          ))}

          <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--primary-light)', borderRadius: '8px' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '0.4rem' }}>
              🤖 AI Powered By
            </p>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Ollama + qwen2.5-coder:14b running locally
            </p>
          </div>

          <button
            onClick={handleClear}
            style={{ marginTop: '1rem', width: '100%', padding: '0.6rem', background: 'none', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-muted)', fontSize: '0.82rem', cursor: 'pointer' }}
          >
            🗑 Clear Chat
          </button>
        </aside>

        {/* Chat Main */}
        <div className="chat-main">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-header-title">
              <div className="ai-avatar">🤖</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>AI Product Assistant</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  <span className="online-dot" />
                  Online
                </div>
              </div>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Powered by Ollama
            </div>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message-row ${msg.role}`}>
                <div className={`message-avatar ${msg.role === 'assistant' ? 'ai' : 'user'}`}>
                  {msg.role === 'assistant' ? '🤖' : '👤'}
                </div>
                <div className={`message-bubble ${msg.role}`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="chat-input-area">
            <textarea
              className="chat-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about products, budget, specs... (Enter to send)"
              rows={1}
            />
            <button className="send-btn" onClick={() => handleSend()} disabled={loading || !input.trim()}>
              ➤
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
