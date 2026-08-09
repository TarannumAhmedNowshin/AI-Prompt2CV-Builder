'use client';

import ModernTemplate from './ModernTemplate';
import ClassicTemplate from './ClassicTemplate';
import ExecutiveTemplate from './ExecutiveTemplate';
import MinimalTemplate from './MinimalTemplate';
import { TemplateProps } from './templateUtils';

export type TemplateType = 'modern' | 'classic' | 'executive' | 'minimal';

interface TemplateInfo {
  id: TemplateType;
  name: string;
  description: string;
  features: string[];
  Component: React.ComponentType<TemplateProps>;
  previewStyle: string;
}

export const TEMPLATES: TemplateInfo[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Editorial single-column layout with accent section rules and refined skill chips.',
    features: ['Warm accent headings', 'Hairline section rules', 'Skill chips'],
    Component: ModernTemplate,
    previewStyle: 'bg-white border border-gray-200',
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Timeless serif typography in the Harvard/Stanford tradition. ATS-friendly.',
    features: ['Serif typography', 'Centered header', 'Ruled section titles'],
    Component: ClassicTemplate,
    previewStyle: 'bg-white border border-gray-300',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Two-column layout with a deep charcoal sidebar for contact, skills and highlights.',
    features: ['Charcoal gradient sidebar', 'Two-column layout', 'Clay keyline accents'],
    Component: ExecutiveTemplate,
    previewStyle: 'bg-white flex overflow-hidden',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Ultra-clean with generous whitespace and light typography. No visual noise.',
    features: ['Light font weights', 'Maximum whitespace', 'Wide letter-spacing'],
    Component: MinimalTemplate,
    previewStyle: 'bg-white',
  },
];

export function getTemplateComponent(templateId: TemplateType): React.ComponentType<TemplateProps> {
  const template = TEMPLATES.find(t => t.id === templateId);
  return template?.Component || ModernTemplate;
}

interface TemplateSelectorProps {
  selected: TemplateType | null;
  onSelect: (template: TemplateType) => void;
  mode: 'full' | 'compact';
}

export default function TemplateSelector({ selected, onSelect, mode }: TemplateSelectorProps) {
  if (mode === 'compact') {
    return (
      <div className="grid grid-cols-4 gap-3">
        {TEMPLATES.map((tmpl) => (
          <button
            key={tmpl.id}
            onClick={() => onSelect(tmpl.id)}
            className={`p-3 border rounded-lg transition-colors duration-150 ${
              selected === tmpl.id
                ? 'border-ink bg-sand'
                : 'border-line hover:border-ink/30'
            }`}
          >
            <div className={`aspect-[1/1.4] rounded mb-2 ${tmpl.previewStyle}`}>
              {tmpl.id === 'executive' && (
                <>
                  <div className="w-[32%] h-full bg-[#26221b] rounded-l" />
                  <div className="flex-1" />
                </>
              )}
            </div>
            <p className="font-medium text-center text-xs text-ink">{tmpl.name}</p>
            {selected === tmpl.id && (
              <p className="text-[10px] text-accent mt-0.5 text-center font-medium">Active</p>
            )}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl text-ink tracking-tight">Choose a template</h2>
        <p className="text-muted mt-1">Pick a starting point — you can switch anytime.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {TEMPLATES.map((tmpl) => (
          <button
            key={tmpl.id}
            onClick={() => onSelect(tmpl.id)}
            className="group p-5 bg-surface rounded-lg border border-line hover:border-ink/30 transition-colors text-left"
          >
            <div className="flex gap-5">
              <div className={`w-36 h-48 rounded flex-shrink-0 shadow-soft ${tmpl.previewStyle}`}>
                {tmpl.id === 'executive' && (
                  <>
                    <div className="w-[32%] h-full bg-[#26221b] rounded-l" />
                    <div className="flex-1" />
                  </>
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-xl text-ink mb-2 group-hover:text-accent transition-colors">
                  {tmpl.name}
                </h3>
                <p className="text-muted text-sm mb-3">{tmpl.description}</p>
                <ul className="space-y-1.5 text-sm text-ink-soft">
                  {tmpl.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-accent text-xs">&#10003;</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <span className="inline-flex items-center px-4 py-1.5 bg-ink text-paper text-sm rounded-md group-hover:bg-ink-soft transition-colors">
                    Select template
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
