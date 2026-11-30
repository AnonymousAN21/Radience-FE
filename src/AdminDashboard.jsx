import { useEffect, useState } from 'react';
import { request } from './api.js';
import ClientDashboard from './ClientDashboard.jsx';

const kosong = { nama: '', usernameDefault: '', isiPesan: '' };

export default function AdminDashboard({ adminPassword, onLogout }) {
    const [tab, setTab] = useState('member'); // member | client
    const [members, setMembers] = useState([]);
    const [form, setForm] = useState(kosong);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');
    const [info, setInfo] = useState('');

    const call = (path, opts = {}) => request(path, { ...opts, adminPassword });

    async function load() {
        try { setMembers(await call('/api/members')); } catch (e) { setError(e.message); }
    }
    useEffect(() => { load(); }, []);

    async function save(e) {
        e.preventDefault();
        setError(''); setInfo('');
        try {
            if (editingId) {
                await call(`/api/members/${editingId}`, { method: 'PUT', body: form });
                setInfo('Perubahan disimpan');
            } else {
                await call('/api/members', { method: 'POST', body: form });
                setInfo('Member ditambahkan');
            }
            setForm(kosong); setEditingId(null);
            load();
        } catch (err) { setError(err.message); }
    }

    function edit(m) {
        setEditingId(m.id);
        setForm({ nama: m.nama, usernameDefault: m.usernameDefault, isiPesan: m.isiPesan || '' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function resetPassword(m) {
        if (!confirm(`Reset password ${m.nama}?`)) return;
        try {
            await call(`/api/members/${m.id}`, { method: 'PUT', body: { resetPassword: true } });
            load();
        } catch (err) { setError(err.message); }
    }

    async function hapus(m) {
        if (!confirm(`Hapus ${m.nama}?`)) return;
        try {
            await call(`/api/members/${m.id}`, { method: 'DELETE' });
            load();
        } catch (err) { setError(err.message); }
    }

    return (
        <>
            <nav className="admin-nav">
                <div className="admin-nav-inner">
                    <button
                        className={`tab ${tab === 'member' ? 'active' : ''}`}
                        onClick={() => setTab('member')}
                    >
                        Kelola member
                    </button>
                    <button
                        className={`tab ${tab === 'client' ? 'active' : ''}`}
                        onClick={() => setTab('client')}
                    >
                        Tampilan client
                    </button>
                    <button className="btn-link nav-logout" onClick={onLogout}>Keluar</button>
                </div>
            </nav>

            {tab === 'client' ? (
                <ClientDashboard preview members={members}/>
            ) : (
                <main className="page">
                    <form className="card admin-form" onSubmit={save}>
                        <h2>{editingId ? 'Edit member' : 'Tambah member'}</h2>
                        <input placeholder="Nama" value={form.nama}
                            onChange={(e) => setForm({ ...form, nama: e.target.value })} required />
                        <input placeholder="Username rahasia (jangan hanya nama)" autoCapitalize="none"
                            value={form.usernameDefault}
                            onChange={(e) => setForm({ ...form, usernameDefault: e.target.value })} required />
                        <textarea rows={10}
                            placeholder={'Isi pesan.\nTulis --- di baris sendiri untuk memisahkan halaman.\nTulis ~~ Penutup | Namamu di baris sendiri untuk mengubah tanda tangan.'}
                            value={form.isiPesan}
                            onChange={(e) => setForm({ ...form, isiPesan: e.target.value })} />
                        {error && <p className="error">{error}</p>}
                        {info && <p className="ok">{info}</p>}
                        <div className="row">
                            <button className="btn">{editingId ? 'Simpan' : 'Tambah'}</button>
                            {editingId && (
                                <button type="button" className="btn-link"
                                    onClick={() => { setEditingId(null); setForm(kosong); }}>
                                    Batal
                                </button>
                            )}
                        </div>
                    </form>

                    <h2>Member ({members.length})</h2>
                    <div className="member-list">
                        {members.map((m) => (
                            <div key={m.id} className="card member">
                                <div>
                                    <strong>{m.nama}</strong>
                                    <div className="muted small">{m.usernameDefault}</div>
                                    <div className="small">
                                        {m.punyaPassword ? '🔑 Sudah buat password' : '⏳ Belum buat password'}
                                        {' · '}{m.sudahDibaca ? '✅ Sudah dibaca' : '📭 Belum dibaca'}
                                    </div>
                                </div>
                                <div className="row">
                                    <button className="btn-link" onClick={() => edit(m)}>Edit</button>
                                    <button className="btn-link" onClick={() => resetPassword(m)}>Reset password</button>
                                    <button className="btn-link danger" onClick={() => hapus(m)}>Hapus</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            )}
        </>
    );
}