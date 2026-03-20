import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { uploadResume } from './services/api';
import { Send, Plus, User, Bot, FileText, Sparkles, LogOut } from 'lucide-react';
import AnalysisResult from './components/AnalysisResult';
import Login from './components/Login';
import Register from './components/Register';
import History from './components/History';
import './App.css';

// --- MAIN ANALYZER COMPONENT ---
function ResumeAnalyzer() {
    const [messages, setMessages] = useState([
        { role: 'ai', content: 'Hello! Upload your resume and paste the Job Description to begin the analysis.' }
    ]);
    const [jd, setJd] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    
    const scrollRef = useRef(null);
    const fileInputRef = useRef(null); // FIX: To reset the file input DOM
    const navigate = useNavigate();

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading]);

    const handleSend = async () => {
    if (!file || !jd) return;
    
    // 1. Get current logged-in user from localStorage
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (!storedUser) {
        alert("Session expired. Please login again.");
        navigate('/login');
        return;
    }

    const fileName = file.name;
    const userMsg = { role: 'user', content: `Analyzing: ${fileName}` };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
        // 2. Get the AI Result from your Flask/Python backend
        const data = await uploadResume(file, jd);
        
        // 3. Update the UI with the report
        setMessages(prev => [...prev, { role: 'ai', isReport: true, data: data }]);

        // 4. --- SAVE TO DATABASE HISTORY ---
        await fetch(`http://localhost:8080/api/analysis/save?userId=${storedUser.id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                filename: fileName,
                atsScore: data.atsScore,
                jdText: jd,
                missingKeywords: data.missingKeywords,
                suggestions: data.suggestions,
                roleSuitability: data.roleSuitability,
                powerVerbs: data.powerVerbs,
                technicalReadiness: data.technicalReadiness,
                estimatedMarketValue: data.estimatedMarketLevel // Match your SQL column name
            })
        });
        console.log("Analysis saved to MySQL successfully.");

    } catch (err) {
        console.error("Error:", err);
        setMessages(prev => [...prev, { role: 'ai', content: 'Analysis failed. Please check your backend connection.' }]);
    } finally {
        setLoading(false);
        setFile(null);
        setJd('');
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }
};

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <div className="chat-container">
            <header className="chat-header">
                <div className="header-content">
                    <Sparkles size={20} color="#3b82f6" />
                    <h2>AI RESUME ANALYZER</h2>
                </div>
                <button onClick={handleLogout} className="logout-btn">
                    <LogOut size={18} />
                </button>
            </header>

            <main className="message-list">
                <div className="content-limiter">
                    {/* Chat Messages */}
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

                    {/* --- UPDATED: History Section --- */}
                    {/* We display the history table here so it scrolls with the chat */}
                    <div style={{ marginTop: '40px', paddingBottom: '20px' }}>
                        <History />
                    </div>

                    {loading && <div className="typing-status">Processing with Llama 3 AI...</div>}
                    <div ref={scrollRef} />
                </div>
            </main>

            <footer className="chat-input-area">
                <div className="content-limiter">
                    <div className="input-box">
                        <label htmlFor="file-upload" className="plus-icon">
                            <Plus size={22} />
                            <input 
                                id="file-upload" 
                                type="file" 
                                hidden 
                                ref={fileInputRef} 
                                onChange={(e) => setFile(e.target.files[0])} 
                            />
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
                    <p className="disclaimer">AI insights are generated by Llama 3.</p>
                </div>
            </footer>
        </div>
    );
}



function App() {
  return (
    <Router>
      <Routes>
        {/* 1. This line fixes the blank screen at http://localhost:5173/ */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* 2. Your existing routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/analyzer" element={<ResumeAnalyzer />} />
        {/* 3. Catch-all: If user types a random URL, send them to login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;