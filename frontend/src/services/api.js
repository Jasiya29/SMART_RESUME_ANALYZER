import axios from 'axios';

// IMPORTANT: Do NOT include http://localhost:8080 here. 
// The proxy in vite.config.js handles the domain.
const API_BASE_URL = '/api/resumes'; 

export const uploadResume = async (file, jd) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('jd', jd);

    return axios.post(`${API_BASE_URL}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 1200000 // 20 mins frontend timeout
    }).then(res => res.data);
};