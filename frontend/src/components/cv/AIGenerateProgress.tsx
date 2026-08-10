'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

const STEPS = [
  'Reading your background…',
  'Structuring experience & education…',
  'Extracting skills and projects…',
  'Writing your professional summary…',
  'Almost there…',
];

interface AIGenerateProgressProps {
  active: boolean;
}

// Cycles through friendly status messages while an AI generation request is in
// flight. The backend returns a single JSON object (no token streaming), so this
// gives the user a sense of progress during the wait.
export default function AIGenerateProgress({ active }: AIGenerateProgressProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) {
      setStep(0);
      return;
    }
    const interval = setInterval(() => {
      setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    }, 1800);
    return () => clearInterval(interval);
  }, [active]);

  if (!active) return null;

  return (
    <div className="flex items-center gap-2 text-sm text-slate-500" role="status" aria-live="polite">
      <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
      <span>{STEPS[step]}</span>
    </div>
  );
}
