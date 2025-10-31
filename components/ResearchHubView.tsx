import React, { useState, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { fileToGenerativePart } from '../utils/fileUtils';

const API_KEY = process.env.API_KEY;

// FIX: Made uri and title optional to match the type from @google/genai
interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}

// Reusable UI Components for the Hub
const ResearchCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="glass-panel p-6 rounded-2xl shadow-lg flex flex-col h-full card-3d futuristic-frame" style={{ perspective: '1000px' }}>
    <h3 className="text-xl font-bold font-orbitron mb-4 text-glow-cyan">{title}</h3>
    {children}
  </div>
);

const ResultDisplay: React.FC<{ result: string | null; loading: boolean; error: string | null; defaultText: string }> = ({ result, loading, error, defaultText }) => (
    <div className="flex-1 mt-4 overflow-y-auto p-4 bg-black/30 rounded-lg min-h-[200px] border border-[var(--glass-border)]">
        {loading && <div className="flex items-center justify-center h-full text-text-secondary animate-pulse">Processing...</div>}
        {error && <div className="text-red-400 p-2 text-center">{error}</div>}
        {result && !loading && (
            <div className="prose prose-sm prose-invert max-w-none text-text-primary" dangerouslySetInnerHTML={{ __html: result.replace(/\n/g, '<br />') }} />
        )}
        {!result && !loading && !error && (
            <div className="flex items-center justify-center h-full text-text-secondary">
                <p>{defaultText}</p>
            </div>
        )}
    </div>
);


const AR_VR_MODELS: { [key: string]: { name: string; description: string; svg: string } } = {
    p53_protein: {
        name: 'Protein Folding: P53',
        description: 'Visualizing the tertiary structure of the P53 tumor suppressor protein. Highlighting potential binding sites for targeted drug therapy.',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
                <path d="M 20,50 C 20,80 80,20 80,50 S 20,20 20,50" stroke="var(--glow-cyan)" fill="transparent" stroke-width="2" class="hologram-path" filter="url(#glow)"/>
                <circle cx="50" cy="50" r="10" fill="var(--glow-magenta)" class="hologram-core" filter="url(#glow)"/>
              </svg>`
    },
    mitosis: {
        name: 'Cellular Mitosis',
        description: 'Simulating the process of cell division in real-time. Chromosomes are currently aligning at the metaphase plate.',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                 <defs><filter id="glow"><feGaussianBlur stdDeviation="2.5" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
                 <ellipse cx="50" cy="50" rx="45" ry="30" stroke="var(--glow-cyan)" fill="rgba(0, 246, 255, 0.1)" stroke-width="1" filter="url(#glow)"/>
                 <path d="M 30 45 C 40 40, 60 60, 70 55" stroke="var(--glow-magenta)" fill="transparent" stroke-width="2" class="hologram-path" />
                 <path d="M 35 55 C 45 60, 65 40, 75 45" stroke="var(--glow-magenta)" fill="transparent" stroke-width="2" class="hologram-path" />
              </svg>`
    },
    synapse: {
        name: 'Neural Synapse Firing',
        description: 'Rendering neurotransmitter release across a synaptic cleft. Tracking dopamine vesicle transport and reuptake.',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <defs><filter id="glow"><feGaussianBlur stdDeviation="2.5" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
                <path d="M 10 40 C 30 20, 40 60, 50 50" stroke="var(--glow-cyan)" fill="transparent" stroke-width="2" filter="url(#glow)"/>
                <path d="M 90 60 C 70 80, 60 40, 50 50" stroke="var(--glow-cyan)" fill="transparent" stroke-width="2" filter="url(#glow)"/>
                <circle cx="52" cy="50" r="2" fill="var(--glow-magenta)" class="hologram-core"><animate attributeName="cx" from="52" to="48" dur="0.5s" repeatCount="indefinite" /></circle>
             </svg>`
    }
};


export const ResearchHubView: React.FC = () => {
    // State for Evidence-Based Search
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResult, setSearchResult] = useState<string | null>(null);
    const [sources, setSources] = useState<GroundingChunk[]>([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState<string | null>(null);

    // State for DNA Analysis
    const [dnaSequence, setDnaSequence] = useState('');
    const [dnaGoal, setDnaGoal] = useState('');
    const [dnaResult, setDnaResult] = useState<string | null>(null);
    const [dnaLoading, setDnaLoading] = useState(false);
    const [dnaError, setDnaError] = useState<string | null>(null);

    // State for Clinical Trial Simulator
    const [trialDrug, setTrialDrug] = useState('');
    const [trialCondition, setTrialCondition] = useState('');
    const [trialParticipants, setTrialParticipants] = useState('500');
    const [trialResult, setTrialResult] = useState<string | null>(null);
    const [trialLoading, setTrialLoading] = useState(false);
    const [trialError, setTrialError] = useState<string | null>(null);
    
    // State for Lab Test Analysis
    const [labFile, setLabFile] = useState<File | null>(null);
    const [labInstructions, setLabInstructions] = useState('');
    const [labResult, setLabResult] = useState<string | null>(null);
    const [labLoading, setLabLoading] = useState(false);
    const [labError, setLabError] = useState<string | null>(null);
    const labFileInputRef = useRef<HTMLInputElement>(null);

    // State for AR/VR Visualization
    const [arVrDataset, setArVrDataset] = useState('p53_protein');
    const [arVrActive, setArVrActive] = useState(false);
    const [arVrLoading, setArVrLoading] = useState(false);
    const [arVrStatusLog, setArVrStatusLog] = useState<string[]>([]);


    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery || searchLoading) return;
        setSearchLoading(true);
        setSearchError(null);
        setSearchResult(null);
        setSources([]);

        try {
            if (!API_KEY) throw new Error("API key is not configured.");
            const ai = new GoogleGenAI({ apiKey: API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `You are a medical research assistant. Provide a clear, concise, and evidence-based answer to the following query. Use the provided search results to formulate your response. Query: "${searchQuery}"`,
                config: { tools: [{ googleSearch: {} }] },
            });

            let responseText = response.text;
            const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
            if (groundingChunks) {
                // FIX: Filter for sources that have a web uri, and handle cases where title might be missing.
                const webSources = groundingChunks.filter((chunk: any) => chunk.web && chunk.web.uri);
                if (webSources.length > 0) {
                    setSources(webSources);
                    const sourcesList = webSources.map((source: any, index: number) => `${index + 1}. <a href="${source.web.uri}" target="_blank" class="text-sky-400 hover:underline">${source.web.title || source.web.uri}</a>`).join('\n');
                    responseText += `\n\n<strong class="text-glow-cyan">Sources:</strong>\n${sourcesList}`;
                }
            }
             setSearchResult(responseText);
        } catch (err) {
            console.error(err);
            setSearchError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setSearchLoading(false);
        }
    };
    
    const handleDnaAnalysis = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!dnaSequence || !dnaGoal || dnaLoading) return;
        setDnaLoading(true);
        setDnaError(null);
        setDnaResult(null);
        try {
            if (!API_KEY) throw new Error("API key is not configured.");
            const ai = new GoogleGenAI({ apiKey: API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `You are a leading-edge bioinformatics AI assistant. The user has provided a mock DNA sequence and a research goal. Perform a simulated analysis. Identify any fictional mutations of interest, explain their potential (fictional) biological significance in relation to the goal, and suggest next steps for research. Format your response clearly with markdown. This is a simulation for a futuristic research tool. \n\nDNA Sequence: "${dnaSequence}"\n\nResearch Goal: "${dnaGoal}"`,
            });
            setDnaResult(response.text);
        } catch (err) {
            console.error(err);
            setDnaError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setDnaLoading(false);
        }
    };
    
    const handleTrialSimulation = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!trialDrug || !trialCondition || trialLoading) return;
        setTrialLoading(true);
        setTrialError(null);
        setTrialResult(null);
        try {
            if (!API_KEY) throw new Error("API key is not configured.");
            const ai = new GoogleGenAI({ apiKey: API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `You are an AI clinical trial data simulator. The user wants to simulate a Phase II clinical trial for a fictional drug. Based on the provided details, generate a plausible, comprehensive summary report. The report must include the following sections in markdown: \n- **Trial Overview**: (Design, Objectives) \n- **Methodology**: (Participant criteria, Procedure) \n- **Efficacy Results**: (Primary and secondary endpoints, with fictional data) \n- **Safety & Tolerability**: (Adverse events summary) \n- **Conclusion & Next Steps**. \n\nThis is a simulation for a futuristic research tool.\n\nFictional Drug: "${trialDrug}"\nTarget Condition: "${trialCondition}"\nNumber of Participants: ${trialParticipants}`
            });
            setTrialResult(response.text);
        } catch (err) {
            console.error(err);
            setTrialError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setTrialLoading(false);
        }
    };

    const handleLabAnalysis = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!labFile || !labInstructions || labLoading) return;
        setLabLoading(true);
        setLabError(null);
        setLabResult(null);

        try {
            if (!API_KEY) throw new Error("API key is not configured.");
            const ai = new GoogleGenAI({ apiKey: API_KEY });
            
            const filePart = await fileToGenerativePart(labFile);
            const textPart = { text: `You are a futuristic AI medical analyst. The user has uploaded a lab test result and provided instructions. Provide a detailed, simulated analysis based on the document and the user's request. This is for a fictional research tool. \n\nUser Instructions: "${labInstructions}"` };

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: { parts: [filePart, textPart] },
            });

            setLabResult(response.text);
        } catch (err) {
            console.error(err);
            setLabError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setLabLoading(false);
        }
    };

    const handleArVrLaunch = (e: React.FormEvent) => {
        e.preventDefault();
        setArVrLoading(true);
        setArVrActive(false);
        setArVrStatusLog(['Initializing holographic render engine...']);
        setTimeout(() => {
            setArVrLoading(false);
            setArVrActive(true);
            setArVrStatusLog(prev => [...prev, `Engine online. Rendering model: ${AR_VR_MODELS[arVrDataset].name}`]);
        }, 2500);
    };
    
    const handleArVrControlClick = (action: string) => {
        const timestamp = new Date().toLocaleTimeString();
        setArVrStatusLog(prev => [`[${timestamp}] Command: ${action}`, ...prev]);
    };


    return (
        <div className="p-4 md:p-8 h-full flex flex-col overflow-y-auto">
            <h2 className="text-4xl font-bold font-orbitron mb-2 text-glow-cyan">Research Hub</h2>
            <p className="text-text-secondary mb-8">
                An advanced suite of AI-powered tools for simulated medical research, analysis, and discovery.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Evidence-Based Search Tool */}
                <ResearchCard title="Evidence-Based Search">
                    <form onSubmit={handleSearch} className="flex flex-col flex-1">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="e.g., Latest treatments for T2 diabetes"
                            className="w-full p-3 rounded-lg input-futuristic"
                            disabled={searchLoading}
                        />
                         <ResultDisplay result={searchResult} loading={searchLoading} error={searchError} defaultText="Enter a query for a web-grounded answer." />
                        <button type="submit" className="mt-4 p-3 rounded-lg btn-futuristic w-full" disabled={searchLoading || !searchQuery}>
                            {searchLoading ? 'Searching...' : 'Search'}
                        </button>
                    </form>
                </ResearchCard>

                {/* DNA Sequence Analysis Tool */}
                <ResearchCard title="DNA Sequence Analysis">
                     <form onSubmit={handleDnaAnalysis} className="flex flex-col flex-1">
                        <textarea
                            value={dnaSequence}
                            onChange={(e) => setDnaSequence(e.target.value)}
                            placeholder="Enter mock DNA sequence (e.g., ATCG...)"
                            className="w-full p-3 text-xs font-mono rounded-lg textarea-futuristic"
                            rows={3}
                            disabled={dnaLoading}
                        />
                        <input
                            type="text"
                            value={dnaGoal}
                            onChange={(e) => setDnaGoal(e.target.value)}
                            placeholder="Research Goal (e.g., Find cancer markers)"
                            className="w-full mt-2 p-3 rounded-lg input-futuristic"
                            disabled={dnaLoading}
                        />
                        <ResultDisplay result={dnaResult} loading={dnaLoading} error={dnaError} defaultText="Results of the DNA analysis will appear here." />
                        <button type="submit" className="mt-4 p-3 rounded-lg btn-futuristic w-full" disabled={dnaLoading || !dnaSequence || !dnaGoal}>
                            {dnaLoading ? 'Analyzing...' : 'Run Analysis'}
                        </button>
                    </form>
                </ResearchCard>
                
                {/* Clinical Trial Simulator */}
                <ResearchCard title="Clinical Trial Simulator">
                    <form onSubmit={handleTrialSimulation} className="flex flex-col flex-1">
                         <input
                            type="text"
                            value={trialDrug}
                            onChange={(e) => setTrialDrug(e.target.value)}
                            placeholder="Fictional Drug Name (e.g., 'CogniBoost')"
                            className="w-full p-3 rounded-lg input-futuristic"
                            disabled={trialLoading}
                        />
                        <input
                            type="text"
                            value={trialCondition}
                            onChange={(e) => setTrialCondition(e.target.value)}
                            placeholder="Target Condition (e.g., 'Alzheimer's')"
                            className="w-full mt-2 p-3 rounded-lg input-futuristic"
                            disabled={trialLoading}
                        />
                        <div className="mt-2">
                             <label className="text-sm text-text-secondary">Participants: <span className="text-glow-cyan font-orbitron">{trialParticipants}</span></label>
                             <input
                                type="range"
                                min="50"
                                max="2000"
                                step="50"
                                value={trialParticipants}
                                onChange={(e) => setTrialParticipants(e.target.value)}
                                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer range-futuristic"
                                disabled={trialLoading}
                            />
                        </div>
                        <ResultDisplay result={trialResult} loading={trialLoading} error={trialError} defaultText="Simulated trial report will be generated here." />
                        <button type="submit" className="mt-4 p-3 rounded-lg btn-futuristic w-full" disabled={trialLoading || !trialDrug || !trialCondition}>
                            {trialLoading ? 'Simulating...' : 'Run Simulation'}
                        </button>
                    </form>
                </ResearchCard>

                {/* Lab Test Analysis Tool */}
                <ResearchCard title="Lab Test Analysis">
                    <form onSubmit={handleLabAnalysis} className="flex flex-col flex-1">
                        <button
                            type="button"
                            onClick={() => labFileInputRef.current?.click()}
                            className="w-full p-3 mb-2 text-sm text-left rounded-lg btn-futuristic"
                            disabled={labLoading}
                        >
                            <span className="truncate">{labFile ? `File: ${labFile.name}` : 'Upload Lab Result (PDF/Image)'}</span>
                        </button>
                        <input
                            type="file"
                            ref={labFileInputRef}
                            onChange={(e) => setLabFile(e.target.files?.[0] || null)}
                            accept="image/*,application/pdf"
                            className="hidden"
                            disabled={labLoading}
                        />
                        <textarea
                            value={labInstructions}
                            onChange={(e) => setLabInstructions(e.target.value)}
                            placeholder="e.g., Analyze my blood test results for anomalies"
                            className="w-full p-3 rounded-lg textarea-futuristic"
                            rows={3}
                            disabled={labLoading}
                        />
                        <ResultDisplay result={labResult} loading={labLoading} error={labError} defaultText="AI analysis of the uploaded lab results will appear here." />
                        <button type="submit" className="mt-4 p-3 rounded-lg btn-futuristic w-full" disabled={labLoading || !labFile || !labInstructions}>
                            {labLoading ? 'Analyzing...' : 'Analyze Results'}
                        </button>
                    </form>
                </ResearchCard>

                {/* AR/VR Data Visualization Tool */}
                <ResearchCard title="AR/VR Data Visualization">
                    <form onSubmit={handleArVrLaunch} className="flex flex-col flex-1">
                        <label htmlFor="arvr-dataset" className="text-sm text-text-secondary mb-2">Select Dataset</label>
                        <select
                            id="arvr-dataset"
                            value={arVrDataset}
                            onChange={(e) => setArVrDataset(e.target.value)}
                            className="w-full p-3 rounded-lg select-futuristic input-futuristic mb-4"
                            disabled={arVrLoading}
                        >
                            {Object.entries(AR_VR_MODELS).map(([key, value]) => (
                                <option key={key} value={key} className="bg-bg-dark-secondary text-text-primary">{value.name}</option>
                            ))}
                        </select>

                        <div className="flex-1 mt-4 bg-black/50 rounded-lg min-h-[200px] border border-[var(--glass-border)] flex items-center justify-center p-4 ar-vr-viewport">
                            {arVrLoading && <div className="text-text-secondary animate-pulse">Calibrating Quantum Lens...</div>}
                            {!arVrLoading && !arVrActive && <div className="text-text-secondary text-center">Awaiting simulation launch.</div>}
                            {arVrActive && (
                                <div className="w-full h-full flex flex-col items-center justify-center text-center">
                                    <div className="w-32 h-32" dangerouslySetInnerHTML={{ __html: AR_VR_MODELS[arVrDataset as keyof typeof AR_VR_MODELS].svg }} />
                                    <p className="text-sm mt-4 text-glow-cyan">{AR_VR_MODELS[arVrDataset as keyof typeof AR_VR_MODELS].description}</p>
                                </div>
                            )}
                        </div>
                        
                        {arVrActive && (
                            <div className="mt-4">
                                <p className="text-xs text-text-secondary mb-2">Holographic Controls:</p>
                                <div className="grid grid-cols-3 gap-2">
                                    <button type="button" onClick={() => handleArVrControlClick('Rotate X-Axis')} className="btn-futuristic !p-2 text-xs">Rotate X</button>
                                    <button type="button" onClick={() => handleArVrControlClick('Zoom In')} className="btn-futuristic !p-2 text-xs">Zoom In</button>
                                    <button type="button" onClick={() => handleArVrControlClick('Isolate Active Site')} className="btn-futuristic !p-2 text-xs">Isolate</button>
                                </div>
                                <div className="mt-2 p-2 bg-black/30 rounded text-xs font-mono h-16 overflow-y-auto text-text-secondary">
                                    {arVrStatusLog.map((log, i) => <p key={i}>{log}</p>)}
                                </div>
                            </div>
                        )}

                        <button type="submit" className="mt-4 p-3 rounded-lg btn-futuristic w-full" disabled={arVrLoading}>
                            {arVrLoading ? 'Loading...' : 'Launch Simulation'}
                        </button>
                    </form>
                </ResearchCard>

            </div>
        </div>
    );
};