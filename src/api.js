// export const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
// export const API = `http://localhost:5000`;
export const API = import.meta.env.VITE_API_URL || 'https://radiance26-be.vercel.app';

export async function request(path, { method = 'GET', body, adminPassword } = {}) {
    const res = await fetch(`${API}${path}`, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(adminPassword ? { 'x-admin-password': adminPassword } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
    });
    let data = {};
    try { data = await res.json(); } catch { /* respons kosong */ }
    if (!res.ok) {
        const err = new Error(data.message || 'Terjadi kesalahan');
        err.status = res.status;
        throw err;
    }
    return data;
}