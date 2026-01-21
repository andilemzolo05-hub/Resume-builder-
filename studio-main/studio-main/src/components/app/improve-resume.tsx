'use client';

import React, { useState, type FC, useRef } from 'react';
import { BrainCircuit, Loader2, Sparkles, Upload } from 'lucide-react';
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
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { improveResume } from '@/ai/flows/improve-resume';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

const ImproveResume: FC<{ industry: string; role: string }> = ({
  industry,
  role,
}) => {
  const [resumeContent, setResumeContent] = useState('');
  const [isImproving, setIsImproving] = useState(false);
  const [suggestions, setSuggestions] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [fileName, setFileName] = useState('');
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = e => {
        const text = e.target?.result as string;
        setResumeContent(text);
      };
      reader.onerror = e => {
        console.error('File reading failed', e);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to read the file. Please try a different file.',
        });
      };
      reader.readAsText(file);
    }
  };

  const handleImproveResume = async () => {
    if (!resumeContent.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please upload your resume file before improving.',
      });
      return;
    }
    setIsImproving(true);
    setSuggestions('');
    setIsDialogOpen(true);
    try {
      const result = await improveResume({
        resumeContent,
        industry,
        role,
      });
      setSuggestions(result.suggestions);
    } catch (error) {
      console.error('Resume improvement failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get AI suggestions. Please try again.',
      });
      setIsDialogOpen(false); // Close dialog on error
    } finally {
      setIsImproving(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles /> Improve Your Resume
        </CardTitle>
        <CardDescription>
          Upload your existing resume file and let our AI provide
          suggestions for improvement. Works best with .txt files.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
            <Label htmlFor="resume-upload" className="sr-only">Upload your resume</Label>
            <Input id="resume-upload" type="file" accept=".txt" className="hidden" onChange={handleFileChange} ref={fileInputRef} />
             <Button asChild variant="outline" className='w-full sm:w-auto'>
                <Label htmlFor="resume-upload" className="flex items-center gap-2 cursor-pointer">
                    <Upload className="h-4 w-4" />
                    <span>{fileName || 'Upload Resume File'}</span>
                </Label>
              </Button>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="w-full sm:w-auto"
              onClick={handleImproveResume}
              disabled={isImproving || !resumeContent}
            >
              {isImproving ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <BrainCircuit className="mr-2 h-4 w-4" />
              )}
              Get AI Suggestions
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-3xl">
            <DialogHeader>
              <DialogTitle>AI Resume Suggestions</DialogTitle>
              <DialogDescription>
                Here are some AI-powered suggestions to improve your resume.
                Review and apply them in the editor above.
              </DialogDescription>
            </DialogHeader>
            {isImproving ? (
              <div className="flex items-center justify-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div
                className="prose prose-sm dark:prose-invert max-h-[60vh] overflow-y-auto rounded-md border bg-muted p-4"
                dangerouslySetInnerHTML={{ __html: suggestions.replace(/\n/g, '<br />') }}
              />
            )}
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default ImproveResume;
