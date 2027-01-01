import React from 'react';
import { IconX, IconLinkedIn } from '@/components/Icon';

function IconInstagram(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle
        cx="17.5"
        cy="6.5"
        r="1.2"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export const SOCIAL = [
  {
    key: 'x',
    label: 'VIKASANA Systems on X',
    href: 'https://x.com/vikasanasystems',
    Icon: IconX,
  },
  {
    key: 'linkedin',
    label: 'VIKASANA Systems on LinkedIn',
    href: 'https://www.linkedin.com/company/vikasana-systems/',
    Icon: IconLinkedIn,
  },
  {
    key: 'instagram',
    label: 'VIKASANA Systems on Instagram',
    href: 'https://www.instagram.com/vikasanasystems/',
    Icon: IconInstagram,
  },
];