'use client';

import React, { useState } from 'react';
import { Sparkles, PenLine } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../ui/Card';
import Button from '../ui/Button';
import AIGenerateProgress from './AIGenerateProgress';
import apiClient, { getApiErrorMessage } from '@/lib/api-client';
import { AI_REQUEST_TIMEOUT_MS, MIN_AI_PROMPT_LENGTH } from '@/lib/config';
import {
  AIGeneratedContent,
  isEmptyAIResult,
  summarizeAIChanges,
} from '@/lib/ai-content-mapper';

type LengthOption = '' | 'concise' | 'detailed';
type VoiceOption = '' | 'first' | 'third';

const STARTERS: Array<{ label: string; text: string }> = [
  { label: 'Work experience', text: 'Work experience: [company], [job title], [start–end], [what you did and results].' },
  { label: 'Education', text: 'Education: [degree] in [field] from [school], [years].' },
  { label: 'Skills', text: 'Skills: [comma-separated skills].' },
  { label: 'Projects', text: 'Project: [name] — [what it does], built with [technologies].' },
];

const EXAMPLE_PROMPT =
  "I'm Jordan Lee, a full-stack engineer with 6 years of experience. I work at Shopify since 2021 building React and Node services used by thousands of merchants. Before that I was at a fintech startup from 2018–2021 as a software engineer. BSc Computer Science from University of Waterloo (2014–2018). Skills: TypeScript, React, Node.js, PostgreSQL, AWS. Email jordan.lee@example.com.";

interface AIGeneratorPanelProps {
  // Applies the reviewed AI content to the CV. The parent snapshots state for undo.
  onApply: (generated: AIGeneratedContent, opts: { append: boolean; prompt: string }) => void;
}

export default function AIGeneratorPanel({ onApply }: AIGeneratorPanelProps) {
  const [aiPrompt, setAiPrompt] = useState('');
  const [appendMode, setAppendMode] = useState(false);
  const [length, setLength] = useState<LengthOption>('');
  const [voice, setVoice] = useState<VoiceOption>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [pending, setPending] = useState<AIGeneratedContent | null>(null);

  const insertStarter = (text: string) => {
    setAiPrompt((prev) => (prev.trim() ? `${prev.trim()}\n${text}` : text));
  };

  const useExample = () => {
    setAiPrompt((prev) => (prev.trim() ? prev : EXAMPLE_PROMPT));
  };

  const handleGenerate = async () => {
    const trimmedPrompt = aiPrompt.trim();
    if (!trimmedPrompt) return;
    if (trimmedPrompt.length < MIN_AI_PROMPT_LENGTH) {
      toast.error(`Please add a bit more detail (at least ${MIN_AI_PROMPT_LENGTH} characters).`);
      return;
    }
    setIsGenerating(true);
    setPending(null);
    try {
      const { data } = await apiClient.post(
        '/api/cv/generate-content',
        { prompt: trimmedPrompt, length: length || undefined, voice: voice || undefined },
        { timeout: AI_REQUEST_TIMEOUT_MS }
      );
      if (isEmptyAIResult(data)) {
        toast.error("Couldn't extract any CV details. Try adding job titles, companies, dates, and skills.");
        return;
      }
      setPending(data);
    } catch (error) {
      console.error('Error generating content:', error);
      toast.error(getApiErrorMessage(error, 'Failed to generate content. Please try again.'));
    } finally {
      setIsGenerating(false);
    }
  };

  const applyPending = () => {
    if (!pending) return;
    onApply(pending, { append: appendMode, prompt: aiPrompt.trim() });
    setPending(null);
    setAiPrompt('');
  };

  return (
    <Card title="AI Content Generator" subtitle="Describe your background and let AI build your CV" variant="elevated">
      <div className="space-y-4">
        {pending ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-800">AI is ready to add:</p>
              <p className="mt-1 text-sm text-slate-600">{summarizeAIChanges(pending) || 'No content'}</p>
              <p className="mt-2 text-xs text-slate-400">
                {appendMode ? 'This will be added to your current content.' : 'This will replace the matching sections of your CV.'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={applyPending} fullWidth className="bg-ink hover:bg-ink-soft">
                {appendMode ? 'Add to my CV' : 'Apply to my CV'}
              </Button>
              <Button variant="outline" onClick={() => setPending(null)}>
                <PenLine className="h-4 w-4" />
                <span>Edit prompt</span>
              </Button>
            </div>
          </div>
        ) : (
          <>
            <textarea
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400/40 focus:border-primary-500 focus:bg-white resize-none transition-all duration-200 text-slate-800 placeholder:text-slate-400"
              rows={6}
              placeholder="Tell me about yourself: your work experience, education, skills, and any projects or research. Include company names, job titles, dates, and descriptions for best results."
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
            />

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400">Starters:</span>
              {STARTERS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => insertStarter(s.text)}
                  className="text-xs px-2.5 py-1 rounded-full border border-slate-200 text-slate-600 hover:border-ink/30 hover:text-ink transition-colors"
                >
                  + {s.label}
                </button>
              ))}
              <button
                type="button"
                onClick={useExample}
                className="text-xs px-2.5 py-1 rounded-full text-ink underline underline-offset-2 hover:text-ink-soft"
              >
                Try an example
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <span className="text-slate-400">Length</span>
                <select
                  value={length}
                  onChange={(e) => setLength(e.target.value as LengthOption)}
                  className="text-sm border border-slate-200 rounded-lg px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-primary-400/30"
                >
                  <option value="">Balanced</option>
                  <option value="concise">Concise</option>
                  <option value="detailed">Detailed</option>
                </select>
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <span className="text-slate-400">Voice</span>
                <select
                  value={voice}
                  onChange={(e) => setVoice(e.target.value as VoiceOption)}
                  className="text-sm border border-slate-200 rounded-lg px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-primary-400/30"
                >
                  <option value="">Default</option>
                  <option value="third">Resume style</option>
                  <option value="first">First person</option>
                </select>
              </label>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={appendMode}
                onChange={(e) => setAppendMode(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-ink focus:ring-ink/30"
              />
              Add to my current content instead of replacing it
            </label>

            <Button
              onClick={handleGenerate}
              isLoading={isGenerating}
              disabled={isGenerating || aiPrompt.trim().length < MIN_AI_PROMPT_LENGTH}
              fullWidth
              className="bg-ink hover:bg-ink-soft"
            >
              <Sparkles className="h-5 w-5" />
              <span>Generate with AI</span>
            </Button>

            <AIGenerateProgress active={isGenerating} />
          </>
        )}
      </div>
    </Card>
  );
}
