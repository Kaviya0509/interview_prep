import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LuMic, LuSend, LuLoader, LuArrowLeft } from 'react-icons/lu';
import DashboardLayout from '../../components/Layouts/DashboardLayout';
import AudioWave from '../../components/Interview/AudioWave';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import toast from 'react-hot-toast';

const MockInterview = () => {
    const { sessionId } = useParams();
    const navigate = useNavigate();

    const [sessionData, setSessionData] = useState(null);
    const [transcript, setTranscript] = useState([
        { role: 'ai', text: 'Hello! I am your AI interviewer. Shall we begin the interview?' }
    ]);
    const [inputText, setInputText] = useState("");
    const [isListening, setIsListening] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);

    const chatContainerRef = useRef(null);
    const recognitionRef = useRef(null);

    // Fetch session data to get the role/experience context
    const fetchSessionData = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.SESSION.GET_ONE(sessionId));
            if (response.data?.session) {
                setSessionData(response.data.session);
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to load session details.");
        }
    };

    useEffect(() => {
        fetchSessionData();
    }, [sessionId]);

    // Auto-scroll chat to bottom
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [transcript]);

    // Initialize Speech Recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onresult = (event) => {
                let currentTranscript = "";
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    currentTranscript += event.results[i][0].transcript;
                }
                setInputText(currentTranscript);
            };

            recognitionRef.current.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
                toast.error("Microphone error. Please try typing instead.");
            };

            recognitionRef.current.onend = () => {
                setIsListening(false);
            };
        } else {
            console.warn("Speech Recognition API not supported in this browser.");
        }
    }, []);

    const toggleListening = () => {
        if (!recognitionRef.current) {
            toast.error("Speech Recognition is not supported in your browser.");
            return;
        }
        if (isListening) {
            recognitionRef.current.stop();
        } else {
            setInputText("");
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    const speakText = (text) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel(); // Stop any ongoing speech
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.onstart = () => setIsSpeaking(true);
            utterance.onend = () => setIsSpeaking(false);
            utterance.onerror = () => setIsSpeaking(false);
            window.speechSynthesis.speak(utterance);
        }
    };

    // Clean up speech synthesis on component unmount
    useEffect(() => {
        return () => {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    const handleSendMessage = async () => {
        if (!inputText.trim()) return;

        // Stop listening if user hits send manually
        if (isListening && recognitionRef.current) {
            recognitionRef.current.stop();
        }

        const userMessage = { role: 'user', text: inputText };
        const updatedTranscript = [...transcript, userMessage];
        setTranscript(updatedTranscript);
        setInputText("");
        setIsLoading(true);

        try {
            // Convert transcript to string format for the prompt
            const historyString = updatedTranscript
                .map((msg) => `${msg.role === 'ai' ? 'Interviewer' : 'Candidate'}: ${msg.text}`)
                .join('\n');

            const response = await axiosInstance.post(API_PATHS.AI.MOCK_INTERVIEW_CHAT, {
                role: sessionData?.role || 'Software Engineer',
                experience: sessionData?.experience || 'Beginner',
                transcript: historyString,
                recentAnswer: userMessage.text
            });

            const data = response.data;
            const aiMessageText = (data.feedback ? data.feedback + " " : "") + (data.question || "");
            
            const aiMessage = { role: 'ai', text: aiMessageText };
            setTranscript((prev) => [...prev, aiMessage]);
            
            speakText(aiMessageText);
        } catch (error) {
            console.error(error);
            toast.error("Failed to get a response from the AI.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="container mx-auto px-4 py-4 md:py-6 h-[calc(100vh-70px)] flex flex-col max-w-7xl font-sans">
                
                {/* Premium Header */}
                <div className="flex items-center justify-between mb-6 px-2">
                    <button 
                        onClick={() => navigate(`/interview-prep/${sessionId}`)}
                        className="group flex items-center gap-2 text-slate-500 hover:text-slate-900 font-medium transition-all duration-300 bg-white/50 hover:bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100"
                    >
                        <LuArrowLeft className="group-hover:-translate-x-1 transition-transform" /> 
                        <span className="text-sm">Exit Session</span>
                    </button>
                    <div className="flex items-center gap-3">
                        <div className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </div>
                        <h2 className="text-lg font-bold tracking-tight text-slate-800">
                            Live Interview Session
                        </h2>
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className="flex flex-col lg:flex-row gap-6 flex-1 overflow-hidden">
                    
                    {/* Left Panel: AI Avatar / Persona */}
                    <div className="lg:w-1/3 w-full bg-gradient-to-b from-slate-900 to-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col relative shrink-0">
                        {/* Decorative Premium Glows */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl mix-blend-screen transform translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl mix-blend-screen transform -translate-x-1/2 translate-y-1/2"></div>
                        
                        <div className="flex-1 flex flex-col items-center justify-center p-8 relative z-10">
                            {/* Avatar Ring Animation */}
                            <div className="relative flex items-center justify-center mb-8">
                                <motion.div 
                                    className={`absolute inset-0 rounded-full ${isSpeaking ? 'bg-orange-500/20' : 'bg-transparent'}`}
                                    animate={{ scale: isSpeaking ? [1, 1.2, 1] : 1 }}
                                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                                />
                                <div className={`relative z-10 w-40 h-40 rounded-full flex items-center justify-center transition-all duration-700 bg-slate-900 border-2 ${isSpeaking ? 'border-orange-500 shadow-[0_0_40px_rgba(249,115,22,0.3)]' : 'border-slate-700 shadow-2xl'}`}>
                                    {isSpeaking ? (
                                        <AudioWave isSpeaking={isSpeaking} />
                                    ) : (
                                        <div className="text-6xl filter drop-shadow-xl">🤖</div>
                                    )}
                                </div>
                            </div>
                            
                            <h3 className="text-2xl font-bold text-white tracking-wide">AI Coach</h3>
                            <p className="text-sm font-medium text-slate-400 mt-2 flex items-center gap-2">
                                {isSpeaking ? (
                                    <><motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-2 h-2 rounded-full bg-orange-500" /> Speaking...</>
                                ) : (
                                    <><span className="w-2 h-2 rounded-full bg-blue-500" /> Listening to you...</>
                                )}
                            </p>
                        </div>
                    </div>

                    {/* Right Panel: Chat & Input Interface */}
                    <div className="lg:w-2/3 w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col overflow-hidden relative">
                        
                        {/* Minimalist Top Banner */}
                        <div className="h-12 border-b border-slate-100 flex items-center px-6 bg-white/50 backdrop-blur-md">
                            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Interview Transcript</span>
                        </div>

                        {/* Scrolling Transcript Area */}
                        <div 
                            className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 scroll-smooth"
                            ref={chatContainerRef}
                        >
                            {transcript.map((msg, index) => (
                                <motion.div 
                                    key={index} 
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'}`}
                                >
                                    <div className={`max-w-[85%] md:max-w-[75%] rounded-3xl px-6 py-4 shadow-sm ${
                                        msg.role === 'ai' 
                                        ? 'bg-slate-50 text-slate-800 rounded-tl-sm border border-slate-100' 
                                        : 'bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-tr-sm'
                                    }`}>
                                        <p className="text-[15px] whitespace-pre-wrap leading-relaxed tracking-wide font-medium">
                                            {msg.text}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                            {isLoading && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                                    <div className="bg-slate-50 text-slate-500 rounded-3xl rounded-tl-sm px-6 py-4 flex items-center gap-3 border border-slate-100">
                                        <LuLoader className="animate-spin text-orange-500 text-lg" />
                                        <span className="text-sm font-medium">Analyzing response...</span>
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Premium Input Dashboard */}
                        <div className="p-4 md:p-6 bg-white/90 backdrop-blur-2xl border-t border-slate-100 border-opacity-50">
                            <div className="relative flex items-center gap-3 bg-slate-50 p-2 rounded-full border border-slate-200 shadow-inner">
                                
                                {/* Mic Button inside the input bar */}
                                <button 
                                    onClick={toggleListening}
                                    className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                                        isListening 
                                        ? 'bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)]' 
                                        : 'bg-white text-slate-600 hover:text-slate-900 shadow-sm border border-slate-200 hover:border-slate-300 hover:shadow'
                                    }`}
                                    title={isListening ? "Listening..." : "Hold to speak"}
                                >
                                    {isListening && <span className="absolute inset-0 rounded-full animate-ping bg-red-400 opacity-40"></span>}
                                    <LuMic className="text-xl relative z-10" />
                                </button>
                                
                                <input 
                                    type="text"
                                    className="flex-1 bg-transparent text-sm md:text-base px-2 py-3 outline-none transition-all font-medium text-slate-700 placeholder:text-slate-400"
                                    placeholder={isListening ? "Listening to your voice..." : "Type your answer here..."}
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                />
                                
                                <button 
                                    onClick={handleSendMessage}
                                    disabled={!inputText.trim() || isLoading}
                                    className="flex-shrink-0 w-12 h-12 bg-slate-900 text-white rounded-full hover:bg-slate-800 transition-all duration-300 disabled:opacity-40 disabled:scale-95 flex items-center justify-center shadow-md active:scale-90"
                                >
                                    <LuSend className="text-lg ml-1" />
                                </button>
                            </div>
                            <div className="text-center mt-3">
                                <span className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">
                                    Press <kbd className="font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">Enter</kbd> to send
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default MockInterview;
