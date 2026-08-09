'use client';

import ModernTemplate from '@/components/cv/ModernTemplate';
import ClassicTemplate from '@/components/cv/ClassicTemplate';
import ExecutiveTemplate from '@/components/cv/ExecutiveTemplate';
import MinimalTemplate from '@/components/cv/MinimalTemplate';
import type { StructuredCVData } from '@/components/cv/templateUtils';

const data: StructuredCVData = {
  personalInfo: {
    fullName: 'Sarah Chen',
    email: 'sarah.chen@example.com',
    phone: '(415) 555-0142',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/sarahchen',
    website: 'sarahchen.design',
    professionalTitle: 'Senior Product Designer',
  },
  summary:
    'Product designer with 8+ years crafting intuitive digital experiences for fintech and SaaS companies, leading design systems and mentoring teams.',
  experience: [
    {
      id: 'e1', jobTitle: 'Senior Product Designer', employer: 'Stripe', location: 'San Francisco, CA',
      startDate: '01/2021', endDate: 'Present', isVisible: true,
      description: 'Led redesign of the payments dashboard increasing task completion by 32%.\nBuilt and maintained a 200-component design system used by 40 engineers.\nMentored 4 junior designers.',
    },
    {
      id: 'e2', jobTitle: 'Product Designer', employer: 'Airbnb', location: 'San Francisco, CA',
      startDate: '06/2018', endDate: '12/2020', isVisible: true,
      description: 'Shipped the host onboarding flow that improved activation by 18%.\nRan usability studies with 60+ participants.',
    },
    {
      id: 'e3', jobTitle: 'UX Designer', employer: 'Dropbox', location: 'San Francisco, CA',
      startDate: '08/2016', endDate: '05/2018', isVisible: true,
      description: 'Designed mobile file-sharing features for 4M+ users.',
    },
  ] as never,
  education: [
    {
      id: 'ed1', school: 'California College of the Arts', degree: 'Master of Fine Arts', field: 'Interaction Design',
      startDate: '2014', endDate: '2016', location: '', gpa: '3.9', isVisible: true, description: '',
    },
    {
      id: 'ed2', school: 'UCLA', degree: 'Bachelor of Arts', field: 'Graphic Design',
      startDate: '2010', endDate: '2014', location: '', isVisible: true, description: '',
    },
  ] as never,
  projects: [
    {
      id: 'p1', name: 'Fintech Design System', technologies: 'Figma, React, Storybook',
      startDate: '2022', endDate: '', link: 'github.com/sarahchen/fds', isVisible: true,
      description: 'Created an open-source component library adopted by 12 teams.',
    },
    {
      id: 'p2', name: 'Accessibility Toolkit', technologies: '', startDate: '2021', endDate: '', link: '', isVisible: true,
      description: 'Built a WCAG audit toolkit reducing accessibility bugs by 45%.',
    },
  ] as never,
  research: [] as never,
  skills: [
    'Figma', 'Sketch', 'Prototyping', 'Design Systems', 'User Research', 'Interaction Design',
    'HTML', 'CSS', 'Accessibility', 'Usability Testing', 'Wireframing', 'Design Ops',
  ].map((name, i) => ({ id: `s${i}`, name })),
  languages: [
    { name: 'English', proficiency: 'native' },
    { name: 'Mandarin', proficiency: 'fluent' },
  ],
  awards: [
    { title: 'Design Excellence Award', issuer: 'Stripe', date: '2023' },
  ],
  sectionTitles: {},
};

export default function TplPreview() {
  return (
    <div style={{ background: '#eef2f6', padding: '40px' }}>
      <div style={{ width: '850px', margin: '0 auto 40px' }} id="tpl-modern"><ModernTemplate data={data} /></div>
      <div style={{ width: '850px', margin: '0 auto 40px' }} id="tpl-classic"><ClassicTemplate data={data} /></div>
      <div style={{ width: '850px', margin: '0 auto 40px' }} id="tpl-executive"><ExecutiveTemplate data={data} /></div>
      <div style={{ width: '850px', margin: '0 auto 40px' }} id="tpl-minimal"><MinimalTemplate data={data} /></div>
    </div>
  );
}
