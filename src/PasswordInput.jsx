import { useState } from 'react';

const Eye = (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);
const EyeOff = (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17.94 17.94A10.9 10.9 0 0 1 12 19c-7 0-11-7-11-7a19.8 19.8 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A10.9 10.9 0 0 1 12 5c7 0 11 7 11 7a19.7 19.7 0 0 1-3.17 4.19" />
        <path d="M14.12 14.12A3 3 0 1 1 9.88 9.88" />
        <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
);

export default function PasswordInput({ value, onChange, placeholder, autoComplete = 'current-password', id, required = true }) {
    const [show, setShow] = useState(false);

    return (
        <div className="pw-wrap">
            <input
                id={id}
                type={show ? 'text' : 'password'}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                autoComplete={autoComplete}
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                required={required}
            />
            <button
                type="button"
                className="pw-toggle"
                onMouseDown={(e) => e.preventDefault()} // keyboard HP tidak tertutup saat ditekan
                onClick={() => setShow((s) => !s)}
                aria-label={show ? 'Sembunyikan password' : 'Lihat password'}
                aria-pressed={show}
            >
                {show ? EyeOff : Eye}
            </button>
        </div>
    );
}