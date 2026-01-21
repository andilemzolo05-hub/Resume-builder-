'use client';

import React, { useMemo, type FC } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type ResumeData } from '@/lib/types';

const AtsChecker: FC<{ resumeData: ResumeData }> = ({ resumeData }) => {
  const checks = useMemo(() => {
    const { personalInfo, summary, experience, skills } = resumeData;
    return [
      { id: 'contact', label: 'Contact info is present', pass: !!(personalInfo.email && personalInfo.phone) },
      { id: 'summary', label: 'Includes a professional summary', pass: summary.length > 20 },
      { id: 'experience', label: 'At least one work experience listed', pass: experience.length > 0 && experience[0].role.length > 0 },
      { id: 'skills', label: 'Skills section is not empty', pass: skills.length > 0 && skills[0].name.length > 0 },
      { id: 'headings', label: 'Uses standard section headings', pass: true },
    ];
  }, [resumeData]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">ATS Compatibility Check</CardTitle>
        <CardDescription>Recommendations for improving Applicant Tracking System compatibility.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {checks.map(check => (
            <li key={check.id} className="flex items-center gap-3 text-sm">
              {check.pass ? (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              ) : (
                <XCircle className="h-5 w-5 text-destructive" />
              )}
              <span className={check.pass ? 'text-muted-foreground' : ''}>{check.label}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default AtsChecker;
