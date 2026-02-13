import { useState, useRef, useEffect } from 'react';
import api from '../services/api';
import './Chatbot.css';

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'bot',
            content: 'Hi! 👋 I\'m your Trip Mania travel assistant. Tell me your budget and preferences, and I\'ll suggest perfect destinations for you!',
        },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;

        const userMessage = input.trim();
        setInput('');

        // Add user message
        const currentMessages = [...messages, { role: 'user', content: userMessage }];
        setMessages(currentMessages);
        setLoading(true);

        try {
            const response = await api.post('/chatbot', {
                message: userMessage,
                history: messages.slice(1) // Send history excluding the welcome message
            });

            // Add bot response
            setMessages(prev => [...prev, {
                role: 'bot',
                content: response.data.message,
            }]);
        } catch (error) {
            console.error('Chatbot send error:', error);

            let errorMessage = 'Sorry, I encountered an error. Please try again!';

            if (error.code === 'ECONNREFUSED' || !error.response) {
                errorMessage = 'I can\'t reach the travel server. Please make sure the backend is running.';
            } else if (error.response && error.response.data && error.response.data.message) {
                errorMessage = `Error: ${error.response.data.message}`;
            }

            setMessages(prev => [...prev, {
                role: 'bot',
                content: errorMessage,
            }]);
        } finally {
            setLoading(false);
        }
    };

    const clearChat = () => {
        setMessages([
            {
                role: 'bot',
                content: 'Hi! 👋 I\'m your Trip Mania travel assistant. Tell me your budget and preferences, and I\'ll suggest perfect destinations for you!',
            },
        ]);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            <button
                className={`chatbot-toggle ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle chatbot"
            >
                {isOpen ? '✕' : '💬'}
            </button>

            {isOpen && (
                <div className="chatbot-window glass animate-scale-in">
                    <div className="chatbot-header">
                        <div className="header-info">
                            <h3>🤖 AI Assistant</h3>
                            <p>Powered by Gemini</p>
                        </div>
                        <button className="clear-btn" onClick={clearChat} title="Clear conversation">
                            🗑️
                        </button>
                    </div>

                    <div className="chatbot-messages">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`message-wrapper ${msg.role === 'user' ? 'user-wrapper' : 'bot-wrapper'}`}
                            >
                                <div className="avatar">
                                    {msg.role === 'user' ? '👤' : '🤖'}
                                </div>
                                <div className={`message ${msg.role === 'user' ? 'user-message' : 'bot-message'}`}>
                                    <div className="message-content">
                                        {msg.content}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="bot-wrapper">
                                <div className="avatar">🤖</div>
                                <div className="message bot-message">
                                    <div className="message-content typing-indicator">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="chatbot-input">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Type your message..."
                            rows="1"
                            disabled={loading}
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || loading}
                            className="send-button"
                        >
                            ➤
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

export default Chatbot;
