import React, { useState, useRef, useEffect } from 'react';
import { uploadResume } from './services/api';
import { Send, Plus, User, Bot, FileText, Sparkles } from 'lucide-react';
import AnalysisResult from './components/AnalysisResult';
import './App.css';

function App() {
    const [messages, setMessages] = useState([
        { role: 'ai', content: 'Hello. Upload your resume and paste the Job Description to begin the analysis.' }
    ]);
    const [jd, setJd] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    const handleSend = async () => {
        if (!file || !jd) return;
        const userMsg = { role: 'user', content: `Analyzing: ${file.name}` };
        setMessages(prev => [...prev, userMsg]);
        setLoading(true);

        try {
            const data = await uploadResume(file, jd);
            setMessages(prev => [...prev, { role: 'ai', isReport: true, data: data }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'ai', content: 'Analysis failed. Please check your backend connection.' }]);
        } finally {
            setLoading(false);
            setFile(null);
            setJd('');
        }
    };

    return (
        <div className="chat-container">
            {/* Header */}
            <header className="chat-header">
                <div className="header-content">
                    <Sparkles size={20} color="#3b82f6" />
                    <h2>AI RESUME ANALYZER</h2>
                </div>
            </header>

            {/* Messages - Centered portion */}
            <main className="message-list">
                <div className="content-limiter">
                    {messages.map((msg, i) => (
                        <div key={i} className={`message-wrapper ${msg.role}`}>
                            <div className="avatar">
                                {msg.role === 'ai' ? <Bot size={18} /> : <User size={18} />}
                            </div>
                            <div className="message-content">
                                {msg.isReport ? <AnalysisResult result={msg.data} /> : <p>{msg.content}</p>}
                            </div>
                        </div>
                    ))}
                    {loading && <div className="typing-status">Processing with AI...</div>}
                    <div ref={scrollRef} />
                </div>
            </main>

            {/* Input - Centered medium width */}
            <footer className="chat-input-area">
                <div className="content-limiter">
                    <div className="input-box">
                        <label htmlFor="file-upload" className="plus-icon">
                            <Plus size={22} />
                            <input id="file-upload" type="file" hidden onChange={(e) => setFile(e.target.files[0])} />
                        </label>
                        
                        <textarea 
                            placeholder="Paste Job Description here..." 
                            value={jd}
                            rows="1"
                            onChange={(e) => setJd(e.target.value)}
                        />

                        <button className="send-btn" onClick={handleSend} disabled={!file || !jd || loading}>
                            <Send size={18} fill="currentColor" />
                        </button>
                    </div>
                    {file && <div className="file-preview"><FileText size={14}/> {file.name}</div>}
                    <p className="disclaimer">AI may take a moment to generate your report.</p>
                </div>
            </footer>
        </div>
    );
}

export default App;