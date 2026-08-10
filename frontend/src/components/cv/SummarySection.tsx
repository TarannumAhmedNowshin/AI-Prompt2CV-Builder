'use client';

import React, { useState } from 'react';
import { FileText, Bold, Italic, Underline, List, Link as LinkIcon, AlignLeft, AlignCenter, AlignRight, AlignJustify, Sparkles, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import CVSection from './CVSection';
import { HeadingEditModal } from './CVSection';
import { refineText, RefineAction } from '@/lib/ai-refine';
import { showUndoToast } from '@/lib/undo-toast';

interface SummarySectionProps {
  summary: string;
  sectionTitle: string;
  onSummaryChange: (summary: string) => void;
  onTitleChange: (title: string) => void;
}

export default function SummarySection({
  summary,
  sectionTitle,
  onSummaryChange,
  onTitleChange,
}: SummarySectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditingHeading, setIsEditingHeading] = useState(false);
  const [refiningAction, setRefiningAction] = useState<RefineAction | null>(null);

  const handleRefine = async (action: RefineAction) => {
    if (!summary.trim() || refiningAction) return;
    const previous = summary;
    setRefiningAction(action);
    try {
      const revised = await refineText(summary, action, 'Professional Summary');
      if (revised) {
        onSummaryChange(revised);
        showUndoToast('Summary updated', () => onSummaryChange(previous));
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to refine text.');
    } finally {
      setRefiningAction(null);
    }
  };

  return (
    <>
      <CVSection
        icon={<FileText className="h-5 w-5" />}
        title={sectionTitle}
        isOpen={isOpen}
        onToggle={() => setIsOpen(!isOpen)}
        onEditHeading={() => setIsEditingHeading(true)}
      >
        <div className="space-y-2">
          {/* Rich Text Toolbar */}
          <div className="flex items-center gap-1 p-2 bg-white border border-gray-200 border-b-0 rounded-t-lg">
            <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded">
              <Bold className="h-4 w-4" />
            </button>
            <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded">
              <Italic className="h-4 w-4" />
            </button>
            <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded">
              <Underline className="h-4 w-4" />
            </button>
            <div className="w-px h-5 bg-gray-300 mx-1" />
            <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded">
              <List className="h-4 w-4" />
            </button>
            <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded">
              <LinkIcon className="h-4 w-4" />
            </button>
            <div className="w-px h-5 bg-gray-300 mx-1" />
            <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded bg-gray-100">
              <AlignLeft className="h-4 w-4" />
            </button>
            <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded">
              <AlignCenter className="h-4 w-4" />
            </button>
            <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded">
              <AlignRight className="h-4 w-4" />
            </button>
            <button className="p-1.5 text-gray-600 hover:bg-gray-100 rounded">
              <AlignJustify className="h-4 w-4" />
            </button>
          </div>
          
          <textarea
            value={summary}
            onChange={(e) => onSummaryChange(e.target.value)}
            placeholder="Write a compelling summary about yourself, your experience, and career goals..."
            rows={5}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-b-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />

          {summary.trim() && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" /> AI:
              </span>
              {([
                { action: 'rewrite' as const, label: 'Rewrite' },
                { action: 'strengthen' as const, label: 'Strengthen' },
                { action: 'concise' as const, label: 'Make concise' },
              ]).map(({ action, label }) => (
                <button
                  key={action}
                  onClick={() => handleRefine(action)}
                  disabled={!!refiningAction}
                  className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border border-slate-200 text-slate-600 hover:border-ink/30 hover:text-ink disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {refiningAction === action && <Loader2 className="h-3 w-3 animate-spin" />}
                  {label}
                </button>
              ))}
            </div>
          )}

          <p className="text-xs text-gray-500">
            💡 Tip: Keep your summary concise (2-3 sentences) and highlight your key strengths.
          </p>
        </div>
      </CVSection>

      {/* Heading Edit Modal */}
      <HeadingEditModal
        isOpen={isEditingHeading}
        onClose={() => setIsEditingHeading(false)}
        title="Edit Section Heading"
        value={sectionTitle}
        onChange={onTitleChange}
      />
    </>
  );
}
