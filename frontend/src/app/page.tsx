'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/ui/Button';

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, loading, router]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-ink border-t-transparent mx-auto"></div>
          <p className="mt-4 text-muted text-sm">Loading…</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  return (
    <div>
      {/* Hero */}
      <section className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center pt-6 pb-20">
        <div>
          <h1 className="font-serif text-ink leading-[1.05] tracking-tight text-[44px] sm:text-[56px]">
            A résumé worth
            <br />
            <span className="text-accent">actually reading.</span>
          </h1>
          <p className="mt-6 text-lg text-ink-soft leading-relaxed max-w-xl">
            Describe your career in plain language and get a typeset, ATS-friendly CV
            in minutes — set in four considered templates, edited to the word, exported
            clean.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:items-center">
            <Button size="lg" onClick={() => router.push('/register')}>
              Start building
            </Button>
            <button
              onClick={() => router.push('/login')}
              className="text-ink border-b border-ink/30 hover:border-ink pb-0.5 self-start sm:self-auto transition-colors"
            >
              I already have an account
            </button>
          </div>
          <p className="mt-6 text-sm text-muted">No credit card. Free to draft and export.</p>
        </div>

        {/* Résumé specimen */}
        <div className="relative">
          <div className="absolute inset-0 translate-x-3 translate-y-3 bg-sand rounded-lg" aria-hidden />
          <div className="relative bg-surface border border-line rounded-lg shadow-soft-lg p-7">
            <div className="border-b border-line pb-4">
              <p className="font-serif text-2xl text-ink leading-none">Sarah Chen</p>
              <p className="mt-1.5 text-[13px] text-accent font-medium">Senior Product Designer</p>
              <p className="mt-2 text-[11px] text-muted">San Francisco · sarah.chen@studio.co · in/sarahchen</p>
            </div>
            <div className="mt-4">
              <p className="u-label mb-2">Experience</p>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-baseline">
                    <p className="text-[13px] font-semibold text-ink">Product Designer · Stripe</p>
                    <span className="text-[11px] text-muted">2021—Now</span>
                  </div>
                  <p className="mt-1 text-[12px] text-ink-soft leading-snug">
                    Led the payments dashboard redesign, lifting task completion 32%.
                  </p>
                </div>
                <div>
                  <div className="flex justify-between items-baseline">
                    <p className="text-[13px] font-semibold text-ink">Designer · Airbnb</p>
                    <span className="text-[11px] text-muted">2018—2020</span>
                  </div>
                  <p className="mt-1 text-[12px] text-ink-soft leading-snug">
                    Shipped host onboarding; improved activation by 18%.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <p className="u-label mb-2">Skills</p>
              <div className="flex flex-wrap gap-1.5">
                {['Figma', 'Design Systems', 'Research', 'Prototyping'].map((s) => (
                  <span key={s} className="text-[11px] text-ink-soft bg-accent-soft rounded px-2 py-0.5">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line py-16">
        <h2 className="font-serif text-3xl text-ink tracking-tight mb-10">Three steps, one clean CV.</h2>
        <div className="grid md:grid-cols-3 gap-px bg-line border border-line rounded-lg overflow-hidden">
          {[
            {
              n: '01',
              t: 'Describe',
              d: 'Write about your roles, projects and study in ordinary sentences. No forms to wrestle with.',
            },
            {
              n: '02',
              t: 'Generate',
              d: 'AI structures it into experience, education, skills and summary — phrased for recruiters and ATS.',
            },
            {
              n: '03',
              t: 'Refine & export',
              d: 'Edit inline, switch between four typeset templates, and export a pixel-clean PDF.',
            },
          ].map((step) => (
            <div key={step.n} className="bg-surface p-7">
              <span className="font-serif text-2xl text-accent">{step.n}</span>
              <h3 className="mt-3 text-lg font-semibold text-ink">{step.t}</h3>
              <p className="mt-2 text-[15px] text-ink-soft leading-relaxed">{step.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Templates note */}
      <section className="border-t border-line py-16 grid md:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
        <h2 className="font-serif text-3xl text-ink tracking-tight">Four templates, each with a point of view.</h2>
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-5">
          {[
            ['Modern', 'Editorial single column with accent section rules.'],
            ['Classic', 'Serif, centered, in the Harvard tradition.'],
            ['Executive', 'Two columns with a deep slate sidebar.'],
            ['Minimal', 'Airy, light-weight, generous whitespace.'],
          ].map(([name, desc]) => (
            <div key={name} className="border-b border-line pb-4">
              <p className="text-ink font-semibold">{name}</p>
              <p className="mt-1 text-sm text-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing band */}
      <section className="my-8 bg-ink rounded-lg px-8 py-14 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl text-paper tracking-tight">
          Your next role starts with a better page.
        </h2>
        <p className="mt-4 text-paper/70 max-w-xl mx-auto">
          Draft it in an afternoon. Refine it for the role you want.
        </p>
        <div className="mt-8">
          <Button variant="secondary" size="lg" onClick={() => router.push('/register')}>
            Start building
          </Button>
        </div>
      </section>
    </div>
  );
}
