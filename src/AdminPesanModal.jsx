import { useState } from 'react';
import LetterViewer from './LetterViewer.jsx';

export default function AdminPesanModal({ members, onClose }) {
    const [selected, setSelected] = useState(null);

    return (
        <div className="overlay" onClick={onClose}>
            <div className="card modal" onClick={(e) => e.stopPropagation()}>
                <button className="close" onClick={onClose} aria-label="Tutup">×</button>

                {!selected ? (
                    <div>
                        <h2>Pesan personal</h2>
                        <p className="muted">Mode admin: pilih member untuk membaca pesannya.</p>
                        {members.length === 0 && <p className="muted">Belum ada member.</p>}
                        <div className="pick-list">
                            {members.map((m) => (
                                <button key={m.id} className="pick-item" onClick={() => setSelected(m)}>
                                    <span>{m.nama}</span>
                                    <span className="muted small">
                                        {m.isiPesan ? 'ada pesan' : 'pesan kosong'}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div>
                        <button className="btn-link" onClick={() => setSelected(null)}>← Pilih member lain</button>
                        <LetterViewer key={selected.id} nama={selected.nama} isiPesan={selected.isiPesan} />
                    </div>
                )}
            </div>
        </div>
    );
}