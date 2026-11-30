import { useEffect, useMemo, useState } from 'react';

const COLS = 25;
const ROWS = 25;

// Kecepatan kepingan menyatu: 1 = cepat, 1.8 = pelan
const SLOW = 2;

// Penegasan setelah logo menyatu
const GLOW_AT = 3300;    // ms: mulai bersinar
const GLOW_IN_MS = 1500; // ms: cahaya menyala sampai penuh
const HOLD_MS = 2500;    // ms: logo utuh ditahan sebelum memudar
const LEAVE_MS = 5000;   // ms: durasi perpindahan ke login

export default function IntroAnimation({ src = '/media/logo.jpeg', onDone, onLeaving }) {
    const [ready, setReady] = useState(false);
    const [phase, setPhase] = useState('assemble'); // assemble | glow | leave

    const tiles = useMemo(() => {
        const list = [];
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const angle = Math.random() * Math.PI * 2;
                const dist = 500 + Math.random() * 450;
                list.push({
                    key: `${r}-${c}`,
                    r, c,
                    x: Math.round(Math.cos(angle) * dist),
                    y: Math.round(Math.sin(angle) * dist),
                    rot: Math.round((Math.random() - 0.5) * 720),
                    delay: Math.round(Math.random() * 700 * SLOW),
                });
            }
        }
        return list;
    }, []);

    useEffect(() => {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
            console.warn('[Intro] dilewati: mode kurangi animasi aktif');
            onDone();
            return;
        }

        const img = new Image();
        img.onload = () => setReady(true);
        img.onerror = () => {
            console.warn('[Intro] dilewati: logo tidak ditemukan di ' + src);
            onDone();
        };
        img.src = src;
        const fallback = setTimeout(() => setReady(true), 3000);
        return () => clearTimeout(fallback);
    }, [src, onDone]);

    // Urutan: menyatu, bersinar, memudar, selesai (semua mengikuti SLOW)
    // useEffect(() => {
    //     if (!ready) return;
    //     const t1 = setTimeout(() => setPhase('glow'), 2100 * SLOW);
    //     const t2 = setTimeout(() => setPhase('leave'), 3100 * SLOW);
    //     const t3 = setTimeout(() => onDone(), 3800 * SLOW);
    //     return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    // }, [ready, onDone]);
    useEffect(() => {
    if (!ready) return;
    const t1 = setTimeout(() => setPhase('glow'), GLOW_AT);
    const t2 = setTimeout(() => {
        setPhase('leave');
        onLeaving?.(); // kartu login mulai muncul bersamaan dengan intro memudar
    }, GLOW_AT + HOLD_MS);
    const t3 = setTimeout(() => onDone(), GLOW_AT + HOLD_MS + LEAVE_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    }, [ready, onDone, onLeaving]);

    return (
        <div
            className={`intro ${phase === 'leave' ? 'intro-leave' : ''}`}
            style={{ '--slow': SLOW, '--glow-in': `${GLOW_IN_MS}ms`, '--leave-ms': `${LEAVE_MS}ms` }}
            onClick={onDone}
        >
            {ready && (
                <div className={`intro-stage ${phase === 'glow' ? 'intro-glow' : ''}`}>
                    {tiles.map((t) => (
                        <span
                            key={t.key}
                            className="intro-tile"
                            style={{
                                left: `${(t.c * 100) / COLS}%`,
                                top: `${(t.r * 100) / ROWS}%`,
                                width: `calc(${100 / COLS}% + 1px)`,
                                height: `calc(${100 / ROWS}% + 1px)`,
                                backgroundImage: `url(${src})`,
                                backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                                backgroundPosition: `${(t.c / (COLS - 1)) * 100}% ${(t.r / (ROWS - 1)) * 100}%`,
                                '--x': `${t.x}px`,
                                '--y': `${t.y}px`,
                                '--r': `${t.rot}deg`,
                                animationDelay: `${t.delay}ms`,
                            }}
                        />
                    ))}
                </div>
            )}
            <span className="intro-skip">Ketuk untuk lewati</span>
        </div>
    );
}