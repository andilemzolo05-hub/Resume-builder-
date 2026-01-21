'use client';

import React, { type FC } from 'react';
import {
  Briefcase,
  FileText,
  GraduationCap,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  User,
  Upload,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { ResumeData, Education, PersonalInfo } from '@/lib/types';
import { Separator } from '../ui/separator';

const ResumeForm: FC<{
  resumeData: ResumeData;
  onFieldChange: (section: 'personalInfo', field: keyof PersonalInfo, value: string) => void;
  onNestedChange: (section: 'experience' | 'education' | 'skills', index: number, field: string, value: string | number) => void;
  onAddItem: (section: 'experience' | 'education' | 'skills', type?: 'education' | 'certificate') => void;
  onRemoveItem: (section: 'experience' | 'education' | 'skills', index: number) => void;
  onGenerateDescription: (section: 'experience' | 'summary', index?: number) => void;
  isLoading: Record<string, boolean>;
  setResumeData: (fn: (prev: ResumeData) => ResumeData) => void;
}> = ({ resumeData, onFieldChange, onNestedChange, onAddItem, onRemoveItem, onGenerateDescription, isLoading, setResumeData }) => {

  const educationItems = resumeData.education.filter(e => e.type === 'education');
  const certificateItems = resumeData.education.filter(e => e.type === 'certificate');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onFieldChange('personalInfo', 'photoUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const renderEducationItem = (edu: Education, index: number) => (
    <div key={index} className="p-4 border rounded-lg space-y-4 relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor={`edu-degree-${index}`}>{edu.type === 'education' ? 'Degree' : 'Certificate Name'}</Label>
          <Input id={`edu-degree-${index}`} value={edu.degree} onChange={(e) => onNestedChange('education', index, 'degree', e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`edu-institution-${index}`}>{edu.type === 'education' ? 'Institution' : 'Issuing Organization'}</Label>
          <Input id={`edu-institution-${index}`} value={edu.institution} onChange={(e) => onNestedChange('education', index, 'institution', e.target.value)} />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor={`edu-date-${index}`}>Date</Label>
          <Input id={`edu-date-${index}`} value={edu.date} onChange={(e) => onNestedChange('education', index, 'date', e.target.value)} />
        </div>
      </div>
      <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive" onClick={() => onRemoveItem('education', index)}>
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );

  return (
    <Accordion type="multiple" defaultValue={['personal', 'summary']} className="w-full">
      <AccordionItem value="personal">
        <AccordionTrigger className="text-lg font-semibold"><User className="mr-2 text-primary" /> Personal Information</AccordionTrigger>
        <AccordionContent className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={resumeData.personalInfo.name} onChange={(e) => onFieldChange('personalInfo', 'name', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Professional Title</Label>
            <Input id="title" value={resumeData.personalInfo.title} onChange={(e) => onFieldChange('personalInfo', 'title', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={resumeData.personalInfo.email} onChange={(e) => onFieldChange('personalInfo', 'email', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" value={resumeData.personalInfo.phone} onChange={(e) => onFieldChange('personalInfo', 'phone', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn</Label>
            <Input id="linkedin" value={resumeData.personalInfo.linkedin} onChange={(e) => onFieldChange('personalInfo', 'linkedin', e.target.value)} />
          </div>
           <div className="space-y-2">
            <Label htmlFor="industry">Industry</Label>
            <Input id="industry" placeholder="e.g. Software Engineering" value={resumeData.industry} onChange={(e) => setResumeData(prev => ({ ...prev, industry: e.target.value }))} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="photo-upload">Professional Photo</Label>
            <div className="flex items-center gap-4">
              <Input id="photo-upload" type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
              <Label htmlFor="photo-upload" className="flex-1">
                <Button asChild variant="outline">
                  <span className="flex items-center gap-2 cursor-pointer">
                    <Upload className="h-4 w-4" />
                    Upload Image
                  </span>
                </Button>
              </Label>
              {resumeData.personalInfo.photoUrl && (
                <img src={resumeData.personalInfo.photoUrl} alt="Preview" className="h-16 w-16 rounded-full object-cover" />
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Recommended for the "Creative" template.</p>
          </div>
        </AccordionContent>
      </AccordionItem>
      
      <AccordionItem value="summary">
        <AccordionTrigger className="text-lg font-semibold"><FileText className="mr-2 text-primary" /> Professional Summary</AccordionTrigger>
        <AccordionContent className="p-4 space-y-2">
          <Label htmlFor="summary-text">Summary</Label>
          <Textarea id="summary-text" placeholder="A brief summary of your career..." value={resumeData.summary} onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))} />
          <Button size="sm" variant="outline" onClick={() => onGenerateDescription('summary')} disabled={isLoading['summary']}>
            {isLoading['summary'] ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Generate with AI
          </Button>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="experience">
        <AccordionTrigger className="text-lg font-semibold"><Briefcase className="mr-2 text-primary" /> Work Experience</AccordionTrigger>
        <AccordionContent className="p-4 space-y-6">
          {resumeData.experience.map((exp, index) => (
            <div key={index} className="p-4 border rounded-lg space-y-4 relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`exp-role-${index}`}>Role</Label>
                  <Input id={`exp-role-${index}`} value={exp.role} onChange={(e) => onNestedChange('experience', index, 'role', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`exp-company-${index}`}>Company</Label>
                  <Input id={`exp-company-${index}`} value={exp.company} onChange={(e) => onNestedChange('experience', index, 'company', e.target.value)} />
                </div>
                 <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor={`exp-date-${index}`}>Date Range</Label>
                  <Input id={`exp-date-${index}`} value={exp.date} onChange={(e) => onNestedChange('experience', index, 'date', e.target.value)} />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor={`exp-desc-${index}`}>Description</Label>
                  <Textarea id={`exp-desc-${index}`} value={exp.description} onChange={(e) => onNestedChange('experience', index, 'description', e.target.value)} />
                   <Button size="sm" variant="outline" onClick={() => onGenerateDescription('experience', index)} disabled={isLoading[`experience${index}`]}>
                    {isLoading[`experience${index}`] ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Generate with AI
                  </Button>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive" onClick={() => onRemoveItem('experience', index)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button onClick={() => onAddItem('experience')}><Plus className="mr-2 h-4 w-4" /> Add Experience</Button>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="education">
        <AccordionTrigger className="text-lg font-semibold"><GraduationCap className="mr-2 text-primary" /> Education &amp; Certificates</AccordionTrigger>
        <AccordionContent className="p-4 space-y-6">
          <div>
            <h4 className="font-medium text-base mb-2">Education</h4>
            {educationItems.map((edu, index) => renderEducationItem(edu, resumeData.education.indexOf(edu)))}
            <Button onClick={() => onAddItem('education', 'education')} className="mt-4"><Plus className="mr-2 h-4 w-4" /> Add Education</Button>
          </div>

          <Separator />
          
          <div>
            <h4 className="font-medium text-base mb-2">Certificates</h4>
            {certificateItems.map((cert, index) => renderEducationItem(cert, resumeData.education.indexOf(cert)))}
            <Button onClick={() => onAddItem('education', 'certificate')} className="mt-4"><Plus className="mr-2 h-4 w-4" /> Add Certificate</Button>
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="skills">
        <AccordionTrigger className="text-lg font-semibold"><Sparkles className="mr-2 text-primary" /> Skills</AccordionTrigger>
        <AccordionContent className="p-4 space-y-6">
          {resumeData.skills.map((skill, index) => (
            <div key={index} className="p-4 border rounded-lg flex items-center gap-4 relative">
              <div className="flex-1 space-y-2">
                <Label htmlFor={`skill-name-${index}`}>Skill</Label>
                <Input id={`skill-name-${index}`} value={skill.name} onChange={(e) => onNestedChange('skills', index, 'name', e.target.value)} />
              </div>
              <Button variant="ghost" size="icon" className="absolute top-1/2 right-2 -translate-y-1/2 text-destructive" onClick={() => onRemoveItem('skills', index)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button onClick={() => onAddItem('skills')}><Plus className="mr-2 h-4 w-4" /> Add Skill</Button>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
};

export default ResumeForm;
