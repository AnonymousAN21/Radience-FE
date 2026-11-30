import { useState } from 'react';
import { request } from './api.js';
import PasswordInput from './PasswordInput.jsx';
import LetterViewer from './LetterViewer.jsx';

function Guide({ open, seen, onToggle }) {
    const nudge = !seen && !open;
    return (
        <div>
            <button
                type="button"
                className={`guide-btn guide-corner ${nudge ? 'nudge' : ''}`}
                onClick={onToggle}
                aria-expanded={open}
            >
                📖 {open ? 'Tutup' : seen ? 'Panduan' : 'Baca dulu'}
            </button>

            {open && (
                <div className="guide">
                    <h3>BACAA DULU INI SEBELUM LANJUTT!!! <br /><span>bahkan kalo ja lupa, screenshoot kong simpan aja</span></h3>
                    <ol>
                        <li>
                            <strong>Ketik username pribadi</strong> <br /> semaso username pribadi yaitu ngoni pe nama depan sandiri, bukang nama panggilan ne. kong cuma 1 nama depan yang lengkap depe penulisan, terus tulis huruf kecil samua. misalnya kalo ka berarti "preysli". pokoknya cuma nama muka mar huruf kecil semuanya tanpa tanda petik itu yaa.
                        </li>
                        <li>
                            <strong>Tekan Lanjut</strong> <br /> pertama kali mo buka depe pesan, abis ketik username kong kalo betul, ngoni mo beking password, silahkan semaso password manamana sesuai yang ngoni mau.
                        </li>
                        <li>
                            <strong>Buat password buatan sendiri</strong><br />
                            minimal 4 karakter, ketik ulang dikolom pa depe bawah for se konfirmasi. kalo ada input otomatis dari google, sebiarjo tetap lanjut beking.
                        </li>
                        <li>
                            <strong>Ingat baik-baik passwordnya</strong> <br />
                            inga baebae, kong catat, karena cuma ngoni yang tau. jangan share password pa teman laeng, kecuali ngni mau surat yang ka kase for ngni kong orang laeng mo baca. disclaimer depe isi personalnya ngoni, mar manamana ngoni. ka beking fitur password supaya ngoni pe privasi terjaga saja. setelah ini ngoni so bisa lia depe pesan.
                        </li>
                        <li>
                            <strong>Lain kali membuka pesan</strong><br />
                            kalo brikut mo buka ulang tu pesan, boleh sekali. mar inga baebae tu usernamenya ngoni dan ngoni pe password yaa. berikut tinggal semaso itu 2, nda perlu beking password lagi.
                        </li>
                    </ol>
                    <p className="guide-note">
                        kalo lupa password? bakabar pa kaa ajaa, owkaii?
                    </p>
                </div>
            )}
        </div>
    );
}

// Kalimat penegas, hilang setelah panduan pernah dibuka
function GuideHint({ seen }) {
    if (seen) return null;
    return (
        <p className="guide-hint">
            Baca panduan di pojok kanan atas duluu yarr my sayang-sayang gueee<span className="guide-hint-arrow" aria-hidden="true">↗</span>
        </p>
    );
}

export default function PersonalMessage({ onClose }) {
    const [step, setStep] = useState('username'); // username | setup | login | letter
    const [username, setUsername] = useState('');
    const [nama, setNama] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [member, setMember] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showGuide, setShowGuide] = useState(false);
    const [guideSeen, setGuideSeen] = useState(false);

    const toggleGuide = () => {
        setShowGuide((v) => !v);
        setGuideSeen(true);
    };

    async function run(fn) {
        setError('');
        setLoading(true);
        try { await fn(); } catch (e) { setError(e.message); } finally { setLoading(false); }
    }

    const checkUsername = (e) => {
        e.preventDefault();
        run(async () => {
            const d = await request('/api/member/check', { method: 'POST', body: { username: username.trim() } });
            setNama(d.nama);
            setStep(d.punyaPassword ? 'login' : 'setup');
        });
    };

    const setup = (e) => {
        e.preventDefault();
        if (password.length < 4) return setError('Password minimal 4 karakter');
        if (password !== confirm) return setError('Konfirmasi password tidak sama');
        run(async () => {
            const d = await request('/api/member/setup-password', {
                method: 'POST', body: { username: username.trim(), newPassword: password },
            });
            setMember(d.member);
            setStep('letter');
        });
    };

    const login = (e) => {
        e.preventDefault();
        run(async () => {
            const d = await request('/api/member/login', {
                method: 'POST', body: { username: username.trim(), password },
            });
            setMember(d.member);
            setStep('letter');
        });
    };

    return (
        <div className="overlay" onClick={onClose}>
            <div className="card modal" onClick={(e) => e.stopPropagation()}>
                <button className="close" onClick={onClose} aria-label="Tutup">×</button>

                {step === 'username' && (
                    <div>
                        <Guide open={showGuide} seen={guideSeen} onToggle={toggleGuide} />
                        <form onSubmit={checkUsername}>
                            <h2>Pesan personal</h2>
                            <GuideHint seen={guideSeen} />
                            <p className="muted">Masukkan username pribadi yang kuberikan padamu.</p>
                            <input value={username} onChange={(e) => setUsername(e.target.value)} autoCapitalize="none" autoCorrect="off" required />
                            {error && <p className="error">{error}</p>}
                            <button className="btn" disabled={loading}>Lanjut</button>
                        </form>
                    </div>
                )}

                {step === 'setup' && (
                    <div>
                        <Guide open={showGuide} seen={guideSeen} onToggle={toggleGuide} />
                        <form onSubmit={setup}>
                            <h2>Halo, {nama} 🤍</h2>
                            <GuideHint seen={guideSeen} />
                            <p className="muted">Buat password pribadimu. Hanya kamu yang akan memakainya untuk membuka pesan ini.</p>
                            <PasswordInput placeholder="Password baru" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
                            <PasswordInput placeholder="Ulangi password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
                            <p className="remember">💡 Ingat password ini baik-baik. Kamu akan memakainya lagi setiap kali ingin membuka pesanmu.</p>
                            {error && <p className="error">{error}</p>}
                            <button className="btn" disabled={loading}>Buat dan buka pesan</button>
                        </form>
                    </div>
                )}

                {step === 'login' && (
                    <form onSubmit={login}>
                        <h2>Halo, {nama} 🤍</h2>
                        <p className="muted">Masukkan password pribadimu.</p>
                        <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} />
                        {error && <p className="error">{error}</p>}
                        <button className="btn" disabled={loading}>Buka pesan</button>
                    </form>
                )}

                {step === 'letter' && (
                    <LetterViewer nama={member.nama} isiPesan={member.isiPesan} />
                )}
            </div>
        </div>
    );
}