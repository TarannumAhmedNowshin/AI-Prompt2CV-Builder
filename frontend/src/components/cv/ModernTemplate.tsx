'use client';

import { TemplateProps, normalizeCVData, parseBulletPoints } from './templateUtils';

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-2.5">
      <h2
        className="text-[10.5px] font-bold uppercase tracking-[0.18em] whitespace-nowrap"
        style={{ color: 'var(--cv-modern-accent)' }}
      >
        {children}
      </h2>
      <span className="flex-1 h-px" style={{ backgroundColor: 'var(--cv-line)' }} />
    </div>
  );
}

export default function ModernTemplate({ data }: TemplateProps) {
  const cv = normalizeCVData(data);
  const { personalInfo, summary, experience, education, skills, projects, research, languages, awards } = cv;
  const t = cv.sectionTitles || {};

  const visibleExperience = experience.filter(e => e.isVisible !== false);
  const visibleEducation = education.filter(e => e.isVisible !== false);
  const visibleProjects = projects?.filter(p => p.isVisible !== false) || [];
  const visibleResearch = research?.filter(r => r.isVisible !== false) || [];

  const contactParts: string[] = [];
  if (personalInfo.location) contactParts.push(personalInfo.location);
  if (personalInfo.email) contactParts.push(personalInfo.email);
  if (personalInfo.phone) contactParts.push(personalInfo.phone);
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
        padding: '2.75rem 3rem',
        ['--cv-bullet' as string]: 'var(--cv-modern-accent)',
      }}
    >
      {/* Header */}
      <header className="cv-section mb-6">
        <h1
          className="text-[27px] font-bold leading-none tracking-tight"
          style={{ color: 'var(--cv-ink)' }}
        >
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {personalInfo.professionalTitle && (
          <p
            className="text-[13px] font-semibold mt-1.5 tracking-wide"
            style={{ color: 'var(--cv-modern-accent)' }}
          >
            {personalInfo.professionalTitle}
          </p>
        )}
        {contactParts.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] mt-2.5" style={{ color: 'var(--cv-muted)' }}>
            {contactParts.map((part, idx) => (
              <span key={idx} className="flex items-center gap-x-2">
                {idx > 0 && <span className="opacity-50">•</span>}
                {part}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="cv-section mb-5">
          <SectionHeading>{t.summary || 'Summary'}</SectionHeading>
          <p className="text-[13px] leading-relaxed" style={{ color: 'var(--cv-body)' }}>
            {summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {visibleExperience.length > 0 && (
        <section className="cv-section mb-5">
          <SectionHeading>{t.experience || 'Experience'}</SectionHeading>
          <div className="space-y-3.5">
            {visibleExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[13.5px] font-semibold" style={{ color: 'var(--cv-ink)' }}>
                    {exp.jobTitle || 'Position'}
                    {exp.employer && (
                      <span className="font-medium" style={{ color: 'var(--cv-modern-accent)' }}>
                        {'  ·  '}{exp.employer}
                      </span>
                    )}
                  </p>
                  <span
                    className="text-[11px] whitespace-nowrap tabular-nums"
                    style={{ color: 'var(--cv-muted)' }}
                  >
                    {dateRange(exp.startDate, exp.endDate)}
                  </span>
                </div>
                {exp.location && (
                  <p className="text-[11px] mt-0.5" style={{ color: 'var(--cv-muted)' }}>
                    {exp.location}
                  </p>
                )}
                {exp.description && (
                  <ul className="mt-1.5 space-y-1 text-[12.5px]" style={{ color: 'var(--cv-body)' }}>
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
        <section className="cv-section mb-5">
          <SectionHeading>{t.education || 'Education'}</SectionHeading>
          <div className="space-y-3">
            {visibleEducation.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[13.5px] font-semibold" style={{ color: 'var(--cv-ink)' }}>
                    {edu.degree}{edu.degree && edu.field ? ' in ' : ''}{edu.field}
                    {edu.gpa && (
                      <span className="text-[11px] font-normal ml-1.5" style={{ color: 'var(--cv-muted)' }}>
                        · GPA {edu.gpa}
                      </span>
                    )}
                  </p>
                  <span
                    className="text-[11px] whitespace-nowrap tabular-nums"
                    style={{ color: 'var(--cv-muted)' }}
                  >
                    {dateRange(edu.startDate, edu.endDate)}
                  </span>
                </div>
                {edu.school && (
                  <p className="text-[12.5px] mt-0.5" style={{ color: 'var(--cv-body)' }}>
                    {edu.school}{edu.location ? `, ${edu.location}` : ''}
                  </p>
                )}
                {edu.description && (
                  <ul className="mt-1.5 space-y-1 text-[12.5px]" style={{ color: 'var(--cv-body)' }}>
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
        <section className="cv-section mb-5">
          <SectionHeading>{t.projects || 'Projects'}</SectionHeading>
          <div className="space-y-3">
            {visibleProjects.map((project) => (
              <div key={project.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[13.5px] font-semibold" style={{ color: 'var(--cv-ink)' }}>
                    {project.name}
                    {project.technologies && (
                      <span className="text-[11px] font-normal ml-1.5" style={{ color: 'var(--cv-muted)' }}>
                        · {project.technologies}
                      </span>
                    )}
                  </p>
                  <span
                    className="text-[11px] whitespace-nowrap tabular-nums"
                    style={{ color: 'var(--cv-muted)' }}
                  >
                    {dateRange(project.startDate, project.endDate)}
                  </span>
                </div>
                {project.description && (
                  <ul className="mt-1.5 space-y-1 text-[12.5px]" style={{ color: 'var(--cv-body)' }}>
                    {parseBulletPoints(project.description).map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
                {project.link && (
                  <p className="text-[11px] mt-1" style={{ color: 'var(--cv-modern-accent)' }}>
                    {project.link}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Research */}
      {visibleResearch.length > 0 && (
        <section className="cv-section mb-5">
          <SectionHeading>{t.research || 'Research & Publications'}</SectionHeading>
          <div className="space-y-3">
            {visibleResearch.map((entry) => (
              <div key={entry.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[13.5px] font-semibold" style={{ color: 'var(--cv-ink)' }}>
                    {entry.title}
                    {entry.publisher && (
                      <span className="font-normal" style={{ color: 'var(--cv-body)' }}>
                        , {entry.publisher}
                      </span>
                    )}
                  </p>
                  <span
                    className="text-[11px] whitespace-nowrap tabular-nums"
                    style={{ color: 'var(--cv-muted)' }}
                  >
                    {entry.date}
                  </span>
                </div>
                {entry.authors && (
                  <p className="text-[11px] italic mt-0.5" style={{ color: 'var(--cv-muted)' }}>
                    {entry.authors}
                  </p>
                )}
                {entry.description && (
                  <ul className="mt-1.5 space-y-1 text-[12.5px]" style={{ color: 'var(--cv-body)' }}>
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
        <section className="cv-section mb-5">
          <SectionHeading>{t.skills || 'Skills'}</SectionHeading>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill, idx) => (
              <span
                key={skill.id || idx}
                className="inline-block px-2.5 py-1 text-[11px] font-medium rounded-md"
                style={{
                  backgroundColor: 'var(--cv-modern-accent-light)',
                  color: 'var(--cv-modern-accent)',
                }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {languages && languages.length > 0 && (
        <section className="cv-section mb-5">
          <SectionHeading>{t.languages || 'Languages'}</SectionHeading>
          <p className="text-[12.5px]" style={{ color: 'var(--cv-body)' }}>
            {languages.map(l => `${l.name} (${l.proficiency})`).join('   ·   ')}
          </p>
        </section>
      )}

      {/* Awards */}
      {awards && awards.length > 0 && (
        <section className="cv-section">
          <SectionHeading>{t.awards || 'Awards & Honors'}</SectionHeading>
          <div className="space-y-1.5">
            {awards.map((award, idx) => (
              <div key={idx} className="flex justify-between items-baseline gap-4">
                <p className="text-[12.5px]" style={{ color: 'var(--cv-body)' }}>
                  <span className="font-semibold" style={{ color: 'var(--cv-ink)' }}>{award.title}</span>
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
