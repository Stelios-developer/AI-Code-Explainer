'use client';

import { Code2 } from 'lucide-react';
import { Select } from '../shared/ui/select';
import type { Language } from '@/shared/types';

interface LanguageSelectorProps {
  value: Language;
  onChange: (lang: Language) => void;
}

const options: { value: Language; label: string }[] = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'jsx', label: 'React / JSX' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'c', label: 'C' },
  { value: 'cpp', label: 'C++' },
  { value: 'sql', label: 'SQL' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
];

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <Code2 className="h-4 w-4 text-gray-400" />
      <Select
        options={options}
        value={value}
        onChange={(v) => onChange(v as Language)}
        className="w-[160px]"
      />
    </div>
  );
}
