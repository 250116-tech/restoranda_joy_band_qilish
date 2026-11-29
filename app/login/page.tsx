'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { withBase } from '@/lib/base';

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
      const res = await fetch(withBase('/api/auth'), {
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
        return;
      }

      router.push(data.user.role === 'ADMIN' ? '/admin' : '/');
      router.refresh();
    } catch {
      setError('Server bilan ulanishda xatolik');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-card border rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-primary">
            Navro&apos;z Restorani
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {isRegister ? "Yangi hisob yaratish" : "Tizimga kirish"}
          </p>
        </div>

        {error && (
          <div role="alert" className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/40 text-destructive text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <>
              <div>
                <label htmlFor="fullName" className="block text-sm text-foreground mb-1">
                  To&apos;liq ism-familiya
                </label>
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Azizbek Karimov"
                  className="w-full px-4 py-2.5 rounded-lg bg-background border border-input focus:border-primary focus:ring-2 focus:ring-ring/30 outline-none"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm text-foreground mb-1">
                  Telefon raqam
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full px-4 py-2.5 rounded-lg bg-background border border-input focus:border-primary focus:ring-2 focus:ring-ring/30 outline-none"
                />
              </div>
            </>
          )}

          <div>
            <label htmlFor="email" className="block text-sm text-foreground mb-1">
              Elektron pochta
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="misol@navroz.uz"
              className="w-full px-4 py-2.5 rounded-lg bg-background border border-input focus:border-primary focus:ring-2 focus:ring-ring/30 outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm text-foreground mb-1">Parol</label>
            <input
              id="password"
              type="password"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              minLength={isRegister ? 6 : undefined}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg bg-background border border-input focus:border-primary focus:ring-2 focus:ring-ring/30 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition disabled:opacity-50"
          >
            {loading
              ? 'Yuklanmoqda...'
              : isRegister
              ? "Ro'yxatdan o'tish"
              : 'Kirish'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          <Link href="/" className="text-primary hover:underline">
            Bosh sahifaga qaytish
          </Link>
        </p>

        <div className="mt-4 text-center text-sm text-muted-foreground">
          {isRegister ? 'Hisobingiz bormi?' : "Hali ro'yxatdan o'tmaganmisiz?"}{' '}
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="text-primary hover:underline font-medium"
          >
            {isRegister ? 'Kirish' : "Ro'yxatdan o'tish"}
          </button>
        </div>
      </div>
    </div>
  );
}
