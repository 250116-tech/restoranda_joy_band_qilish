'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: isRegister ? 'register' : 'login',
          fullName,
          phone,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Xatolik yuz berdi');
        setLoading(false);
        return;
      }

      localStorage.setItem('navroz_user', JSON.stringify(data.user));
      router.push(data.user.role === 'ADMIN' ? '/admin' : '/');
    } catch {
      setError('Server bilan ulanishda xatolik');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-stone-900 border border-amber-500/30 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-amber-400">
            Navro&apos;z Restorani
          </h1>
          <p className="text-stone-400 text-sm mt-1">
            {isRegister ? "Yangi hisob yaratish" : "Tizimga kirish"}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/40 text-red-300 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <>
              <div>
                <label className="block text-sm text-stone-300 mb-1">
                  To&apos;liq ism-familiya
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Azizbek Karimov"
                  className="w-full px-4 py-2.5 rounded-lg bg-stone-800 border border-stone-700 focus:border-amber-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-stone-300 mb-1">
                  Telefon raqam
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full px-4 py-2.5 rounded-lg bg-stone-800 border border-stone-700 focus:border-amber-400 outline-none"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm text-stone-300 mb-1">
              Elektron pochta
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="misol@navroz.uz"
              className="w-full px-4 py-2.5 rounded-lg bg-stone-800 border border-stone-700 focus:border-amber-400 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-stone-300 mb-1">Parol</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg bg-stone-800 border border-stone-700 focus:border-amber-400 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold transition disabled:opacity-50"
          >
            {loading
              ? 'Yuklanmoqda...'
              : isRegister
              ? "Ro'yxatdan o'tish"
              : 'Kirish'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-stone-400">
          {isRegister ? 'Hisobingiz bormi?' : "Hali ro'yxatdan o'tmaganmisiz?"}{' '}
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="text-amber-400 hover:underline font-medium"
          >
            {isRegister ? 'Kirish' : "Ro'yxatdan o'tish"}
          </button>
        </div>
      </div>
    </div>
  );
}
