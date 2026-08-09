'use client';

import { TemplateProps, normalizeCVData, parseBulletPoints } from './templateUtils';

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-[12px] font-bold uppercase tracking-[0.16em] mb-2.5 pb-1.5"
      style={{ color: 'var(--cv-ink)', borderBottom: '1.5px solid var(--cv-ink)' }}
    >
      {children}
    </h2>
  );
}

export default function ClassicTemplate({ data }: TemplateProps) {
  const cv = normalizeCVData(data);
  const { personalInfo, summary, experience, education, skills, projects, research, languages, awards } = cv;
  const t = cv.sectionTitles || {};

  const visibleExperience = experience.filter(e => e.isVisible !== false);
  const visibleEducation = education.filter(e => e.isVisible !== false);
  const visibleProjects = projects?.filter(p => p.isVisible !== false) || [];
  const visibleResearch = research?.filter(r => r.isVisible !== false) || [];

  const professionalTitle = personalInfo.professionalTitle || visibleExperience[0]?.jobTitle || '';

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
      className="cv-print-optimized bg-white shadow-lg font-serif"
      style={{
        width: '100%',
        maxWidth: '850px',
        minHeight: '1100px',
        margin: '0 auto',
        padding: '3rem 3.25rem',
        ['--cv-bullet' as string]: '#4b5563',
      }}
    >
      {/* Header — centered, traditional */}
      <header className="cv-section text-center mb-6 pb-4" style={{ borderBottom: '1.5px solid var(--cv-ink)' }}>
        <h1
          className="text-[30px] font-bold tracking-[0.02em] leading-none"
          style={{ color: 'var(--cv-ink)' }}
        >
          {personalInfo.fullName || 'Your Name'}
        </h1>
        {professionalTitle && (
          <p className="text-[13px] italic mt-2" style={{ color: 'var(--cv-muted)' }}>
            {professionalTitle}
          </p>
        )}
        {contactParts.length > 0 && (
          <p className="text-[11.5px] mt-2.5 tracking-wide" style={{ color: 'var(--cv-body)' }}>
            {contactParts.join('   ·   ')}
          </p>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="cv-section mb-5">
          <SectionHeading>{t.summary || 'Profile'}</SectionHeading>
          <p className="text-[13px] leading-relaxed" style={{ color: 'var(--cv-body)' }}>{summary}</p>
        </section>
      )}

      {/* Experience */}
      {visibleExperience.length > 0 && (
        <section className="cv-section mb-5">
          <SectionHeading>{t.experience || 'Professional Experience'}</SectionHeading>
          <div className="space-y-3.5">
            {visibleExperience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline gap-4">
                  <p className="text-[13.5px] font-bold" style={{ color: 'var(--cv-ink)' }}>
                    {exp.jobTitle || 'Position'}
                  </p>
                  <span className="text-[11.5px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                    {dateRange(exp.startDate, exp.endDate)}
                  </span>
                </div>
                {exp.employer && (
                  <p className="text-[12.5px] italic" style={{ color: 'var(--cv-body)' }}>
                    {exp.employer}{exp.location ? `, ${exp.location}` : ''}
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
                  <p className="text-[13.5px] font-bold" style={{ color: 'var(--cv-ink)' }}>
                    {edu.degree}{edu.degree && edu.field ? ' in ' : ''}{edu.field}
                    {edu.gpa && (
                      <span className="text-[11.5px] font-normal italic ml-1.5" style={{ color: 'var(--cv-muted)' }}>
                        (GPA: {edu.gpa})
                      </span>
                    )}
                  </p>
                  <span className="text-[11.5px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                    {dateRange(edu.startDate, edu.endDate)}
                  </span>
                </div>
                {edu.school && (
                  <p className="text-[12.5px] italic" style={{ color: 'var(--cv-body)' }}>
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

      {/* Skills — clean 2-column */}
      {skills.length > 0 && (
        <section className="cv-section mb-5">
          <SectionHeading>{t.skills || 'Skills'}</SectionHeading>
          <div className="grid grid-cols-2 gap-x-10 gap-y-1 text-[12.5px]" style={{ color: 'var(--cv-body)' }}>
            {skills.map((skill, idx) => (
              <span key={skill.id || idx}>{skill.name}</span>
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
                  <p className="text-[13.5px] font-bold" style={{ color: 'var(--cv-ink)' }}>
                    {project.name}
                    {project.technologies && (
                      <span className="text-[11.5px] font-normal italic ml-1.5" style={{ color: 'var(--cv-muted)' }}>
                        ({project.technologies})
                      </span>
                    )}
                  </p>
                  <span className="text-[11.5px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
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
                  <p className="text-[13.5px] font-bold" style={{ color: 'var(--cv-ink)' }}>
                    {entry.title}
                    {entry.publisher && (
                      <span className="font-normal italic" style={{ color: 'var(--cv-body)' }}>, {entry.publisher}</span>
                    )}
                  </p>
                  <span className="text-[11.5px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                    {entry.date}
                  </span>
                </div>
                {entry.authors && (
                  <p className="text-[11.5px] italic" style={{ color: 'var(--cv-muted)' }}>{entry.authors}</p>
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
          <SectionHeading>{t.awards || 'Awards'}</SectionHeading>
          <div className="space-y-1.5">
            {awards.map((award, idx) => (
              <div key={idx} className="flex justify-between items-baseline gap-4">
                <p className="text-[12.5px]" style={{ color: 'var(--cv-body)' }}>
                  <span className="font-bold" style={{ color: 'var(--cv-ink)' }}>{award.title}</span>
                  {award.issuer && <span className="italic"> — {award.issuer}</span>}
                </p>
                {award.date && (
                  <span className="text-[11.5px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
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
