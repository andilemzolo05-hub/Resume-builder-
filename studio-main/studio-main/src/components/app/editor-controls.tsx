'use client';

import React, { type FC } from 'react';
import {
  BrainCircuit,
  Loader2,
  Palette,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const EditorControls: FC<{
  activeTemplate: string;
  setActiveTemplate: (val: string) => void;
  onOptimize: () => void;
  isOptimizing: boolean;
  optimizedContent: string;
}> = ({ activeTemplate, setActiveTemplate, onOptimize, isOptimizing, optimizedContent }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">Resume Controls</CardTitle>
        <CardDescription>Select a template and use AI to improve your content.</CardDescription>
      </CardHeader>
      <CardContent className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="template-select" className="flex items-center gap-2"><Palette/> Template</Label>
          <Select value={activeTemplate} onValueChange={setActiveTemplate}>
            <SelectTrigger id="template-select">
              <SelectValue placeholder="Choose a template" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="modern">Modern</SelectItem>
              <SelectItem value="classic">Classic</SelectItem>
              <SelectItem value="creative">Creative</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label className="flex items-center gap-2"><BrainCircuit/> AI Tools</Label>
           <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full" onClick={onOptimize}>
                <Sparkles className="mr-2 h-4 w-4" />
                Optimize Keywords
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>AI Keyword Optimization</DialogTitle>
                <DialogDescription>
                  Here is an optimized version of your resume content. Review and copy over the parts you like.
                </DialogDescription>
              </DialogHeader>
              {isOptimizing ? (
                <div className="flex items-center justify-center h-64">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <Textarea
                  readOnly
                  value={optimizedContent}
                  className="h-64 mt-4 bg-muted"
                  aria-label="Optimized resume content"
                />
              )}
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
};

export default EditorControls;
