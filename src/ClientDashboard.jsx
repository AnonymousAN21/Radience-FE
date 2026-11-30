import { useEffect, useRef, useState } from 'react';
import PersonalMessage from './PersonalMessage.jsx';
import AdminPesanModal from './AdminPesanModal.jsx';

/* ================== ISI YANG BISA KAMU GANTI ================== */

const FOTO_UTAMA = {
    src: '/media/utama.jpeg',
    judul: 'Radiance',
    caption: 'malam tak terlupakan yang menghangatkan 24 pribadi.',
};

const PESAN_A = {
    judul: 'Teruntuk Radiance',
    isi: 'for ka pe adik yang baca ini, terimaa kasihh so mau mengambil langkah kecil untuk baca dan lihat semuanya ini. effort kecil yang diharapkan besar dampaknya.',
};

// Foto yang bergulir terus. Boleh lebih dari 4: tambah baris baru saja.
const GULIR = [
    { src: '/media/grid1.jpeg', caption: '' },
    { src: '/media/grid2.jpeg', caption: '' },
    { src: '/media/grid3.jpeg', caption: '' },
    { src: '/media/grid4.jpeg', caption: '' },
];

const AFIRMASI = [
    'disclaimer, ka mo bilang ini samua nnda for ba sindir 1 atau 2 orang mar for ngni 24 orang semuanya merefleksikan diri baikbaik. baca pelang-pelang ne?',
    'oyahh maaf jika menganggu waktunya ngni, mar ada hal yang mau ka komunikasikan. harapan besar dari ka supaya ngni boleh saling memandang satu dengan lainnya sebagai pribadi yang berharga.',
    '',
    '',
    'secara pribadi ka senang sekaliii boleh lia ka pe ade-ade ada dititik ini.',
    'terima kasih yaa so berjuang sejauh ini. terima kasihh so tetapp kuatt menghadapi segala haall. terima kasih so jadi pribadi yang keren dalam setiap masalah kehidupan yang menerpa. ',
    'padahal satu tahun lalu ngni bru mulai mengukir kenangan kang? skrg so banyak kenangan yang ngni ukir. sering ka sisipkan di doa for smua kenangan yang ngni ukir akan jadi hal indah yang selalu dirindukan.',

    'so barasa kang guys yang ka da bilang-bilang tuhari?',
    'ka tau, akhir-akhir ini ada jarak yang diam-diam tumbuh antar ngni. nda ada keributan besar yang meledak-ledak, mar justru ada keheningan dan rasa sulit memahami yang pelan-pelan beking ngni terasa asing satu dengan yang lain.',
    'ka punya satu pertanyaan yang sebenarnya selalu ka tanyakan, apakah ka pe ade ade masih bajalan sama-sama?',
    'mungkin kalimat yang sering ka ucap dulu “jaga baebae ngni pe kebersamaan” adalah kalimat basic yang maknanya waktu itu masih jadi angin lalu. pertanyaannya, apakah ketika ka bilang itu lagi sekarang, depe feel masih sama dengan tuhari? atau.. so berbeda?',
    'kapan terakhir kali ngni 24 orang duduk diam bersama, duduk diam dengan perasaan mau saling memahami, duduk diam dengan rasa excited mau baku dengar? atau kapan terakhir kali ngni ba kumpul kong bacrita tanpa ego? bacerita tanpa rasa kesal yang nd sempat tkluar? bacerita tanpa saling baku sindir?',
    'dari muka rumah-nya ngni sini, ka memperhatikan rumah yang ngni bangun. akhir-akhir ini dpe suasana dapa rasa sunyi dan sepi. kesibukan, perbedaan sudut pandang atau mungkin kesalahpahaman kecil yang belum sempat terurai dengan baik, pelang pelang beking ngni bajalan sandiri-sandiri. hal ini beking ngni lupa, tujuan awalnya ngni yang nda cuma sekedar bking rumah yang kokoh dari luar, mar yg paling penting adalah rumah yang sangat hangat untuk setiap anggota keluarga.',
];
const AFIRMASI_A = AFIRMASI.slice(0, 6); // tampil di kartu pesan pertama
const AFIRMASI_B = AFIRMASI.slice(6);    // tampil di kartu pesan kedua

const PESAN_B = {
    judul: '',
};

// 5 sampai 10 foto. Hapus baris yang tidak dipakai, atau tambah baris baru.
const BUKU = [
    { src: '/media/buku1.jpeg', caption: 'Di balik pose pura-pura tidur ini, ada rasa nyaman yang tak pernah perlu berpura-pura.' },
    { src: '/media/buku2.jpeg', caption: 'Latar yang berbeda, tapi senyum dan rasa saling memiliki di dalamnya yang selalu sama.' },
    { src: '/media/buku3.jpeg', caption: 'Dalam barisan yang sama, pernah menundukkan kepala dan menitipkan doa yang serupa.' },
    { src: '/media/buku4.jpeg', caption: 'Bahu yang saling merangkul, kepala yang saling bersandar dan tersenyum tanpa sekat: definisi utuh dari sebuah kebersamaan' },
    { src: '/media/buku5.jpeg', caption: 'Tempat Pulang, Radiance.' },
];

// Dua halaman teks di akhir buku
const TEKS_BUKU = [
    {
        // judul: 'Sebelum bukunya kututup',
        isi: '24 orang, 24 orang dengan pola pikir yang berbeda, 24 orang dengan kebiasaan yang berbeda bahkan 24 orang dengan hati yang berbeda. wajar sekali kalo ada kalimat yang nda sengaja melukai, ekspektasi yang nda terpenuhi atau rasa kecewa yang akhirnya dipendam sendirian. memang, sering sekali torang menjauh bukang karena benci mar karena torang lelah menjelaskan dan tako nda mo dimengerti.\n\nberbeda pendapat itu hasil akhirnya harus beking ngni lebeh dekat karena berhasil memahami dan mengambil jalan tengah, bukan malah makin jaoh dan asing.',
    },
    {
        isi: 'people come and go, mar sblm smpe go ini terjadi, bekinglah kenangan paling indah didalamnya.\n\nngni nda mo selalu sama-sama. ngni pe waktu for b 24 itu cuma nda lama, cuma dari masa finalis smpe masa selesai menjabat as tws26. lantas, masa ngni nmau bangun hal yang indah seindah-indahnya dijangka waktu yang singkat itu? jangan sebiar waktu ngni bangun kenangan indah ta potong hanya karena satu hal, ego.\n\nego itu hal yang kalo torang sebadiam lama dalam hati, boleh beking torang jadi manusia paling egois dan sadar nda sadar so beking saki hati orang laeng.',
    },
    {
        // judul: 'Satu langkah kecil',
        isi: 'kalo dari antara ngni 24 saja blm mampu berdampak positif pa satu dengan yang lain, bagimana ngni mo berdampak pa banyak orang diluar sana?\n\nbaku dengar yaa? mau saling memahami lagi dengan tulus ne? jangan ta makang ego kong mau diri sandiri yang benar.\n\nmungkin memang ngni so terlalu jauhh deng so terlalu lama berjalan beda arah. mar sekarang, coba liat kiri kanan nya ngni, dan mari tersenyum for kembali sebagai keluarga radiance yang seutuhnya.\n\nnda mencari sapa yang benar dan sapa yang salah, waktu memang bawa ngni for tumbuh ke arah masing-masing, tapi coba ingat seberapa berharga saat ngni berjalan beriringan.\n\ntetap jadi orang-orang yang selalu mengukir hal indah untuk dikenang indah dan abadi dalam ‘Radiance’.\n\n🤍',
    },
];

// Pengingat di atas kotak hadiah
const HADIAH = {
    badge: 'JANGAN LEWATKAN!',
    judul: 'ettss masih ada satu hal lagii',
    isi: 'Ini ada pesan khusus dari ka for ngoni masing-masing personal, dan pesan ini ka tulis dari hati, mengharapkan sampe pa ngoni pe hatiii🤍',
    label: 'Ketuk kotak hadiahnya',
};

/* ================== KOMPONEN KECIL ================== */

// Menandai kapan sebuah elemen sudah terlihat di layar
function useInView(threshold = 0.2) {
    const ref = useRef(null);
    const [seen, setSeen] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { setSeen(true); io.disconnect(); }
        }, { threshold });
        io.observe(el);
        return () => io.disconnect();
    }, [threshold]);
    return [ref, seen];
}

// variant: 'up' (naik dari bawah) atau 'right' (meluncur dari kanan ke kiri)
function Reveal({ children, className = '', variant = 'up', delay = 0 }) {
    const [ref, seen] = useInView();
    return (
        <div
            ref={ref}
            className={`d-reveal d-${variant} ${seen ? 'in' : ''} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}

// Foto dengan cadangan kalau file belum ada
function Foto({ src, alt, eager = false }) {
    const [gagal, setGagal] = useState(!src);
    if (gagal) {
        return (
            <div className="d-ph d-fill">
                <span>🤍</span>
                <small>Foto belum ditambahkan</small>
            </div>
        );
    }
    return (
        <img
            className="d-fill"
            src={src}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            draggable={false}
            onError={() => setGagal(true)}
        />
    );
}


// Buku: ketuk sisi kanan = maju, sisi kiri = mundur
// Buku: ketuk sisi kanan = maju, sisi kiri = mundur
function Buku({ halaman, teksAkhir }) {
    const teks = Array.isArray(teksAkhir) ? teksAkhir : [teksAkhir];
    const total = halaman.length + teks.length; // semua foto + halaman teks
    const [i, setI] = useState(0);
    const [dir, setDir] = useState('');
    const topRef = useRef(null);
    const pertama = useRef(true);

    // Setiap halaman berganti: kembali ke bagian atas buku kalau sudah terlewat
    useEffect(() => {
        if (pertama.current) { pertama.current = false; return; }
        const el = topRef.current;
        if (!el) return;
        if (el.getBoundingClientRect().top < 60) {
            const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
            el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        }
    }, [i]);

    const pergi = (to) => {
        if (to < 0 || to >= total || to === i) return;
        setDir(to > i ? 'next' : 'prev');
        setI(to);
    };

    const onTap = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pergi(e.clientX - r.left > r.width / 2 ? i + 1 : i - 1);
    };

    const onKey = (e) => {
        if (e.key === 'ArrowRight') pergi(i + 1);
        if (e.key === 'ArrowLeft') pergi(i - 1);
    };

    const anim = dir === 'next' ? 'd-turn-next' : dir === 'prev' ? 'd-turn-prev' : '';
    const adalahFoto = i < halaman.length;
    const foto = halaman[i];
    const halamanTeks = teks[i - halaman.length];

    return (
        <div ref={topRef} style={{ scrollMarginTop: 72 }}>
            <div
                className="d-book"
                onClick={onTap}
                onKeyDown={onKey}
                tabIndex={0}
                role="group"
                aria-label={`Buku kenangan, halaman ${i + 1} dari ${total}`}
            >
                <div key={i} className={`d-page ${anim}`}>
                    {adalahFoto ? (
                        <>
                            <div className="d-page-photo">
                                <Foto src={foto.src} alt={foto.caption || `Foto kenangan ${i + 1}`} />
                            </div>
                            <div className="d-page-cap">{foto.caption}</div>
                        </>
                    ) : (
                        <div className="d-page-text">
                            <h3>{halamanTeks.judul}</h3>
                            {halamanTeks.isi}
                        </div>
                    )}
                </div>
            </div>

            <div className="d-book-ctrl">
                <button className="d-arrow" onClick={() => pergi(i - 1)} disabled={i === 0} aria-label="Halaman sebelumnya">‹</button>
                <div className="d-dots" aria-hidden="true">
                    {Array.from({ length: total }, (_, n) => (
                        <span key={n} className={`d-dot ${n === i ? 'on' : ''}`} />
                    ))}
                </div>
                <button className="d-arrow" onClick={() => pergi(i + 1)} disabled={i === total - 1} aria-label="Halaman berikutnya">›</button>
            </div>
            <p className="d-hint">Ketuk sisi kanan buku untuk membalik, sisi kiri untuk kembali.</p>
        </div>
    );
}

/* ================== HALAMAN ================== */

export default function ClientDashboard({ onLogout, preview = false, members = [] }) {
    const [openPesan, setOpenPesan] = useState(false);
    const [opening, setOpening] = useState(false);
    const timers = useRef([]);

    useEffect(() => () => timers.current.forEach(clearTimeout), []);

    function bukaHadiah() {
        if (opening) return;
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        setOpening(true);
        timers.current.push(setTimeout(() => setOpenPesan(true), reduce ? 0 : 950));
        timers.current.push(setTimeout(() => setOpening(false), reduce ? 300 : 1600));
    }

    return (
        <main className="dash">
            <header className="d-topbar">
                <span>🤍 Keluarga</span>
                {!preview && <button className="btn-link" onClick={onLogout}>Keluar</button>}
            </header>

            {/* 1. Foto utama */}
            <section className="d-hero">
                <div className="d-hero-frame">
                    <Foto src={FOTO_UTAMA.src} alt="Foto utama kenangan kita" eager />
                    <div className="d-hero-shade" />
                    <div className="d-hero-text">
                        <h1>{FOTO_UTAMA.judul}</h1>
                        <p>{FOTO_UTAMA.caption}</p>
                    </div>
                </div>
            </section>

            {/* 2. Pesan pertama */}
            <Reveal>
                <section className="d-note">
                    <h2>{PESAN_A.judul}</h2>
                    <p className="d-note-text">{PESAN_A.isi}</p>
                    <div className="d-divider">✦ ✦ ✦</div>
                    <ul className="d-quotes">
                        {AFIRMASI_A.map((t, n) => (
                            <li key={n} className="d-quote">{t}</li>
                        ))}
                    </ul>
                </section>
            </Reveal>

            {/* 3. Foto vertikal bergulir kanan ke kiri tanpa henti */}
            <section>
                <Reveal><h2 className="d-title">Dekat Tanpa Jarak</h2></Reveal>
                <Reveal>
                    <div className="d-marquee" style={{ '--dur': `${GULIR.length * 6}s` }}>
                        <div className="d-track">
                            {[0, 1].map((salinan) => (
                                <div className="d-set" key={salinan} aria-hidden={salinan === 1}>
                                    {GULIR.map((f, n) => (
                                        <figure
                                            key={n}
                                            className="d-frame d-item"
                                            style={{ '--tilt': n % 2 ? '1.4deg' : '-1.4deg' }}
                                        >
                                            <div className="d-frame-in">
                                                <div className="d-photo">
                                                    <Foto src={f.src} alt={f.caption || `Foto kenangan ${n + 1}`} eager />
                                                </div>
                                                {f.caption && <figcaption>{f.caption}</figcaption>}
                                            </div>
                                        </figure>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* 4. Pesan kedua */}
            <Reveal>
                <section className="d-note d-note-alt">
                    <h2>{PESAN_B.judul}</h2>
                    <div className="d-divider">✦ ✦ ✦</div>
                    <ul className="d-quotes">
                        {AFIRMASI_B.map((t, n) => (
                            <li key={n} className="d-quote">{t}</li>
                        ))}
                    </ul>
                </section>
            </Reveal>

            {/* 5. Buku */}
            <section>
                <Reveal><h2 className="d-title">Buku Radiance✦</h2></Reveal>
                <Reveal>
                    <Buku halaman={BUKU} teksAkhir={TEKS_BUKU} />
                </Reveal>
            </section>

            {/* 6. Kotak hadiah: pesan personal */}
            <Reveal>
                <section className="d-gift">
                    <div className="d-gift-info">
                        <span className="d-gift-badge">{HADIAH.badge}</span>
                        <h2>{HADIAH.judul}</h2>
                        <p>{HADIAH.isi}</p>
                    </div>

                    <button
                        type="button"
                        className={`gift ${opening ? 'opening' : ''}`}
                        onClick={bukaHadiah}
                        aria-label="Buka kotak hadiah: pesan personal"
                    >
                        <span className="gift-glow" />
                        <span className="gift-spark gs1">✦</span>
                        <span className="gift-spark gs2">✦</span>
                        <span className="gift-spark gs3">✦</span>
                        <span className="gift-spark gs4">✦</span>
                        <span className="gift-box" />
                        <span className="gift-light" />
                        <span className="gift-heart gh1">🤍</span>
                        <span className="gift-heart gh2">🤍</span>
                        <span className="gift-heart gh3">🤍</span>
                        <span className="gift-heart gh4">🤍</span>
                        <span className="gift-lid">
                            <span className="gift-bow"><i /><i /></span>
                        </span>
                    </button>
                    <p className="d-gift-label">{HADIAH.label}</p>
                </section>
            </Reveal>

            {openPesan && (preview ? (
                <AdminPesanModal members={members} onClose={() => setOpenPesan(false)} />
            ) : (
                <PersonalMessage onClose={() => setOpenPesan(false)} />
            ))}
        </main>
    );
}