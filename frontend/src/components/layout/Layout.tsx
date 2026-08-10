'use client';

import React, { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/ui/Button';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      {/* Masthead */}
      <nav className="bg-paper/90 backdrop-blur-sm border-b border-line sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2.5 group"
            >
              <span className="flex items-center justify-center w-8 h-8 bg-ink text-paper rounded-sm font-serif text-lg leading-none pt-0.5">
                P
              </span>
              <span className="font-serif text-[19px] tracking-tight text-ink">
                Prompt2CV
              </span>
            </button>

            <div className="flex items-center gap-1 sm:gap-2">
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => router.push('/dashboard')}
                    className="hidden sm:inline-flex text-sm text-ink-soft hover:text-ink px-3 py-2 transition-colors"
                  >
                    Dashboard
                  </button>

                  <div className="hidden sm:flex items-center gap-2 pl-3 pr-1 border-l border-line">
                    <span className="flex items-center justify-center w-7 h-7 border border-ink/25 rounded-full text-[11px] font-semibold text-ink uppercase">
                      {user?.username?.charAt(0) || 'U'}
                    </span>
                    <span className="text-sm text-ink-soft">{user?.username}</span>
                  </div>

                  <Button variant="ghost" size="sm" onClick={handleLogout}>
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </Button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => router.push('/login')}
                    className="text-sm text-ink-soft hover:text-ink px-3 py-2 transition-colors"
                  >
                    Login
                  </button>
                  <Button variant="primary" size="sm" onClick={() => router.push('/register')}>
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-line mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-serif text-sm text-ink">Prompt2CV</p>
          <p className="text-xs text-muted tracking-wide">
            An editorial résumé studio · Next.js &amp; FastAPI
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
