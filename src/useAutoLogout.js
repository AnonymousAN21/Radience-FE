import { useEffect } from 'react';

const KEY = 'lastActive';

const now = () => Date.now();
const read = () => {
    try { return Number(sessionStorage.getItem(KEY)) || 0; } catch { return 0; }
};
export const touch = () => {
    try { sessionStorage.setItem(KEY, String(now())); } catch { /* abaikan */ }
};
export const clearActivity = () => {
    try { sessionStorage.removeItem(KEY); } catch { /* abaikan */ }
};
export const isExpired = (limit) => {
    const last = read();
    return last > 0 && now() - last > limit;
};

// Aktif hanya saat enabled = true (yaitu saat sudah login)
export default function useAutoLogout(enabled, onTimeout, limit) {
    useEffect(() => {
        if (!enabled) return;
        touch();

        const checkOrTouch = () => {
            if (isExpired(limit)) onTimeout();
            else touch();
        };

        let lastTouch = 0;
        const onActivity = () => {
            const t = now();
            if (t - lastTouch < 5000) return; // batasi penulisan tiap 5 detik
            lastTouch = t;
            checkOrTouch();
        };
        const onVisible = () => {
            if (document.visibilityState === 'visible') {
                if (isExpired(limit)) onTimeout(); // cek dulu, jangan langsung dicatat aktif
            }
        };

        const events = ['pointerdown', 'keydown', 'touchstart', 'scroll', 'mousemove'];
        events.forEach((e) => window.addEventListener(e, onActivity, { passive: true }));
        document.addEventListener('visibilitychange', onVisible);
        window.addEventListener('focus', onVisible);
        const timer = setInterval(() => { if (isExpired(limit)) onTimeout(); }, 15000);

        return () => {
            events.forEach((e) => window.removeEventListener(e, onActivity));
            document.removeEventListener('visibilitychange', onVisible);
            window.removeEventListener('focus', onVisible);
            clearInterval(timer);
        };
    }, [enabled, onTimeout, limit]);
}