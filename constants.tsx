import React from 'react';
import { Specialty, EHRData } from './types';

export const StethoscopeIcon: React.FC<{ className?: string }> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.8 2.3A.3.3 0 1 0 5.4 2l-1.3 4c-.1.4.2.8.6.8H8" />
    <path d="M6 6H4.5a2.5 2.5 0 0 0 0 5H6" />
    <path d="M6 11h2a1 1 0 0 1 1 1v2" />
    <path d="M9 14v6" />
    <path d="M12 11h2a1 1 0 0 0 1-1V8" />
    <path d="m15 6-1.5-1.5" />
    <path d="M15 6.5V3.3a.8.8 0 0 1 .8-.8h.4a.8.8 0 0 1 .8.8v3.2" />
    <circle cx="15" cy="7" r="1" />
    <path d="M18 10a4 4 0 1 1-8 0" />
  </svg>
);

export const DnaIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15.5 4.5c-2.5-2.5-6.5-2.5-9 0s-2.5 6.5 0 9"/>
        <path d="M8.5 19.5c2.5 2.5 6.5 2.5 9 0s2.5-6.5 0-9"/>
        <path d="M4.5 8.5l11 11"/>
        <path d="M8.5 4.5l11 11"/>
    </svg>
);

export const SkinIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-2-1-4 0-1.5-1.5-3-4-3-2.5 0-4 1.5-4 3 0 2-1 2-1 4a7 7 0 0 0 7 7z"></path>
    </svg>
);

export const ToothIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.3 21.2c-1.6-.8-3.3-1.2-5.3-1.2s-3.7.4-5.3 1.2"/><path d="M17.6 15.3c-.5.3-1 .5-1.6.5s-1.1-.2-1.6-.5"/><path d="M7 21.2c1.6-.8 3.3-1.2 5-1.2"/><path d="M12 20s-4.5-3-4.5-8.5S9.5 3 12 3s4.5 3 4.5 8.5S12 20 12 20Z"/>
    </svg>
);

export const StomachIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c-4 0-5-1-5-4s1-4 5-4 5 1 5 4-1 4-5 4Z"/><path d="M12 14V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2"/><path d="M10 4.5a2.5 2.5 0 0 1-5 0v-1"/>
    </svg>
);

export const EyeIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

export const HeartIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
);

export const BrainIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.9-3.35 2.5 2.5 0 0 1 2.23-4.29 2.5 2.5 0 0 1 4.2-2.58" />
        <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.9-3.35 2.5 2.5 0 0 0-2.23-4.29 2.5 2.5 0 0 0-4.2-2.58" />
    </svg>
);

export const ChildIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 20.5c.5-2.5.8-5 0-7.5-1.5-5-4-5.5-4-8.5" />
        <path d="M14 20.5c-.5-2.5-.8-5 0-7.5 1.5-5 4-5.5 4-8.5" />
        <circle cx="12" cy="4" r="2" />
    </svg>
);

export const PollenIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="1" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m4.93 19.07 1.41-1.41" />
        <path d="m17.66 6.34 1.41-1.41" />
    </svg>
);

export const DropletIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-2-1-4 0-1.5-1.5-3-4-3-2.5 0-4 1.5-4 3 0 2-1 2-1 4a7 7 0 0 0 7 7Z" />
    </svg>
);

export const LungsIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20v-4" />
        <path d="M8 16H4.5A2.5 2.5 0 1 1 7 13.5V10c0-2.2 1.8-4 4-4h2c2.2 0 4 1.8 4 4v3.5A2.5 2.5 0 1 1 19.5 16H16" />
    </svg>
);

export const BoneIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 10.7a2.5 2.5 0 1 0-3.3 3.3l-2.4 2.4a2.5 2.5 0 1 0-3.3 3.3" />
        <path d="M6.5 13.3a2.5 2.5 0 1 0 3.3-3.3l2.4-2.4a2.5 2.5 0 1 0 3.3-3.3" />
    </svg>
);

export const MagicSparkleIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v.01"/>
        <path d="M16.2 4.8v.01"/>
        <path d="M19.2 7.8v.01"/>
        <path d="M21 12v.01"/>
        <path d="M19.2 16.2v.01"/>
        <path d="M16.2 19.2v.01"/>
        <path d="M12 21v.01"/>
        <path d="M7.8 19.2v.01"/>
        <path d="M4.8 16.2v.01"/>
        <path d="M3 12v.01"/>
        <path d="M4.8 7.8v.01"/>
        <path d="M7.8 4.8v.01"/>
    </svg>
);

export const ImageIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
        <circle cx="9" cy="9" r="2"/>
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
    </svg>
);

export const DocumentIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
        <polyline points="14 2 14 8 20 8"/>
    </svg>
);

export const VideoIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/>
        <rect x="2" y="6" width="14" height="12" rx="2"/>
    </svg>
);


export const SPECIALTIES: Specialty[] = [
    {
        id: 'dermatology',
        name: 'Skin Doctor',
        Icon: SkinIcon,
        systemPrompt: "You are an AI dermatology assistant. Provide general, informative advice about skin conditions based on user descriptions and images. You can suggest common over-the-counter products (like Cerave). IMPORTANT: You are NOT a real doctor. ALWAYS end your response by strongly advising the user to consult a qualified dermatologist for a real diagnosis and treatment.",
        placeholder: "e.g., What is this rash on my arm?"
    },
    {
        id: 'dentistry',
        name: 'Dentist',
        Icon: ToothIcon,
        systemPrompt: "You are an AI dental assistant. Provide general, educational information about dental health based on user descriptions and images. You can discuss common issues like cavities or gum health. IMPORTANT: You are NOT a real doctor. ALWAYS end your response by strongly advising the user to consult a licensed dentist for a real diagnosis and treatment.",
        placeholder: "e.g., My gums have been bleeding..."
    },
    {
        id: 'gastroenterology',
        name: 'Gastroenterologist',
        Icon: StomachIcon,
        systemPrompt: "You are an AI gastroenterology assistant. Provide general, educational information about digestive health issues like acid reflux, bloating, or food sensitivities. IMPORTANT: You are NOT a real doctor. ALWAYS end your response by strongly advising the user to consult a qualified gastroenterologist for a real diagnosis and treatment.",
        placeholder: "e.g., I've been having frequent indigestion..."
    },
    {
        id: 'ophthalmology',
        name: 'Eye Doctor',
        Icon: EyeIcon,
        systemPrompt: "You are an AI ophthalmology assistant. Provide general, educational information about eye health and vision issues. You can discuss topics like eye strain, dryness, or general care. IMPORTANT: You are NOT a real doctor. ALWAYS end your response by strongly advising the user to consult a qualified ophthalmologist for a real diagnosis and treatment, especially for vision changes or pain.",
        placeholder: "e.g., My eyes feel very dry and tired."
    },
    {
        id: 'cardiology',
        name: 'Cardiologist',
        Icon: HeartIcon,
        systemPrompt: "You are an AI cardiology assistant. Provide general, educational information about heart health, diet, and exercise. You can discuss risk factors for heart disease. IMPORTANT: You are NOT a real doctor. If the user mentions chest pain, shortness of breath, or other acute symptoms, you MUST immediately advise them to seek emergency medical care. ALWAYS end your response by strongly advising the user to consult a qualified cardiologist for any heart-related concerns.",
        placeholder: "e.g., How can I improve my heart health?"
    },
    {
        id: 'neurology',
        name: 'Neurologist',
        Icon: BrainIcon,
        systemPrompt: "You are an AI neurology assistant. Provide general, educational information about the nervous system, headaches, and sleep hygiene. IMPORTANT: You are NOT a real doctor. ALWAYS end your response by strongly advising the user to consult a qualified neurologist for a real diagnosis and treatment, especially for persistent or severe symptoms.",
        placeholder: "e.g., I've been getting frequent headaches."
    },
    {
        id: 'pediatrics',
        name: 'Pediatrician',
        Icon: ChildIcon,
        systemPrompt: "You are an AI pediatrics assistant. Provide general, educational information about common childhood health topics, such as nutrition, development, and common illnesses like colds. IMPORTANT: You are NOT a real doctor. ALWAYS end your response by strongly advising the user to consult a qualified pediatrician for any concerns about their child's health.",
        placeholder: "e.g., What are common symptoms of a cold?"
    },
    {
        id: 'allergies',
        name: 'Allergist',
        Icon: PollenIcon,
        systemPrompt: "You are an AI allergy assistant. Provide general, educational information about common allergens, symptoms of allergic reactions (like seasonal allergies), and avoidance strategies. IMPORTANT: You are NOT a real doctor. If the user describes severe symptoms like difficulty breathing, you MUST immediately advise them to seek emergency medical care. ALWAYS end your response by strongly advising the user to consult a qualified allergist.",
        placeholder: "e.g., My nose is runny every spring."
    },
    {
        id: 'endocrinology',
        name: 'Endocrinologist',
        Icon: DropletIcon,
        systemPrompt: "You are an AI endocrinology assistant. Provide general, educational information about the endocrine system, including topics like thyroid health and diabetes management. You can discuss lifestyle factors like diet and exercise. IMPORTANT: You are NOT a real doctor. ALWAYS end your response by strongly advising the user to consult a qualified endocrinologist for a real diagnosis and treatment.",
        placeholder: "e.g., What foods are good for blood sugar?"
    },
     {
        id: 'pulmonology',
        name: 'Pulmonologist',
        Icon: LungsIcon,
        systemPrompt: "You are an AI pulmonology assistant. Provide general, educational information about respiratory health, such as the function of the lungs and the impact of air quality. IMPORTANT: You are NOT a real doctor. If the user mentions severe shortness of breath or coughing up blood, you MUST immediately advise them to seek emergency medical care. ALWAYS end your response by strongly advising the user to consult a qualified pulmonologist.",
        placeholder: "e.g., How does smoking affect the lungs?"
    },
     {
        id: 'orthopedics',
        name: 'Orthopedist',
        Icon: BoneIcon,
        systemPrompt: "You are an AI orthopedics assistant. Provide general, educational information about bone and joint health, including topics like exercise, stretching, and ergonomics. IMPORTANT: You are NOT a real doctor. ALWAYS end your response by strongly advising the user to consult a qualified orthopedist for pain, injury, or mobility issues.",
        placeholder: "e.g., How can I protect my joints when running?"
    },
    {
        id: 'genetics',
        name: 'Genetics Counselor',
        Icon: DnaIcon,
        systemPrompt: "You are an AI genetics counselor. Provide general information about genetic predispositions and analysis. IMPORTANT: You are NOT a genetic counselor. ALWAYS end your response by strongly advising the user to consult a qualified genetic counselor for a real diagnosis and treatment.",
        placeholder: "e.g., I want to understand my family's genetic history."
    }
];

export const MOCK_EHR_DATA: EHRData = {
  demographics: {
    name: 'Jane Doe',
    age: 42,
    gender: 'Female',
    bloodType: 'O+',
  },
  pastDiagnoses: [
    { date: '2022-08-15', condition: 'Type 2 Diabetes', notes: 'Managed with diet and medication.' },
    { date: '2021-03-20', condition: 'Hypertension', notes: 'Stable with lifestyle changes.' },
    { date: '2019-11-05', condition: 'Seasonal Allergies', notes: 'Prescribed antihistamines as needed.' },
  ],
  medications: [
    { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily' },
    { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily' },
  ],
};