import * as React from 'react';

export const AppLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="m10.5 16.5-1-1" />
    <path d="m13.5 13.5-1 1" />
    <path d="M13.5 16.5a2.12 2.12 0 1 1-3-3" />
    <path d="M10.5 13.5a2.12 2.12 0 1 0 3 3" />
  </svg>
);
