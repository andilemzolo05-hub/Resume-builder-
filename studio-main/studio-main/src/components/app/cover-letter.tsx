'use client';

import React, { useState, type FC } from 'react';
import { BrainCircuit, Loader2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateCoverLetter } from '@/ai/flows/generate-cover-letter';
import { type ResumeData } from '@/lib/types';

const CoverLetterGenerator: FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [userNotes, setUserNotes] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!jobTitle || !company || !jobDescription || !userNotes) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all fields to generate a cover letter.',
      });
      return;
    }
    setIsGenerating(true);
    setGeneratedLetter('');
    setIsDialogOpen(true);
    try {
      const result = await generateCoverLetter({
        role: jobTitle,
        company,
        jobDescription,
        userNotes,
      });
      setGeneratedLetter(result.coverLetter);
    } catch (error) {
      console.error('Cover letter generation failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate cover letter. Please try again.',
      });
      setIsDialogOpen(false);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mail /> AI Cover Letter Generator
        </CardTitle>
        <CardDescription>
          Provide some details about the job and your experience, and let AI
          draft a compelling cover letter for you.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="cover-letter-job-title">Job Title</Label>
            <Input
              id="cover-letter-job-title"
              placeholder="e.g., Software Engineer"
              value={jobTitle}
              onChange={e => setJobTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cover-letter-company">Company</Label>
            <Input
              id="cover-letter-company"
              placeholder="e.g., Google"
              value={company}
              onChange={e => setCompany(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="cover-letter-job-desc">Job Description</Label>
          <Textarea
            id="cover-letter-job-desc"
            placeholder="Paste the job description here."
            value={jobDescription}
            onChange={e => setJobDescription(e.target.value)}
            className="min-h-[100px]"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cover-letter-user-notes">Your Notes</Label>
          <Textarea
            id="cover-letter-user-notes"
            placeholder="Why are you a good fit? Mention key skills and experiences (e.g., '5 years of experience in React, led a team of 3...')."
            value={userNotes}
            onChange={e => setUserNotes(e.target.value)}
            className="min-h-[100px]"
          />
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-3xl">
            <DialogHeader>
              <DialogTitle>Generated Cover Letter</DialogTitle>
              <DialogDescription>
                Here is your AI-generated cover letter. You can copy it and
                tailor it further.
              </DialogDescription>
            </DialogHeader>
            {isGenerating ? (
              <div className="flex items-center justify-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <Textarea
                readOnly
                value={generatedLetter}
                className="h-96 mt-4 bg-muted whitespace-pre-wrap"
                aria-label="Generated cover letter"
              />
            )}
          </DialogContent>
        </Dialog>
        <Button onClick={handleGenerate} disabled={isGenerating}>
          {isGenerating ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <BrainCircuit className="mr-2 h-4 w-4" />
          )}
          Generate Cover Letter
        </Button>
      </CardContent>
    </Card>
  );
};

export default CoverLetterGenerator;
