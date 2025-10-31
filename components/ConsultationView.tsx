import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Message, MessageAuthor, Specialty, EHRData } from '../types';
import { fileToGenerativePart } from '../utils/fileUtils';
import { SPECIALTIES, MagicSparkleIcon, MOCK_EHR_DATA, ImageIcon, DocumentIcon, VideoIcon } from '../constants';

const API_KEY = process.env.API_KEY;

// SpeechRecognition API interface
interface SpeechRecognition extends EventTarget {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    start(): void;
    stop(): void;
    onresult: (event: any) => void;
    onerror: (event: any) => void;
    onend: () => void;
}

declare global {
    interface Window {
        SpeechRecognition: { new (): SpeechRecognition };
        webkitSpeechRecognition: { new (): SpeechRecognition };
    }
}

// UI Components
const MessageBubble: React.FC<{ message: Message }> = ({ message }) => {
    const isUser = message.author === MessageAuthor.USER;
    if (message.author === MessageAuthor.SYSTEM) {
        return (
             <div className="flex justify-center my-2">
                <div className="max-w-xl p-3 text-center text-xs text-cyan-200 bg-cyan-900/50 border border-cyan-500/30 rounded-lg">
                    {message.content}
                </div>
            </div>
        )
    }

    const isImage = message.attachment?.type.startsWith('image/');

    return (
        <div className={`flex items-start gap-3 my-4 animate-fade-in ${isUser ? 'justify-end' : ''}`}>
            <div className={`max-w-xl p-4 rounded-2xl glass-panel shadow-lg ${isUser ? 'bg-[rgba(0,246,255,0.1)] border-[var(--glow-cyan)] rounded-br-none' : 'bg-[rgba(255,0,193,0.1)] border-[var(--glow-magenta)] rounded-bl-none'}`}>
                {message.attachment && (
                    <div className="mb-2">
                        {isImage ? (
                             <img src={message.attachment.url} alt="uploaded content" className="rounded-lg max-w-xs border border-[var(--glass-border)]" />
                        ) : (
                             <a href={message.attachment.url} target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg bg-black/30 border border-[var(--glass-border)] flex items-center gap-3 hover:border-[var(--glow-cyan)] transition-colors">
                                <DocumentIcon className="w-8 h-8 text-glow-cyan flex-shrink-0" />
                                <span className="text-sm font-medium truncate">{message.attachment.name}</span>
                            </a>
                        )}
                    </div>
                )}
                <div className="prose prose-sm prose-invert max-w-none text-text-primary" dangerouslySetInnerHTML={{ __html: message.content.replace(/\n/g, '<br />') }} />
            </div>
        </div>
    );
};

const FilePreview: React.FC<{ file: File; onRemove: () => void }> = ({ file, onRemove }) => {
    const isImage = file.type.startsWith('image/');
    return (
        <div className="relative p-2 glass-panel rounded-lg group">
            {isImage ? (
                 <img src={URL.createObjectURL(file)} alt={file.name} className="h-16 w-16 object-cover rounded" />
            ) : (
                <div className="h-16 w-32 flex flex-col items-center justify-center rounded bg-black/30 p-2 text-center">
                   <DocumentIcon className="w-8 h-8 text-glow-cyan" />
                   <p className="text-xs truncate w-full mt-1">{file.name}</p>
                </div>
            )}
            <button onClick={onRemove} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-6 w-6 flex items-center justify-center text-sm transform scale-0 group-hover:scale-100 transition-transform duration-200">&times;</button>
        </div>
    );
};


const EhrPanel: React.FC<{ ehrData: EHRData; onClose: () => void }> = ({ ehrData, onClose }) => (
    <div className="w-80 glass-panel m-4 my-0 rounded-2xl p-4 flex flex-col futuristic-frame overflow-y-auto">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-[var(--glass-border)]">
            <h3 className="text-lg font-orbitron text-glow-magenta">Patient Record</h3>
            <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10">&times;</button>
        </div>
        <div className="space-y-4 text-sm">
            <div>
                <h4 className="font-bold text-text-secondary">Demographics</h4>
                <p><strong>Name:</strong> {ehrData.demographics.name}</p>
                <p><strong>Age:</strong> {ehrData.demographics.age}</p>
                <p><strong>Gender:</strong> {ehrData.demographics.gender}</p>
                <p><strong>Blood Type:</strong> {ehrData.demographics.bloodType}</p>
            </div>
             <div>
                <h4 className="font-bold text-text-secondary">Past Diagnoses</h4>
                <ul className="list-disc list-inside">
                    {ehrData.pastDiagnoses.map(d => <li key={d.condition}>{d.condition} ({d.date})</li>)}
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-text-secondary">Medications</h4>
                 <ul className="list-disc list-inside">
                    {ehrData.medications.map(m => <li key={m.name}>{m.name} ({m.dosage})</li>)}
                </ul>
            </div>
        </div>
    </div>
);


const ChatView: React.FC<{ specialty: Specialty; onBack: () => void; onStartVideo: () => void; }> = ({ specialty, onBack, onStartVideo }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [attachedFile, setAttachedFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isListening, setIsListening] = useState(false);
    const [ehrData, setEhrData] = useState<EHRData | null>(null);
    const [isEhrVisible, setIsEhrVisible] = useState(false);
    
    const fileInputRef = useRef<HTMLInputElement>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<SpeechRecognition | null>(null);

    useEffect(() => {
        setMessages([
            { author: MessageAuthor.MODEL, content: `Initializing connection to AI ${specialty.name}... Stand by. \n\n<span class="text-xs text-text-secondary">Reminder: This is a futuristic simulation. Always consult a real medical professional for health advice.</span>` }
        ]);
        setInput('');
        setAttachedFile(null);
        setError(null);
        setEhrData(null);
        setIsEhrVisible(false);
    }, [specialty]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognitionAPI) {
            recognitionRef.current = new SpeechRecognitionAPI();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;
            recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onresult = (event) => {
                let interimTranscript = '';
                let finalTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }
                setInput(prev => prev + finalTranscript);
            };
            recognitionRef.current.onerror = (event) => {
                console.error('Speech recognition error', event.error);
                setError(`Speech recognition error: ${event.error}`);
                setIsListening(false);
            };
             recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        } else {
            console.warn('Speech Recognition API not supported in this browser.');
        }

        return () => {
             recognitionRef.current?.stop();
        };

    }, []);

    const handleListen = () => {
        if (!recognitionRef.current) return;
        
        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    const handleFetchEhr = () => {
        setEhrData(MOCK_EHR_DATA);
        setIsEhrVisible(true);
        setMessages(prev => [...prev, { author: MessageAuthor.SYSTEM, content: `Patient record for ${MOCK_EHR_DATA.demographics.name} loaded and added to AI context.` }]);
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setAttachedFile(file);
        }
    };
    
    const handleAttachClick = (accept: string) => {
        if (fileInputRef.current) {
            fileInputRef.current.accept = accept;
            fileInputRef.current.click();
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if ((!input && !attachedFile) || loading) return;

        if (isListening) {
            recognitionRef.current?.stop();
            setIsListening(false);
        }

        setLoading(true);
        setError(null);

        const userMessage: Message = {
            author: MessageAuthor.USER,
            content: input,
            ...(attachedFile && { 
                attachment: {
                    url: URL.createObjectURL(attachedFile),
                    type: attachedFile.type,
                    name: attachedFile.name,
                }
            })
        };
        setMessages(prev => [...prev, userMessage]);
        
        const currentInput = input;
        const currentAttachedFile = attachedFile;
        setInput('');
        setAttachedFile(null);

        try {
            if (!API_KEY) throw new Error("API key is not configured.");
            const ai = new GoogleGenAI({ apiKey: API_KEY });

            let fullInput = currentInput;
            if (ehrData) {
                const ehrContext = `--- PATIENT EHR SUMMARY ---\n` +
                    `Name: ${ehrData.demographics.name}, Age: ${ehrData.demographics.age}\n` +
                    `Past Diagnoses: ${ehrData.pastDiagnoses.map(d => d.condition).join(', ')}\n` +
                    `Medications: ${ehrData.medications.map(m => m.name).join(', ')}\n` +
                    `--- END SUMMARY ---\n\n The user's query is: `;
                fullInput = ehrContext + currentInput;
            }

            const parts: any[] = [];
            if (currentAttachedFile) {
                const filePart = await fileToGenerativePart(currentAttachedFile);
                parts.push(filePart);
            }
            if (currentInput) {
                parts.push({ text: fullInput });
            }
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: { parts },
                config: {
                    systemInstruction: specialty.systemPrompt
                }
            });

            const text = response.text;
            setMessages(prev => [...prev, { author: MessageAuthor.MODEL, content: text }]);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(errorMessage);
            setMessages(prev => [...prev, { author: MessageAuthor.SYSTEM, content: `Connection Error: ${errorMessage}` }]);
        } finally {
            setLoading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };
    
    return (
        <div className="flex h-full">
            <div className="flex flex-col flex-1 h-full p-4 md:p-6">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-[var(--glass-border)]">
                    <div className="flex items-center">
                        <button onClick={onBack} className="mr-4 p-2 rounded-full glass-panel hover:border-[var(--glow-cyan)]">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
                        </button>
                        <h2 className="text-2xl font-bold font-orbitron text-glow-cyan">AI {specialty.name}</h2>
                    </div>
                    <div className="flex items-center gap-2">
                        {ehrData ? (
                            <button onClick={() => setIsEhrVisible(!isEhrVisible)} className="btn-futuristic !px-4 !py-2 text-sm">
                                {isEhrVisible ? 'Hide' : 'View'} EHR
                            </button>
                        ) : (
                            <button onClick={handleFetchEhr} className="btn-futuristic !px-4 !py-2 text-sm">
                                Load Patient Record
                            </button>
                        )}
                        <button onClick={onStartVideo} className="btn-futuristic !p-2 text-sm" title="Start Video Call">
                            <VideoIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                    {messages.map((msg, index) => <MessageBubble key={index} message={msg} />)}
                    {loading && <MessageBubble message={{ author: MessageAuthor.MODEL, content: '<span class="animate-pulse">Analyzing data stream...</span>' }} />}
                    <div ref={messagesEndRef} />
                </div>
                {error && <div className="text-red-400 p-2 text-center text-sm">{error}</div>}
                <div className="mt-4 pt-4 border-t border-[var(--glass-border)]">
                     {attachedFile && (
                        <div className="mb-3">
                            <FilePreview file={attachedFile} onRemove={() => setAttachedFile(null)} />
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="flex items-center gap-3">
                        <button type="button" onClick={() => handleAttachClick('image/*')} className="p-3 rounded-full glass-panel hover:border-[var(--glow-cyan)] transition-colors" title="Attach Image" disabled={loading}>
                           <ImageIcon className="w-6 h-6" />
                        </button>
                        <button type="button" onClick={() => handleAttachClick('image/*,application/pdf')} className="p-3 rounded-full glass-panel hover:border-[var(--glow-cyan)] transition-colors" title="Attach Lab Result" disabled={loading}>
                            <DocumentIcon className="w-6 h-6" />
                        </button>
                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" disabled={loading} />

                        <div className="flex-1 relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={specialty.placeholder}
                                className="w-full p-3 pr-24 rounded-full input-futuristic"
                                disabled={loading}
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                                <button type="button" onClick={handleListen} className={`p-2 rounded-full transition-all duration-300 ${isListening ? 'bg-red-500/50 border border-red-400 animate-pulse' : 'glass-panel hover:border-[var(--glow-cyan)]'}`} title="Use Microphone" disabled={!recognitionRef.current}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="btn-magic-sparkle" disabled={loading || (!input && !attachedFile)} title="Send to AI">
                            <MagicSparkleIcon />
                        </button>
                    </form>
                </div>
            </div>
            {ehrData && isEhrVisible && <EhrPanel ehrData={ehrData} onClose={() => setIsEhrVisible(false)} />}
        </div>
    )
}

const SpecialtyCard: React.FC<{ specialty: Specialty; onSelect: () => void }> = ({ specialty, onSelect }) => (
    <button
        onClick={onSelect}
        className="flex flex-col items-center justify-center text-center p-6 glass-panel rounded-2xl card-3d futuristic-frame"
        style={{ perspective: '1000px' }}
    >
        <specialty.Icon className="w-16 h-16 mb-4 text-glow-cyan drop-shadow-[0_0_8px_var(--glow-cyan)]" />
        <h3 className="text-lg font-bold font-orbitron">{specialty.name}</h3>
    </button>
);

const VideoView: React.FC<{ specialty: Specialty; onEndCall: () => void }> = ({ specialty, onEndCall }) => {
    const userVideoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    useEffect(() => {
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                streamRef.current = stream;
                if (userVideoRef.current) {
                    userVideoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Error accessing media devices.", err);
                alert("Could not access camera/microphone. Please check permissions.");
                onEndCall();
            }
        };

        startCamera();

        return () => {
            if (streamRef.current) {
                streamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, [onEndCall]);
    
    return (
        <div className="w-full h-full flex flex-col p-4 relative">
             <div className="absolute top-4 left-4 z-20">
                <h2 className="text-2xl font-bold font-orbitron text-glow-cyan">Live with AI {specialty.name}</h2>
                <p className="text-sm text-red-400 animate-pulse font-bold">● LIVE</p>
             </div>
            <div className="flex-1 relative glass-panel rounded-2xl futuristic-frame overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-black/50">
                    <svg width="50%" height="50%" viewBox="0 0 200 100" className="opacity-50">
                        <defs>
                            <filter id="aiGlow"><feGaussianBlur stdDeviation="2.5" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                        </defs>
                        <path d="M 10 50 Q 50 10, 100 50 T 190 50" stroke="var(--glow-cyan)" fill="none" strokeWidth="2" filter="url(#aiGlow)">
                           <animate attributeName="d" values="M 10 50 Q 50 10, 100 50 T 190 50; M 10 50 Q 50 90, 100 50 T 190 50; M 10 50 Q 50 10, 100 50 T 190 50" dur="4s" repeatCount="indefinite" />
                        </path>
                        <circle cx="100" cy="50" r="10" fill="var(--glow-magenta)" filter="url(#aiGlow)"/>
                    </svg>
                    <p className="absolute bottom-4 text-lg font-orbitron text-glow-magenta">AI DOCTOR - ONLINE</p>
                </div>

                <video ref={userVideoRef} autoPlay muted className="absolute bottom-6 right-6 w-1/4 max-w-[250px] rounded-lg border-2 border-[var(--glow-cyan)] shadow-2xl transform scale-x-[-1]"></video>
            </div>
            <div className="flex justify-center mt-4">
                 <button onClick={onEndCall} className="btn-futuristic !bg-red-500/50 !border-red-400 hover:!bg-red-500 hover:!border-red-400 text-white">
                    End Call
                </button>
            </div>
        </div>
    );
};

export const ConsultationView: React.FC = () => {
    const [mode, setMode] = useState<'select' | 'chat' | 'video'>('select');
    const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty | null>(null);

    const handleSelectSpecialty = (spec: Specialty) => {
        setSelectedSpecialty(spec);
        setMode('chat');
    };
    
    const handleBackToSelect = () => {
        setSelectedSpecialty(null);
        setMode('select');
    };

    const handleStartVideo = () => {
        if (selectedSpecialty) {
            setMode('video');
        }
    };
    
    const handleEndVideo = () => {
        setMode('chat');
    };

    const renderContent = () => {
        switch (mode) {
            case 'video':
                if (selectedSpecialty) {
                     return <VideoView specialty={selectedSpecialty} onEndCall={handleEndVideo} />;
                }
                // Fallback to chat if no specialty
                setMode('chat');
                return null;
            case 'chat':
                 if (selectedSpecialty) {
                    return <ChatView specialty={selectedSpecialty} onBack={handleBackToSelect} onStartVideo={handleStartVideo} />;
                }
                 // Fallback to select if no specialty
                setMode('select');
                return null;
            case 'select':
            default:
                 return (
                    <div className="flex flex-col items-center justify-center h-full p-4 md:p-8">
                        <h2 className="text-4xl font-bold font-orbitron mb-2 text-glow-cyan">Choose a Specialist</h2>
                        <p className="text-text-secondary mb-10 max-w-lg text-center">
                            Select a neural interface to begin your AI-powered consultation. Each specialist node is calibrated for its designated field.
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                            {SPECIALTIES.map(spec => (
                                <SpecialtyCard key={spec.id} specialty={spec} onSelect={() => handleSelectSpecialty(spec)} />
                            ))}
                        </div>
                    </div>
                );
        }
    };

    return <div className="h-full w-full">{renderContent()}</div>;
};