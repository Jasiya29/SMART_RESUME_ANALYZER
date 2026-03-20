import React, { useEffect, useState } from 'react';
import { Trash2, Clock, FileText, ChevronRight } from 'lucide-react';

const History = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchHistory = async () => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) return;

        try {
            const response = await fetch(`http://localhost:8080/api/analysis/history/${user.id}`);
            if (response.ok) {
                const data = await response.json();
                // If backend returns "No history found" string, set empty array
                setHistory(Array.isArray(data) ? data : []);
            }
        } catch (error) {
            console.error("Error fetching history:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this record from history?")) return;
        try {
            const response = await fetch(`http://localhost:8080/api/analysis/delete/${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                setHistory(history.filter(item => item.id !== id));
            }
        } catch (error) {
            alert("Delete failed");
        }
    };

    if (loading) return <div style={{ color: '#94a3b8', textAlign: 'center' }}>Loading history...</div>;

    return (
        <div style={styles.historyContainer}>
            <h3 style={styles.historyTitle}><Clock size={20} /> Past Analyses</h3>
            {history.length === 0 ? (
                <p style={{ color: '#64748b', fontSize: '14px' }}>No history available yet.</p>
            ) : (
                <div style={styles.tableResponsive}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.thRow}>
                                <th style={styles.th}>File</th>
                                <th style={styles.th}>Score</th>
                                <th style={styles.th}>Role</th>
                                <th style={styles.th}>Date</th>
                                <th style={styles.th}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((item) => (
                                <tr key={item.id} style={styles.tr}>
                                    <td style={styles.td}><FileText size={14} style={{marginRight: '8px'}} />{item.filename}</td>
                                    <td style={{...styles.td, color: item.atsScore > 70 ? '#10b981' : '#f59e0b', fontWeight: 'bold'}}>
                                        {item.atsScore}%
                                    </td>
                                    <td style={styles.td}>{item.roleSuitability}</td>
                                    <td style={styles.td}>{new Date(item.createdAt).toLocaleDateString()}</td>
                                    <td style={styles.td}>
                                        <button onClick={() => handleDelete(item.id)} style={styles.deleteBtn}>
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

const styles = {
    historyContainer: { marginTop: '40px', padding: '24px', backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid #1e293b' },
    historyTitle: { display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', marginBottom: '20px', fontSize: '18px' },
    tableResponsive: { overflowX: 'auto' },
    table: { width: '100%', borderCollapse: 'collapse', color: '#cbd5e1', fontSize: '14px' },
    thRow: { borderBottom: '1px solid #334155' },
    th: { textAlign: 'left', padding: '12px', color: '#94a3b8', fontWeight: '600' },
    td: { padding: '12px', borderBottom: '1px solid #1e293b' },
    tr: { transition: 'background 0.2s', ':hover': { backgroundColor: '#1e293b' } },
    deleteBtn: { background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '4px' }
};

export default History;