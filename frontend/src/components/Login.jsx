import React, { useState } from 'react';
import { LogIn, User, Lock, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const navigate = useNavigate();

    const handleLogin = async (e) => {
    e.preventDefault();
    console.log("1. Login Attempt Started...");

    try {
        const response = await fetch('http://localhost:8080/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                // FIX: Changed 'formData' to 'credentials' to match your state
                username: credentials.username, 
                password: credentials.password
            }),
        });

        console.log("2. Response Status:", response.status);

        if (response.ok) {
            const user = await response.json();
            console.log("3. Login Success!", user);
            
            localStorage.setItem('user', JSON.stringify(user));
            navigate('/analyzer'); 
        } else {
            const errorText = await response.text();
            alert("Login Failed: " + errorText);
        }
    } catch (error) {
        console.error("CONNECTION ERROR:", error);
        alert("Cannot reach Backend. Check if Spring Boot is running.");
    }
};

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <LogIn size={42} color="#3b82f6" />
                    <h2 style={styles.title}>Welcome Back</h2>
                    <p style={styles.subtitle}>Sign in to access the AI Analyzer</p>
                </div>

                <form onSubmit={handleLogin} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <User size={18} style={styles.icon} />
                        <input 
                            type="text" placeholder="Username" required style={styles.input}
                            onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <Lock size={18} style={styles.icon} />
                        <input 
                            type="password" placeholder="Password" required style={styles.input}
                            onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                        />
                    </div>
                    <button type="submit" style={styles.button}>
                        Login <ArrowRight size={18} />
                    </button>
                </form>
                <p style={styles.footerText}>
                    New here? <Link to="/register" style={styles.link}>Create an account</Link>
                </p>
            </div>
        </div>
    );
};

// ... (Use the styles object from the previous response)
export default Login;
// ... existing Register component code ...

const styles = {
    container: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#020617', color: '#fff', fontFamily: 'Inter, sans-serif' },
    card: { width: '100%', maxWidth: '400px', padding: '40px', backgroundColor: '#0f172a', borderRadius: '16px', border: '1px solid #1e293b', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' },
    header: { textAlign: 'center', marginBottom: '32px' },
    title: { fontSize: '24px', fontWeight: 'bold', marginTop: '16px' },
    subtitle: { color: '#94a3b8', fontSize: '14px', marginTop: '4px' },
    form: { display: 'flex', flexDirection: 'column', gap: '20px' },
    inputGroup: { position: 'relative', display: 'flex', alignItems: 'center' },
    icon: { position: 'absolute', left: '12px', color: '#64748b' },
    input: { width: '100%', padding: '12px 12px 12px 40px', borderRadius: '8px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff', outline: 'none' },
    button: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', borderRadius: '8px', backgroundColor: '#10b981', color: '#fff', fontWeight: 'bold', border: 'none', cursor: 'pointer' },
    footerText: { textAlign: 'center', marginTop: '20px', color: '#94a3b8', fontSize: '14px' },
    link: { color: '#3b82f6', textDecoration: 'none', fontWeight: 'bold' }
};
