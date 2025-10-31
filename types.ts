import React from 'react';

export enum View {
  CONSULTATION = 'CONSULTATION',
  RESEARCH_HUB = 'RESEARCH_HUB',
}

export enum MessageAuthor {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system',
}

export interface Message {
  author: MessageAuthor;
  content: string;
  attachment?: {
    url: string;
    type: string;
    name: string;
  };
}

export interface Specialty {
  id: string;
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
  systemPrompt: string;
  placeholder: string;
}

export interface Demographics {
  name: string;
  age: number;
  gender: string;
  bloodType: string;
}

export interface Diagnosis {
  date: string;
  condition: string;
  notes: string;
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
}

export interface EHRData {
  demographics: Demographics;
  pastDiagnoses: Diagnosis[];
  medications: Medication[];
}