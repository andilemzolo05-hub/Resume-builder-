'use client';

import React, { type FC } from 'react';
import Image from 'next/image';
import { type ResumeData } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';

const headshotPlaceholder = PlaceHolderImages.find(img => img.id === 'user-headshot');

// Preview Panel and Templates
const ResumePreview: FC<{ data: ResumeData; template: string }> = ({ data, template }) => {
  const renderTemplate = () => {
    const props = { data };
    switch (template) {
      case 'classic': return <TemplateClassic {...props} />;
      case 'creative': return <TemplateCreative {...props} />;
      case 'modern':
      default:
        return <TemplateModern {...props} />;
    }
  };
  return <div className="h-full w-full bg-white text-gray-800">{renderTemplate()}</div>;
};

const TemplateSection: FC<{ title: string, children: React.ReactNode, icon?: React.ReactNode }> = ({ title, children, icon }) => (
  <section className="mb-4">
    <h3 className="text-lg font-bold text-primary uppercase tracking-wider flex items-center gap-2 mb-2 border-b-2 border-primary pb-1">
      {icon}{title}
    </h3>
    {children}
  </section>
);


const TemplateModern: FC<{ data: ResumeData }> = ({ data }) => {
  const { personalInfo, summary, experience, education, skills } = data;
  const educationItems = education.filter(e => e.type === 'education');
  const certificateItems = education.filter(e => e.type === 'certificate');

  return (
    <div className="p-8 font-sans text-sm bg-white h-full">
      <header className="text-center mb-6 flex flex-col items-center">
        {personalInfo.photoUrl && (
            <Image
                src={personalInfo.photoUrl}
                alt={personalInfo.name}
                className="rounded-full w-24 h-24 mb-4 object-cover"
                width={96}
                height={96}
            />
        )}
        <h1 className="text-4xl font-bold text-gray-800">{personalInfo.name || "Your Name"}</h1>
        <h2 className="text-xl text-primary font-medium">{personalInfo.title || "Professional Title"}</h2>
        <div className="flex justify-center gap-4 mt-2 text-xs text-gray-600">
          <span>{personalInfo.email}</span>
          {personalInfo.phone && <span>| {personalInfo.phone}</span>}
          {personalInfo.linkedin && <span>| {personalInfo.linkedin}</span>}
        </div>
      </header>
      
      {summary && <TemplateSection title="Summary"><p className="text-gray-700">{summary}</p></TemplateSection>}

      {experience.length > 0 && (
        <TemplateSection title="Experience">
          {experience.map((exp, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h4 className="font-bold text-base text-gray-800">{exp.role}</h4>
                <p className="text-xs text-gray-600">{exp.date}</p>
              </div>
              <p className="text-sm text-gray-700 italic">{exp.company}</p>
              <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{exp.description}</p>
            </div>
          ))}
        </TemplateSection>
      )}

      {skills.length > 0 && (
        <TemplateSection title="Skills">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, i) => skill.name && (
              <span key={i} className="bg-primary/10 text-primary text-xs font-medium px-2.5 py-1 rounded-full">{skill.name}</span>
            ))}
          </div>
        </TemplateSection>
      )}

      {educationItems.length > 0 && (
        <TemplateSection title="Education">
          {educationItems.map((edu, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between items-baseline">
                <h4 className="font-bold text-base text-gray-800">{edu.degree}</h4>
                <p className="text-xs text-gray-600">{edu.date}</p>
              </div>
              <p className="text-sm text-gray-700 italic">{edu.institution}</p>
            </div>
          ))}
        </TemplateSection>
      )}

      {certificateItems.length > 0 && (
        <TemplateSection title="Certificates">
          {certificateItems.map((cert, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between items-baseline">
                <h4 className="font-bold text-base text-gray-800">{cert.degree}</h4>
                <p className="text-xs text-gray-600">{cert.date}</p>
              </div>
              <p className="text-sm text-gray-700 italic">{cert.institution}</p>
            </div>
          ))}
        </TemplateSection>
      )}
    </div>
  );
};

const TemplateClassic: FC<{ data: ResumeData }> = ({ data }) => {
  const { personalInfo, summary, experience, education, skills } = data;
  const educationItems = education.filter(e => e.type === 'education');
  const certificateItems = education.filter(e => e.type === 'certificate');

  return (
    <div className="p-8 font-serif text-sm bg-white border-t-8 border-primary h-full">
      <header className="text-center mb-6 flex flex-col items-center">
        {personalInfo.photoUrl && (
            <Image
                src={personalInfo.photoUrl}
                alt={personalInfo.name}
                className="rounded-full w-24 h-24 mb-4 object-cover"
                width={96}
                height={96}
            />
        )}
        <h1 className="text-3xl font-bold tracking-widest text-gray-800 uppercase">{personalInfo.name || "Your Name"}</h1>
        <h2 className="text-lg text-gray-600 font-light">{personalInfo.title || "Professional Title"}</h2>
        <div className="text-xs text-gray-500 mt-2">
          {personalInfo.email} {personalInfo.phone && `| ${personalInfo.phone}`} {personalInfo.linkedin && `| ${personalInfo.linkedin}`}
        </div>
      </header>
      <Separator className="my-4 bg-gray-300"/>

      {summary && <section className="mb-4"><h3 className="classic-heading">Summary</h3><p className="text-gray-700">{summary}</p></section>}
      
      {experience.length > 0 && <section className="mb-4"><h3 className="classic-heading">Experience</h3>
        {experience.map((exp, i) => (
          <div key={i} className="mb-3">
            <h4 className="font-bold text-gray-800">{exp.role} | <span className="font-normal italic">{exp.company}</span></h4>
            <p className="text-xs text-gray-500">{exp.date}</p>
            <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{exp.description}</p>
          </div>
        ))}
      </section>}
      
      {educationItems.length > 0 && <section className="mb-4"><h3 className="classic-heading">Education</h3>
        {educationItems.map((edu, i) => (
          <div key={i} className="mb-2">
            <h4 className="font-bold text-gray-800">{edu.degree} | <span className="font-normal italic">{edu.institution}</span></h4>
            <p className="text-xs text-gray-500">{edu.date}</p>
          </div>
        ))}
      </section>}

      {certificateItems.length > 0 && <section className="mb-4"><h3 className="classic-heading">Certificates</h3>
        {certificateItems.map((cert, i) => (
          <div key={i} className="mb-2">
            <h4 className="font-bold text-gray-800">{cert.degree} | <span className="font-normal italic">{cert.institution}</span></h4>
            <p className="text-xs text-gray-500">{cert.date}</p>
          </div>
        ))}
      </section>}

      {skills.length > 0 && <section><h3 className="classic-heading">Skills</h3>
        <p className="text-gray-700">{skills.map(s => s.name).filter(Boolean).join(' • ')}</p>
      </section>}
      <style jsx>{`
        .classic-heading {
          font-size: 0.875rem;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: hsl(var(--primary));
          border-bottom: 1px solid #ddd;
          padding-bottom: 4px;
          margin-bottom: 8px;
        }
      `}</style>
    </div>
  );
};

const TemplateCreative: FC<{ data: ResumeData }> = ({ data }) => {
  const { personalInfo, summary, experience, education, skills } = data;
  const educationItems = education.filter(e => e.type === 'education');
  const certificateItems = education.filter(e => e.type === 'certificate');

  return (
    <div className="flex text-sm min-h-full h-full">
      <aside className="w-1/3 bg-primary/10 p-8 text-primary-foreground">
        <div className="text-center">
            {personalInfo.photoUrl ? (
              <Image
                src={personalInfo.photoUrl}
                alt={personalInfo.name}
                className="rounded-full w-32 h-32 mx-auto mb-4 object-cover"
                width={128}
                height={128}
              />
            ) : (
              <div className="w-32 h-32 bg-primary/20 rounded-full mx-auto mb-4" />
            )}
            <h1 className="text-2xl font-bold text-gray-800">{personalInfo.name || "Your Name"}</h1>
            <h2 className="text-md text-gray-700">{personalInfo.title || "Professional Title"}</h2>
        </div>
        
        <Separator className="my-6 bg-primary/20" />

        <div className="space-y-4">
          <div>
            <h3 className="creative-heading">Contact</h3>
            <p className="text-xs text-gray-600 break-words">{personalInfo.email}</p>
            <p className="text-xs text-gray-600">{personalInfo.phone}</p>
            <p className="text-xs text-gray-600 break-words">{personalInfo.linkedin}</p>
          </div>
          {educationItems.length > 0 && <div>
            <h3 className="creative-heading">Education</h3>
            {educationItems.map((edu, i) => (
              <div key={i} className="mb-2">
                <h4 className="font-bold text-gray-800">{edu.degree}</h4>
                <p className="text-xs text-gray-700 italic">{edu.institution}</p>
                <p className="text-xs text-gray-600">{edu.date}</p>
              </div>
            ))}
          </div>}
          {certificateItems.length > 0 && <div>
            <h3 className="creative-heading">Certificates</h3>
            {certificateItems.map((cert, i) => (
              <div key={i} className="mb-2">
                <h4 className="font-bold text-gray-800">{cert.degree}</h4>
                <p className="text-xs text-gray-700 italic">{cert.institution}</p>
                <p className="text-xs text-gray-600">{cert.date}</p>
              </div>
            ))}
          </div>}
          {skills.length > 0 && <div>
            <h3 className="creative-heading">Skills</h3>
            <ul className="list-disc list-inside text-xs text-gray-700 space-y-1">
              {skills.map((skill, i) => skill.name && <li key={i}>{skill.name}</li>)}
            </ul>
          </div>}
        </div>
      </aside>

      <main className="w-2/3 p-8 bg-white">
        {summary && <section className="mb-6"><h3 className="creative-heading-main">Summary</h3><p className="text-gray-700">{summary}</p></section>}
        
        {experience.length > 0 && <section><h3 className="creative-heading-main">Experience</h3>
          {experience.map((exp, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h4 className="font-bold text-base text-gray-800">{exp.role}</h4>
                <p className="text-xs text-gray-500">{exp.date}</p>
              </div>
              <p className="text-sm text-gray-700 italic">{exp.company}</p>
              <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{exp.description}</p>
            </div>
          ))}
        </section>}
      </main>
      <style jsx>{`
        .creative-heading {
          font-weight: bold;
          color: hsl(var(--primary));
          margin-bottom: 4px;
          text-transform: uppercase;
          font-size: 0.8rem;
        }
        .creative-heading-main {
          font-size: 1.25rem;
          font-weight: bold;
          color: hsl(var(--primary));
          border-bottom: 2px solid hsl(var(--primary) / 0.2);
          padding-bottom: 4px;
          margin-bottom: 12px;
        }
      `}</style>
    </div>
  );
};

export default ResumePreview;
