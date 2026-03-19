import React from 'react';
import { 
  CheckCircle, 
  AlertCircle, 
  Lightbulb, 
  Target, 
  Zap, 
  TrendingUp, 
  Award 
} from 'lucide-react';

// ... (imports remain the same)

const AnalysisResult = ({ result }) => {
    if (!result) return null;

    return (
        <div className="result-card" style={{ /* styles... */ }}>
            
            {/* 1. Score Section */}
            <div className="score-section" style={{ textAlign: 'center', marginBottom: '30px' }}>
                {/* ... */}
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#60a5fa' }}>
                    <Target size={18} /> ATS SCORE
                </h4>
                <span>{result.atsScore}%</span>
            </div>

            {/* 2. Role Suitability - CHANGE: result.roleSuitability */}
            <div className="detail-section" style={{ marginBottom: '20px' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#60a5fa' }}>
                    <Target size={18} /> Role Suitability
                </h4>
                <p style={{ color: '#cbd5e1', marginTop: '5px' }}>
                    {result.roleSuitability || "N/A"} 
                </p>
            </div>

            {/* 3. Missing Keywords - (This one is already correct) */}
            <div className="detail-section" style={{ marginBottom: '20px' }}>
                {/* ... */}
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#60a5fa' }}>
                    <Target size={18} /> Missing Keywords
                </h4>
                <p>{result.missingKeywords || "No major keywords missing!"}</p>
            </div>

            {/* 4. AI Suggestions - (This one is already correct) */}
            <div className="detail-section" style={{ marginBottom: '20px' }}>
                {/* ... */}
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#60a5fa' }}>
                    <Target size={18} /> Improvement Suggestions
                </h4>
                <p>{result.suggestions}</p>
            </div>

            {/* 5. Power Verbs - CHANGE: result.powerVerbs (It's a string in the DB now) */}
            <div className="detail-section" style={{ marginBottom: '20px' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a78bfa' }}>
                    <Award size={18} /> Recommended Power Verbs
                </h4>
                <p style={{ color: '#cbd5e1', marginTop: '5px' }}>
                    {result.powerVerbs || "N/A"}
                </p>
            </div>

            {/* 6. Readiness & Market Level - CHANGE: result.technicalReadiness & result.estimatedMarketLevel */}
            <div style={{ display: 'flex', gap: '20px', borderTop: '1px solid #333', paddingTop: '20px' }}>
                <div className="detail-section" style={{ flex: 1 }}>
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', fontSize: '14px' }}>
                        <Zap size={16} /> Readiness
                    </h4>
                    <p style={{ color: '#fff', fontWeight: 'bold' }}>
                        {result.technicalReadiness || "N/A"}
                    </p>
                </div>
                <div className="detail-section" style={{ flex: 1 }}>
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#818cf8', fontSize: '14px' }}>
                        <TrendingUp size={16} /> Market Level
                    </h4>
                    <p style={{ color: '#fff', fontWeight: 'bold' }}>
                        {result.estimatedMarketLevel || "N/A"}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AnalysisResult;