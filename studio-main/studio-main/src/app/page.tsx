'use client';

import React, { useState } from 'react';
import {
  Eye,
  Loader2,
  FileText,
  BrainCircuit,
  Sparkles,
  Download
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import useLocalStorage from '@/hooks/use-local-storage';
import { type ResumeData, type Experience, type Education, type Skill } from '@/lib/types';
import { initialResumeData } from '@/lib/initial-data';
import { AppLogo } from '@/components/icons';
import { generateResumeDescriptions } from '@/ai/flows/generate-resume-descriptions';
import { optimizeResumeKeywords } from '@/ai/flows/optimize-resume-keywords';
import EditorControls from '@/components/app/editor-controls';
import ResumeForm from '@/components/app/resume-form';
import AtsChecker from '@/components/app/ats-checker';
import ResumePreview from '@/components/app/resume-preview';
import { Button } from '@/components/ui/button';
import ImproveResume from '@/components/app/improve-resume';
import CoverLetterGenerator from '@/components/app/cover-letter';

// Main Page Component
export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useLocalStorage<ResumeData>(
    'resume-ai-data',
    initialResumeData
  );
  const [activeTemplate, setActiveTemplate] = useState('modern');
  const [isLoading, setIsLoading] = useState<Record<string, boolean>>({});
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizedContent, setOptimizedContent] = useState('');
  const { toast } = useToast();
  
  const handlePrint = () => {
    window.print();
  };

  const handleFieldChange = <K extends keyof ResumeData>(
    section: K,
    field: keyof ResumeData[K],
    value: string
  ) => {
    setResumeData(prev => ({
      ...prev,
      [section]: {
        // @ts-ignore
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleNestedChange = <T extends Experience | Education | Skill>(
    section: 'experience' | 'education' | 'skills',
    index: number,
    field: keyof T,
    value: string | number
  ) => {
    setResumeData(prev => {
      const newSection = [...prev[section]];
      // @ts-ignore
      newSection[index][field] = value;
      return { ...prev, [section]: newSection };
    });
  };

  const addNestedItem = (section: 'experience' | 'education' | 'skills', type?: 'education' | 'certificate') => {
    let newItem;
    if (section === 'experience') {
      newItem = { company: '', role: '', date: '', description: '' };
    } else if (section === 'education') {
      newItem = { institution: '', degree: '', date: '', description: '', type: type || 'education' };
    } else {
      newItem = { name: '', level: 50 };
    }
    // @ts-ignore
    setResumeData(prev => ({ ...prev, [section]: [...prev[section], newItem] }));
  };

  const removeNestedItem = (section: 'experience' | 'education' | 'skills', index: number) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  const handleGenerateDescription = async (
    section: 'experience' | 'summary',
    index?: number
  ) => {
    const loaderKey = `${section}${index ?? ''}`;
    setIsLoading(prev => ({ ...prev, [loaderKey]: true }));
    try {
      const input = {
        role: resumeData.personalInfo.title,
        industry: resumeData.industry,
        experience: section === 'experience' && index !== undefined ? resumeData.experience[index].description : resumeData.summary,
        skills: resumeData.skills.map(s => s.name).join(', '),
      };
      
      const result = await generateResumeDescriptions(input);

      if (section === 'experience' && index !== undefined) {
        handleNestedChange('experience', index, 'description', result.experienceDescription);
      } else {
        setResumeData(prev => ({ ...prev, summary: result.experienceDescription }));
      }
      toast({
        title: "Success!",
        description: "Description generated with AI.",
      });
    } catch (error) {
      console.error("AI generation failed:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate AI description. Please try again.",
      });
    } finally {
      setIsLoading(prev => ({ ...prev, [loaderKey]: false }));
    }
  };

  const handleOptimizeKeywords = async () => {
    setIsOptimizing(true);
    setOptimizedContent('');
    try {
      const resumeContent = `
        Summary: ${resumeData.summary}
        Experience: ${resumeData.experience.map(e => `${e.role} at ${e.company}: ${e.description}`).join('\n')}
        Skills: ${resumeData.skills.map(s => s.name).join(', ')}
      `;
      const result = await optimizeResumeKeywords({
        resumeContent,
        careerInformation: `Role: ${resumeData.personalInfo.title}`,
        selectedIndustry: resumeData.industry
      });
      setOptimizedContent(result.optimizedResumeContent);
    } catch (error) {
      console.error("Keyword optimization failed:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to optimize keywords. Please try again.",
      });
      // Close dialog on error
      const closeButton = document.querySelector('[data-radix-dialog-close]');
      if (closeButton instanceof HTMLElement) {
        closeButton.click();
      }
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <header className="sticky top-0 z-40 w-full border-b bg-card">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <div className="flex gap-2 items-center">
            <AppLogo className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight text-primary">Resume.AI</h1>
          </div>
        </div>
      </header>

      <section className="bg-card border-b">
        <div className="container py-12 text-center">
          <h2 className="text-4xl font-bold tracking-tighter">Craft Your Perfect Resume with AI</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground mt-4">
            Resume.AI helps you build a professional resume in minutes. Leverage AI to generate compelling descriptions, optimize for keywords, and pass ATS scans. Get started below.
          </p>
        </div>
        <div className="container pb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Easy Editing</h3>
              <p className="text-sm text-muted-foreground">Fill out your information in our intuitive form editor.</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <BrainCircuit className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">AI Superpowers</h3>
              <p className="text-sm text-muted-foreground">Generate descriptions and optimize keywords with a single click.</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-primary/10 p-3 rounded-full">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Live Preview</h3>
              <p className="text-sm text-muted-foreground">See your resume update in real-time with our live preview.</p>
            </div>
          </div>
        </div>
      </section>
      
      <main className="container flex-1 items-start py-8 grid md:grid-cols-2 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 flex flex-col gap-8">
          <EditorControls 
            activeTemplate={activeTemplate}
            setActiveTemplate={setActiveTemplate}
            onOptimize={handleOptimizeKeywords}
            isOptimizing={isOptimizing}
            optimizedContent={optimizedContent}
          />
          <ResumeForm 
            resumeData={resumeData} 
            onFieldChange={handleFieldChange}
            onNestedChange={handleNestedChange}
            onAddItem={addNestedItem}
            onRemoveItem={removeNestedItem}
            onGenerateDescription={handleGenerateDescription}
            isLoading={isLoading}
            setResumeData={setResumeData}
          />
          <ImproveResume
            industry={resumeData.industry}
            role={resumeData.personalInfo.title}
          />
          <CoverLetterGenerator resumeData={resumeData} />
          <AtsChecker resumeData={resumeData} />
           <Button onClick={handlePrint} size="lg" className="w-full">
              <Download className="mr-2 h-5 w-5" />
              Export as PDF
            </Button>
        </div>
        <aside className="lg:col-span-2 sticky top-24">
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Eye /> Live Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div id="resume-preview" className="aspect-[1/1.414] w-full bg-secondary rounded-lg shadow-inner overflow-hidden">
                <div id="resume-to-print" className="h-full w-full origin-top-left transform transition-transform duration-300 scale-[1]">
                  <ResumePreview data={resumeData} template={activeTemplate} />
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </main>
    </div>
  );
}
