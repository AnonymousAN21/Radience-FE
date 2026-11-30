import { useCallback, useState } from 'react';
import './App.css';
import LoginDashboard from './LoginDashboard.jsx';
import ClientDashboard from './ClientDashboard.jsx';
import AdminDashboard from './AdminDashboard.jsx';
import IntroAnimation from './IntroAnimation.jsx';
import useAutoLogout, { clearActivity, isExpired } from './useAutoLogout.js';

// Batas tidak aktif sebelum logout otomatis (10 menit)
const IDLE_LIMIT_MS = 10 * 60 * 1000;

function loadSession() {
    try {
        const saved = JSON.parse(sessionStorage.getItem('session'));
        if (saved && isExpired(IDLE_LIMIT_MS)) {
            sessionStorage.removeItem('session');
            clearActivity();
            return null;
        }
        return saved;
    } catch { return null; }
}

export default function App() {
    const [session, setSession] = useState(loadSession);
    const [intro, setIntro] = useState(true);     // animasi tampil sebelum login
    const [reveal, setReveal] = useState(false);  // kartu login boleh mulai muncul
    const [expired, setExpired] = useState(false);

    const mulaiReveal = useCallback(() => setReveal(true), []);
    const selesaiIntro = useCallback(() => {
        setReveal(true);
        setIntro(false);
    }, []);

    const login = (data) => {
        sessionStorage.setItem('session', JSON.stringify(data));
        setExpired(false);
        setSession(data);
    };

    const logout = () => {
        sessionStorage.removeItem('session');
        clearActivity();
        setReveal(false);
        setIntro(true);
        setSession(null);
    };

    const timeoutLogout = useCallback(() => {
        sessionStorage.removeItem('session');
        clearActivity();
        setReveal(false);
        setIntro(true);
        setExpired(true);
        setSession(null);
    }, []);

    useAutoLogout(Boolean(session), timeoutLogout, IDLE_LIMIT_MS);

    if (!session) {
        return (
            <>
                <div className={reveal ? 'login-reveal' : 'login-wait'}>
                    <LoginDashboard
                        onLogin={login}
                        notice={expired ? 'Sesi berakhir karena tidak aktif. Silakan masuk lagi.' : ''}
                    />
                </div>
                {intro && <IntroAnimation onLeaving={mulaiReveal} onDone={selesaiIntro} />}
            </>
        );
    }
    if (session.role === 'admin') return <AdminDashboard adminPassword={session.adminPassword} onLogout={logout} />;
    return <ClientDashboard onLogout={logout} />;
}