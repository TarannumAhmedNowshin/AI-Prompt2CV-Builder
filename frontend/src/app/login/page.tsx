'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function LoginPage() {
  const [credentials, setCredentials] = useState({
    username_or_email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(credentials);
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-10">
      <div className="w-full max-w-sm">
        <div className="mb-7">
          <h1 className="font-serif text-3xl text-ink tracking-tight">Welcome back</h1>
          <p className="mt-2 text-ink-soft">Sign in to keep editing your CV.</p>
          <div className="mt-5 h-px bg-line" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Email or Username"
            name="username_or_email"
            type="text"
            value={credentials.username_or_email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            autoComplete="username"
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={credentials.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />

          <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isLoading} className="mt-1">
            Sign in
          </Button>
        </form>

        <p className="mt-6 text-sm text-muted">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-ink border-b border-ink/30 hover:border-ink pb-0.5 transition-colors">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
