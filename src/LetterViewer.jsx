import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// Penutup bawaan kalau pesan tidak punya baris ~~
const DEFAULT_CLOSING = 'Tertanda dengan penuh kasih';
const DEFAULT_NAME = 'ur ka prey'; // kosongkan kalau tidak mau ada nama

// Pisahkan isi surat dari baris penutup (~~)
function parseMessage(text) {
    const raw = text || '';
    const sign = { closing: DEFAULT_CLOSING, name: DEFAULT_NAME, hidden: false };
    const lines = raw.split('\n');

    let idx = -1;
    for (let i = lines.length - 1; i >= 0; i--) {
        if (/^\s*~~/.test(lines[i])) { idx = i; break; }
    }

    let body = raw;
    if (idx !== -1) {
        const spec = lines[idx].replace(/^\s*~~\s*/, '').trim();
        lines.splice(idx, 1);
        body = lines.join('\n');

        if (spec === '-') {
            sign.hidden = true;
        } else if (spec) {
            const [closing, name] = spec.split('|').map((s) => s.trim());
            if (closing) sign.closing = closing;
            if (name !== undefined) sign.name = name;
        }
    }
    return { body, sign };
}

// Halaman surat dipisah dengan baris yang hanya berisi ---
function splitPages(body) {
    const pages = body.split(/^\s*---\s*$/m).map((s) => s.trim()).filter(Boolean);
    return pages.length ? pages : null;
}

// Penutup surat: animasi jalan saat terlihat, diulang tiap kali terlihat lagi
function Sign({ sign }) {
    const ref = useRef(null);
    const [play, setPlay] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === 'undefined') { setPlay(true); return; }

        const io = new IntersectionObserver(([entry]) => {
            if (entry.intersectionRatio >= 0.8) setPlay(true);        // hampir seluruhnya terlihat: mulai
            else if (entry.intersectionRatio < 0.4) setPlay(false);   // hampir hilang: reset agar bisa diulang
        }, { threshold: [0, 0.3, 0.8, 1] });

        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div ref={ref} className={`sign ${play ? 'play' : ''}`}>
            <svg className="sign-flourish" viewBox="0 0 240 24" aria-hidden="true">
                <path pathLength="1" d="M4 12 C 40 2, 70 22, 110 12 S 190 2, 236 12" />
            </svg>
            <div className="sign-closing">{sign.closing}</div>
            {sign.name && <div className="sign-name">{sign.name}</div>}
            <div className="sign-heart" aria-hidden="true">♥</div>
        </div>
    );
}

export default function LetterViewer({ nama, isiPesan }) {
    const [page, setPage] = useState(0);
    const [flip, setFlip] = useState('');
    const rootRef = useRef(null);
    const pertama = useRef(true);

    const { body, sign } = parseMessage(isiPesan);
    const parsed = splitPages(body);
    const adaIsi = Boolean(parsed);
    const pages = parsed || ['Pesan untukmu belum ditulis.'];
    const halamanTerakhir = page === pages.length - 1;

    // Setiap halaman berganti: gulir kotak surat kembali ke baris pertama
    useLayoutEffect(() => {
        if (pertama.current) { pertama.current = false; return; }
        const el = rootRef.current;
        if (!el) return;
        const modal = el.closest('.modal');
        const overlay = el.closest('.overlay');
        if (modal) modal.scrollTop = 0;
        if (overlay) overlay.scrollTop = 0;
    }, [page]);

    const turn = (to) => {
        setFlip('out');
        setTimeout(() => {
            setPage(to);
            setFlip('in');
            setTimeout(() => setFlip(''), 300);
        }, 300);
    };

    return (
        <div ref={rootRef}>
            <p className="muted">Untuk {nama}🤍</p>

            <div className={`letter ${flip ? 'flip-' + flip : ''}`}>
                {pages[page]}

                {halamanTerakhir && adaIsi && !sign.hidden && (
                    <Sign key={`sign-${page}`} sign={sign} />
                )}
            </div>

            <div className="letter-nav">
                {page > 0 && <button className="btn-link" onClick={() => turn(page - 1)}>← Halaman sebelumnya</button>}
                <span className="muted">{page + 1} / {pages.length}</span>
                {page < pages.length - 1 && <button className="btn-link" onClick={() => turn(page + 1)}>Balik halaman →</button>}
            </div>
        </div>
    );
}