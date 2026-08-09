'use client';

import { TemplateProps, normalizeCVData, parseBulletPoints } from './templateUtils';

function MainHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-2.5">
      <h2
        className="text-[10.5px] font-bold uppercase tracking-[0.2em] whitespace-nowrap"
        style={{ color: 'var(--cv-executive-accent)' }}
      >
        {children}
      </h2>
      <span className="flex-1 h-px" style={{ backgroundColor: 'var(--cv-line)' }} />
    </div>
  );
}

function SidebarHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="text-[10px] font-semibold uppercase tracking-[0.2em] mb-2.5 pb-1.5"
      style={{ color: 'var(--cv-executive-key)', borderBottom: '1px solid rgba(255,255,255,0.14)' }}
    >
      {children}
    </h3>
  );
}

export default function ExecutiveTemplate({ data }: TemplateProps) {
  const cv = normalizeCVData(data);
  const { personalInfo, summary, experience, education, skills, projects, research, languages, awards } = cv;
  const t = cv.sectionTitles || {};

  const visibleExperience = experience.filter(e => e.isVisible !== false);
  const visibleEducation = education.filter(e => e.isVisible !== false);
  const visibleProjects = projects?.filter(p => p.isVisible !== false) || [];
  const visibleResearch = research?.filter(r => r.isVisible !== false) || [];

  const professionalTitle = personalInfo.professionalTitle || visibleExperience[0]?.jobTitle || '';

  const dateRange = (start?: string, end?: string) =>
    start && end ? `${start} – ${end}` : start || end || '';

  return (
    <div
      className="cv-print-optimized bg-white shadow-lg font-sans"
      style={{ width: '100%', maxWidth: '850px', minHeight: '1100px', margin: '0 auto', display: 'flex' }}
    >
      {/* Sidebar */}
      <aside
        className="flex-shrink-0"
        style={{
          width: '270px',
          background: 'linear-gradient(180deg, var(--cv-executive-bg) 0%, var(--cv-executive-bg-soft) 100%)',
          padding: '2.5rem 1.6rem',
          color: '#e5e9f0',
        }}
      >
        <div className="mb-7">
          <h1 className="text-[23px] font-bold text-white leading-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          {professionalTitle && (
            <p
              className="text-[11px] font-medium uppercase tracking-[0.16em] mt-2"
              style={{ color: 'var(--cv-executive-key)' }}
            >
              {professionalTitle}
            </p>
          )}
        </div>

        {/* Contact */}
        <div className="mb-7">
          <SidebarHeading>Contact</SidebarHeading>
          <div className="space-y-1.5 text-[11px]" style={{ color: '#cbd2dd' }}>
            {personalInfo.email && <p className="break-words">{personalInfo.email}</p>}
            {personalInfo.phone && <p>{personalInfo.phone}</p>}
            {personalInfo.location && <p>{personalInfo.location}</p>}
            {personalInfo.linkedin && <p className="break-words">{personalInfo.linkedin}</p>}
            {personalInfo.website && <p className="break-words">{personalInfo.website}</p>}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-7">
            <SidebarHeading>{t.skills || 'Skills'}</SidebarHeading>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, idx) => (
                <span
                  key={skill.id || idx}
                  className="inline-block px-2 py-1 text-[10px] font-medium rounded"
                  style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: '#e5e9f0' }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {languages && languages.length > 0 && (
          <div className="mb-7">
            <SidebarHeading>{t.languages || 'Languages'}</SidebarHeading>
            <div className="space-y-1.5 text-[11px]" style={{ color: '#cbd2dd' }}>
              {languages.map((l, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{l.name}</span>
                  <span className="capitalize" style={{ color: '#8b95a5' }}>{l.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Awards */}
        {awards && awards.length > 0 && (
          <div>
            <SidebarHeading>{t.awards || 'Awards'}</SidebarHeading>
            <div className="space-y-2 text-[11px]" style={{ color: '#cbd2dd' }}>
              {awards.map((award, idx) => (
                <div key={idx}>
                  <p className="font-semibold text-white">{award.title}</p>
                  <p style={{ color: '#8b95a5' }}>{award.issuer}{award.date ? `, ${award.date}` : ''}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div
        className="flex-1"
        style={{ padding: '2.5rem 2rem', ['--cv-bullet' as string]: 'var(--cv-executive-accent)' }}
      >
        {/* Summary */}
        {summary && (
          <section className="cv-section mb-5">
            <MainHeading>{t.summary || 'Profile'}</MainHeading>
            <p className="text-[13px] leading-relaxed" style={{ color: 'var(--cv-body)' }}>{summary}</p>
          </section>
        )}

        {/* Experience */}
        {visibleExperience.length > 0 && (
          <section className="cv-section mb-5">
            <MainHeading>{t.experience || 'Experience'}</MainHeading>
            <div className="space-y-3.5">
              {visibleExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline gap-3">
                    <p className="text-[13.5px] font-semibold" style={{ color: 'var(--cv-ink)' }}>
                      {exp.jobTitle || 'Position'}
                    </p>
                    <span className="text-[11px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                      {dateRange(exp.startDate, exp.endDate)}
                    </span>
                  </div>
                  {exp.employer && (
                    <p className="text-[12px] font-medium" style={{ color: 'var(--cv-executive-accent)' }}>
                      {exp.employer}{exp.location ? ` · ${exp.location}` : ''}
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
            <MainHeading>{t.education || 'Education'}</MainHeading>
            <div className="space-y-3">
              {visibleEducation.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline gap-3">
                    <p className="text-[13.5px] font-semibold" style={{ color: 'var(--cv-ink)' }}>
                      {edu.degree}{edu.degree && edu.field ? ' in ' : ''}{edu.field}
                    </p>
                    <span className="text-[11px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                      {dateRange(edu.startDate, edu.endDate)}
                    </span>
                  </div>
                  {edu.school && (
                    <p className="text-[12.5px]" style={{ color: 'var(--cv-body)' }}>
                      {edu.school}{edu.location ? `, ${edu.location}` : ''}
                      {edu.gpa ? ` · GPA ${edu.gpa}` : ''}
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
            <MainHeading>{t.projects || 'Projects'}</MainHeading>
            <div className="space-y-3">
              {visibleProjects.map((project) => (
                <div key={project.id}>
                  <div className="flex justify-between items-baseline gap-3">
                    <p className="text-[13.5px] font-semibold" style={{ color: 'var(--cv-ink)' }}>
                      {project.name}
                      {project.technologies && (
                        <span className="text-[11px] font-normal ml-1.5" style={{ color: 'var(--cv-muted)' }}>
                          · {project.technologies}
                        </span>
                      )}
                    </p>
                    <span className="text-[11px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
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
            <MainHeading>{t.research || 'Research & Publications'}</MainHeading>
            <div className="space-y-3">
              {visibleResearch.map((entry) => (
                <div key={entry.id}>
                  <div className="flex justify-between items-baseline gap-3">
                    <p className="text-[13.5px] font-semibold" style={{ color: 'var(--cv-ink)' }}>
                      {entry.title}
                      {entry.publisher && (
                        <span className="font-normal" style={{ color: 'var(--cv-body)' }}>, {entry.publisher}</span>
                      )}
                    </p>
                    <span className="text-[11px] whitespace-nowrap tabular-nums" style={{ color: 'var(--cv-muted)' }}>
                      {entry.date}
                    </span>
                  </div>
                  {entry.authors && (
                    <p className="text-[11px] italic" style={{ color: 'var(--cv-muted)' }}>{entry.authors}</p>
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
      </div>
    </div>
  );
}
