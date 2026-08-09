'use client';

import { TemplateProps, normalizeCVData, parseBulletPoints } from './templateUtils';

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-[10px] uppercase tracking-[0.28em] font-medium mb-3"
      style={{ color: 'var(--cv-minimal-accent)' }}
    >
      {children}
    </h2>
  );
}

export default function MinimalTemplate({ data }: TemplateProps) {
  const cv = normalizeCVData(data);
  const { personalInfo, summary, experience, education, skills, projects, research, languages, awards } = cv;
  const t = cv.sectionTitles || {};

  const visibleExperience = experience.filter(e => e.isVisible !== false);
  const visibleEducation = education.filter(e => e.isVisible !== false);
  const visibleProjects = projects?.filter(p => p.isVisible !== false) || [];
  const visibleResearch = research?.filter(r => r.isVisible !== false) || [];

  const contactParts: string[] = [];
  if (personalInfo.email) contactParts.push(personalInfo.email);
  if (personalInfo.phone) contactParts.push(personalInfo.phone);
  if (personalInfo.location) contactParts.push(personalInfo.location);
  if (personalInfo.linkedin) contactParts.push(personalInfo.linkedin);
  if (personalInfo.website) contactParts.push(personalInfo.website);

  const dateRange = (start?: string, end?: string) =>
    start && end ? `${start} – ${end}` : start || end || '';

  return (
    <div
      className="cv-print-optimized bg-white shadow-lg font-sans"
      style={{
        width: '100%',
        maxWidth: '850px',
        minHeight: '1100px',
        margin: '0 auto',
        padding: '3.5rem 3.5rem',
        fontWeight: 300,
        ['--cv-bullet' as string]: '#c4c9d0',
      }}
    >
      {/* Header — minimal, airy */}
      <header className="cv-section mb-9 pb-6" style={{ borderBottom: '1px solid var(--cv-line)' }}>
        <h1 className="text-[32px] font-light tracking-[0.01em] leading-none" style={{ color: 'var(--cv-ink)' }}>
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.professionalTitle && (
          <p className="text-[13px] font-light tracking-[0.06em] mt-3" style={{ color: 'var(--cv-muted)' }}>
            {personalInfo.professionalTitle}
          </p>
        )}
        {contactParts.length > 0 && (
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-[11px] tracking-wide mt-3" style={{ color: 'var(--cv-muted)' }}>
            {contactParts.map((part, idx) => (
              <span key={idx}>{part}</span>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="cv-section mb-7">
          <SectionHeading>{t.summary || 'About'}</SectionHeading>
          <p className="text-[13px] leading-relaxed font-light" style={{ color: 'var(--cv-body)' }}>{summary}</p>
        </section>
      )}

      {/* Experience */}
      {visibleExperience.length > 0 && (
        <section className="cv-section mb-7">
          <SectionHeading>{t.experience || 'Experience'}</SectionHeading>
          <div className="space-y-4">
            {visibleExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[13.5px] font-medium" style={{ color: 'var(--cv-ink)' }}>
                    {exp.jobTitle || 'Position'}
                  </p>
                  <span className="text-[11px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                    {dateRange(exp.startDate, exp.endDate)}
                  </span>
                </div>
                {exp.employer && (
                  <p className="text-[12.5px] font-light" style={{ color: 'var(--cv-muted)' }}>
                    {exp.employer}{exp.location ? `, ${exp.location}` : ''}
                  </p>
                )}
                {exp.description && (
                  <ul className="mt-1.5 space-y-1 text-[12.5px] font-light" style={{ color: 'var(--cv-body)' }}>
                    {parseBulletPoints(exp.description).map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {visibleEducation.length > 0 && (
        <section className="cv-section mb-7">
          <SectionHeading>{t.education || 'Education'}</SectionHeading>
          <div className="space-y-3.5">
            {visibleEducation.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[13.5px] font-medium" style={{ color: 'var(--cv-ink)' }}>
                    {edu.degree}{edu.degree && edu.field ? ' in ' : ''}{edu.field}
                  </p>
                  <span className="text-[11px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                    {dateRange(edu.startDate, edu.endDate)}
                  </span>
                </div>
                {edu.school && (
                  <p className="text-[12.5px] font-light" style={{ color: 'var(--cv-muted)' }}>
                    {edu.school}{edu.location ? `, ${edu.location}` : ''}
                    {edu.gpa ? ` · ${edu.gpa}` : ''}
                  </p>
                )}
                {edu.description && (
                  <ul className="mt-1.5 space-y-1 text-[12.5px] font-light" style={{ color: 'var(--cv-body)' }}>
                    {parseBulletPoints(edu.description).map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {visibleProjects.length > 0 && (
        <section className="cv-section mb-7">
          <SectionHeading>{t.projects || 'Projects'}</SectionHeading>
          <div className="space-y-3.5">
            {visibleProjects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[13.5px] font-medium" style={{ color: 'var(--cv-ink)' }}>
                    {project.name}
                    {project.technologies && (
                      <span className="text-[11px] font-light ml-1.5" style={{ color: 'var(--cv-muted)' }}>
                        · {project.technologies}
                      </span>
                    )}
                  </p>
                  <span className="text-[11px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                    {dateRange(project.startDate, project.endDate)}
                  </span>
                </div>
                {project.description && (
                  <ul className="mt-1.5 space-y-1 text-[12.5px] font-light" style={{ color: 'var(--cv-body)' }}>
                    {parseBulletPoints(project.description).map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Research */}
      {visibleResearch.length > 0 && (
        <section className="cv-section mb-7">
          <SectionHeading>{t.research || 'Research'}</SectionHeading>
          <div className="space-y-3.5">
            {visibleResearch.map((entry) => (
              <div key={entry.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[13.5px] font-medium" style={{ color: 'var(--cv-ink)' }}>
                    {entry.title}
                    {entry.publisher && (
                      <span className="font-light" style={{ color: 'var(--cv-muted)' }}>, {entry.publisher}</span>
                    )}
                  </p>
                  <span className="text-[11px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                    {entry.date}
                  </span>
                </div>
                {entry.authors && (
                  <p className="text-[11px] font-light" style={{ color: 'var(--cv-muted)' }}>{entry.authors}</p>
                )}
                {entry.description && (
                  <ul className="mt-1.5 space-y-1 text-[12.5px] font-light" style={{ color: 'var(--cv-body)' }}>
                    {parseBulletPoints(entry.description).map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="cv-section mb-7">
          <SectionHeading>{t.skills || 'Skills'}</SectionHeading>
          <p className="text-[12.5px] font-light leading-relaxed" style={{ color: 'var(--cv-body)' }}>
            {skills.map(s => s.name).join('     ·     ')}
          </p>
        </section>
      )}

      {/* Languages */}
      {languages && languages.length > 0 && (
        <section className="cv-section mb-7">
          <SectionHeading>{t.languages || 'Languages'}</SectionHeading>
          <p className="text-[12.5px] font-light" style={{ color: 'var(--cv-body)' }}>
            {languages.map(l => `${l.name} (${l.proficiency})`).join('     ·     ')}
          </p>
        </section>
      )}

      {/* Awards */}
      {awards && awards.length > 0 && (
        <section className="cv-section">
          <SectionHeading>{t.awards || 'Awards'}</SectionHeading>
          <div className="space-y-1.5">
            {awards.map((award, idx) => (
              <div key={idx} className="flex justify-between items-baseline gap-4">
                <p className="text-[12.5px] font-light" style={{ color: 'var(--cv-body)' }}>
                  <span className="font-medium" style={{ color: 'var(--cv-ink)' }}>{award.title}</span>
                  {award.issuer && <span> — {award.issuer}</span>}
                </p>
                {award.date && (
                  <span className="text-[11px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                    {award.date}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
