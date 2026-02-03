import React, { useState, useRef, useEffect } from 'react';
import { MessageCircleCode, X, Send, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const ChatbotIcon = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your Hostel AI. How can I help you?", isBot: true }
  ]);
  
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom jab naya message aaye
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // 1. User ka message add karein
    const userMsg = { text: inputValue, isBot: false };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    // 2. Bot ka reply (Simulated delay ke saath)
    setTimeout(() => {
      const botReply = { 
        text: "Thanks for reaching out! Our team has been notified about your query: '" + userMsg.text + "'", 
        isBot: true 
      };
      setMessages((prev) => [...prev, botReply]);
    }, 1000);
  };

  return (
    <div className="position-fixed" style={{ bottom: '30px', right: '30px', zIndex: 9999 }}>
      
      {/* --- CHAT WINDOW --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="card shadow-lg border-0 mb-3"
            style={{ width: '350px', borderRadius: '20px', overflow: 'hidden' }}
          >
            {/* Header */}
            <div className="p-3 text-white d-flex justify-content-between align-items-center" style={{ backgroundColor: '#4F46E5' }}>
              <div className="d-flex align-items-center">
                <div className="bg-white rounded-circle p-1 me-2">
                   <Bot size={20} className="text-primary" />
                </div>
                <span className="fw-bold">Hostel Support AI</span>
              </div>
              <X size={20} className="cursor-pointer" onClick={() => setIsOpen(false)} />
            </div>

            {/* Chat Body */}
            <div className="p-3 bg-light" style={{ height: '320px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
              {messages.map((m, i) => (
                <div key={i} className={`d-flex mb-3 ${m.isBot ? 'justify-content-start' : 'justify-content-end align-items-end'}`}>
                  {m.isBot && <Bot size={15} className="me-1 text-primary opacity-50" />}
                  <div className={`p-2 px-3 rounded-4 small shadow-sm ${m.isBot ? 'bg-white text-dark' : 'bg-primary text-white'}`} 
                       style={{ maxWidth: '75%', borderRadius: m.isBot ? '20px 20px 20px 5px' : '20px 20px 5px 20px' }}>
                    {m.text}
                  </div>
                  {!m.isBot && <User size={15} className="ms-1 text-primary opacity-50" />}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSendMessage} className="p-2 bg-white border-top d-flex gap-2 align-items-center">
              <input 
                type="text" 
                className="form-control form-control-sm border-0 bg-light rounded-pill px-3" 
                placeholder="Type your message..." 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button 
                type="submit" 
                className="btn btn-primary btn-sm rounded-circle d-flex align-items-center justify-content-center"
                style={{ width: '35px', height: '35px' }}
                disabled={!inputValue.trim()}
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- FLOATING ICON --- */}
      <motion.div 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="shadow-lg d-flex align-items-center justify-content-center text-white position-relative"
        style={{ 
          width: '65px', height: '65px', 
          borderRadius: '50%', cursor: 'pointer',
          backgroundColor: '#4F46E5',
          border: '4px solid white'
        }}
      >
        {isOpen ? <X size={28} /> : <MessageCircleCode size={28} />}
        {!isOpen && (
           <span className="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle animate-pulse"></span>
        )}
      </motion.div>
    </div>
  );
};

export default ChatbotIcon;