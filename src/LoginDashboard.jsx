import { useState } from 'react';
import { request } from './api.js';
import PasswordInput from './PasswordInput.jsx';

export default function LoginDashboard({ onLogin, notice = '' }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function submit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const d = await request('/api/login', { method: 'POST', body: { username: username.trim(), password } });
            onLogin({ role: d.role, adminPassword: d.role === 'admin' ? password : undefined });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="center-screen">
            <form className="card login-card" onSubmit={submit}>
                <h1>Selamat datang 🤍</h1>
                <p className="muted">Masukkan username dan password yang sudah diberikan.</p>
                {notice && <p className="notice">{notice}</p>}
                <label>Username
                    <input value={username} onChange={(e) => setUsername(e.target.value)} autoCapitalize="none" autoCorrect="off" required />
                </label>
                <div className="field">
                    <span>Password</span>
                    <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                {error && <p className="error">{error}</p>}
                <button className="btn" disabled={loading}>{loading ? 'Memeriksa...' : 'Masuk'}</button>
            </form>
        </main>
    );
}