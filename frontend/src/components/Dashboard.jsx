import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, Zap } from 'lucide-react';
import AnalysisResult from './AnalysisResult';
import History from './History';

const Dashboard = () => {
    const [currentResult, setCurrentResult] = useState(null);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loggedInUser = localStorage.getItem('user');
        if (!loggedInUser) {
            navigate('/login');
        } else {
            setUser(JSON.parse(loggedInUser));
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    // Dummy function to simulate AI Analysis for the demo
    const runAnalysis = () => {
        const dummyResult = {
            filename: "resume_v1.pdf",
            atsScore: 85,
            roleSuitability: "Software Engineer",
            missingKeywords: "Docker, Kubernetes, AWS",
            suggestions: "Add more quantifiable achievements in your work experience.",
            powerVerbs: "Spearheaded, Optimized, Orchestrated",
            technicalReadiness: "High",
            estimatedMarketLevel: "Mid-Senior"
        };
        setCurrentResult(dummyResult);
        saveToDatabase(dummyResult);
    };

    const saveToDatabase = async (data) => {
        try {
            await fetch(`http://localhost:8080/api/analysis/save?userId=${user.id}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            // You could trigger a refresh of the History component here if needed
        } catch (error) {
            console.error("Auto-save failed:", error);
        }
    };

    if (!user) return null;

    return (
        <div style={dashStyles.container}>
            {/* Navbar */}
            <nav style={dashStyles.nav}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Zap color="#10b981" fill="#10b981" />
                    <span style={{ fontWeight: 'bold', fontSize: '20px' }}>AI Talent Scout</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <span style={{ color: '#94a3b8' }}>Welcome, <b>{user.username}</b></span>
                    <button onClick={handleLogout} style={dashStyles.logoutBtn}>
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </nav>

            <main style={dashStyles.main}>
                <div style={dashStyles.uploadCard}>
                    <h2>Analyze New Resume</h2>
                    <p style={{ color: '#94a3b8', marginBottom: '20px' }}>Upload your PDF to see your ATS score and AI improvements.</p>
                    <button onClick={runAnalysis} style={dashStyles.analyzeBtn}>
                        Upload & Analyze Resume
                    </button>
                </div>

                {/* Show Result if available */}
                {currentResult && <AnalysisResult result={currentResult} />}

                {/* Always show History */}
                <History />
            </main>
        </div>
    );
};

const dashStyles = {
    container: { minHeight: '100vh', backgroundColor: '#020617', color: '#fff', fontFamily: 'Inter, sans-serif' },
    nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', backgroundColor: '#0f172a', borderBottom: '1px solid #1e293b' },
    logoutBtn: { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'transparent', border: '1px solid #334155', color: '#fff', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' },
    main: { maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' },
    uploadCard: { backgroundColor: '#0f172a', padding: '40px', borderRadius: '16px', border: '1px dashed #334155', textAlign: 'center', marginBottom: '30px' },
    analyzeBtn: { backgroundColor: '#3b82f6', color: '#fff', padding: '12px 32px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' }
};

export default Dashboard;