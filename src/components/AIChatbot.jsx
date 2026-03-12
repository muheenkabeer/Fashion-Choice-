import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import './AIChatbot.css';

const AIChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hello! I'm your Fashion Choice AI Stylist. How can I help you find the perfect look today?", isBot: true }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        // Add user message
        const newMessages = [...messages, { text: inputValue, isBot: false }];
        setMessages(newMessages);
        setInputValue('');

        // Simulate AI response
        setTimeout(() => {
            const responses = [
                "Based on what you're looking for, I'd highly recommend our Midnight Velvet Maxi Dress. It's perfect for evening occasions.",
                "That's a great choice! Pairing a Silk Blouse with Tailored Trousers creates a sophisticated silhouette.",
                "For a summer wedding, our Ivory Lace Cocktail Dress is currently trending and would look stunning.",
                "Yes, we have several new options in that style. Would you like me to show you the Metallic Party Mini?",
                "I can certainly help you style that! Consider pairing it with subtle gold accessories to match our aesthetic."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            setMessages(prev => [...prev, { text: randomResponse, isBot: true }]);
        }, 1000);
    };

    return (
        <div className="ai-chatbot-wrapper">

            {/* Chatbot Toggle Button */}
            <button
                className={`chatbot-toggle-btn ${isOpen ? 'hidden' : 'fade-in'}`}
                onClick={() => setIsOpen(true)}
            >
                <Sparkles size={20} className="sparkle-icon" />
                <span className="tooltip">Ask AI Stylist</span>
            </button>

            {/* Chatbot Window */}
            <div className={`chatbot-window ${isOpen ? 'open' : ''}`}>

                <div className="chatbot-header">
                    <div className="chatbot-header-info">
                        <Sparkles size={18} />
                        <h3>AI Style Assistant</h3>
                    </div>
                    <button className="chatbot-close-btn" onClick={() => setIsOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <div className="chatbot-messages">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`message-wrapper ${msg.isBot ? 'bot' : 'user'}`}>
                            <div className="message-bubble">
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <form className="chatbot-input-area" onSubmit={handleSendMessage}>
                    <input
                        type="text"
                        placeholder="Ask about styles, fitting, or trends..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />
                    <button type="submit" disabled={!inputValue.trim()} className="send-btn">
                        <Send size={18} />
                    </button>
                </form>

            </div>
        </div>
    );
};

export default AIChatbot;
