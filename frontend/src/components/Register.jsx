import React, { useState } from 'react';
import { UserPlus, User, Lock, Phone, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', password: '', phone: '' });
    const navigate = useNavigate();

    const handleRegister = async (e) => {
    e.preventDefault();
    
    // Prepare the data to match your Spring Boot User model
    const userData = {
        username: formData.username,
        password: formData.password,
        phoneNumber: formData.phone // Matches 'private String phoneNumber' in Java
    };

    try {
        const response = await fetch('http://localhost:8080/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        if (response.ok) {
            const data = await response.json();
            console.log("Success:", data);
            alert("Registration Successful! Please Login.");
            navigate('/login');
        } else {
            // This handles cases like 'Username already exists'
            const errorMsg = await response.text();
            alert("Registration Failed: " + errorMsg);
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Could not connect to the server. Is Spring Boot running?");
    }
};

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <UserPlus size={42} color="#10b981" />
                    <h2 style={styles.title}>Get Started</h2>
                    <p style={styles.subtitle}>Enter your details to register</p>
                </div>

                <form onSubmit={handleRegister} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <User size={18} style={styles.icon} />
                        <input 
                            type="text" placeholder="Username" required style={styles.input}
                            onChange={(e) => setFormData({...formData, username: e.target.value})}
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <Phone size={18} style={styles.icon} />
                        <input 
                            type="tel" placeholder="Phone Number" required style={styles.input}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                    </div>
                    <div style={styles.inputGroup}>
                        <Lock size={18} style={styles.icon} />
                        <input 
                            type="password" placeholder="Password" required style={styles.input}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                    </div>
                    <button type="submit" style={{...styles.button, backgroundColor: '#10b981'}}>
                        Register <ArrowRight size={18} />
                    </button>
                </form>
                <p style={styles.footerText}>
                    Have an account? <Link to="/login" style={styles.link}>Login here</Link>
                </p>
            </div>
        </div>
    );
};
// ... (Use the styles object)
export default Register;
const styles = {
    container: {
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#020617', 
        color: '#fff', 
        fontFamily: 'Inter, sans-serif'
    },
    card: {
        width: '100%', 
        maxWidth: '400px', 
        padding: '40px', 
        backgroundColor: '#0f172a',
        borderRadius: '16px', 
        border: '1px solid #1e293b', 
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
    },
    header: { textAlign: 'center', marginBottom: '32px' },
    title: { fontSize: '24px', fontWeight: 'bold', marginTop: '16px' },
    subtitle: { color: '#94a3b8', fontSize: '14px', marginTop: '4px' },
    form: { display: 'flex', flexDirection: 'column', gap: '20px' },
    inputGroup: { position: 'relative', display: 'flex', alignItems: 'center' },
    icon: { position: 'absolute', left: '12px', color: '#64748b' },
    input: {
        width: '100%', 
        padding: '12px 12px 12px 40px', 
        borderRadius: '8px',
        backgroundColor: '#1e293b', 
        border: '1px solid #334155', 
        color: '#fff', 
        outline: 'none'
    },
    button: {
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: '8px',
        padding: '12px', 
        borderRadius: '8px', 
        backgroundColor: '#10b981', // Green for Register
        color: '#fff',
        fontWeight: 'bold', 
        border: 'none', 
        cursor: 'pointer'
    },
    footerText: { textAlign: 'center', marginTop: '20px', color: '#94a3b8', fontSize: '14px' },
    link: { color: '#3b82f6', textDecoration: 'none', fontWeight: 'bold' }
};