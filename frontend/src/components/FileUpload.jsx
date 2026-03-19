import React, { useState } from 'react';
import { Upload, FileText } from 'lucide-react';

const FileUpload = ({ onUpload, loading }) => {
    const [file, setFile] = useState(null);
    const [jd, setJd] = useState('');
    const fileInputRef = useRef(null);
    // Change this line:
const handleSubmit = async (e) => { // <--- Added 'async' here
    e.preventDefault();
    if (file && jd) {
        try {
            // This waits for the onUpload (axios call) to finish
            await onUpload(file, jd); 
            
            // --- RESET LOGIC ---
            setFile(null);
            setJd('');
            if (fileInputRef.current) {
                fileInputRef.current.value = ""; 
            }
        } catch (error) {
            console.error("Upload failed:", error);
        }
    }
};

    return (
        <form onSubmit={handleSubmit} className="upload-container">
            <div className="input-group">
                <label>Job Description</label>
                <textarea 
                    value={jd} 
                    onChange={(e) => setJd(e.target.value)}
                    placeholder="Paste the job description here..."
                    required
                />
            </div>

            <div className="file-input">
                <input 
                    type="file" 
                    ref={fileInputRef}
                    accept=".pdf" 
                    onChange={(e) => setFile(e.target.files[0])} 
                    id="resume-upload"
                    hidden
                />
                <label htmlFor="resume-upload" className="file-label">
                    <Upload size={20} />
                    {file ? file.name : "Choose Resume (PDF)"}
                </label>
            </div>

            <button type="submit" disabled={loading || !file} className="analyze-btn">
                {loading ? "AI is Analyzing..." : "Analyze Resume"}
            </button>
        </form>
    );
};

export default FileUpload;