import React, { useState, useEffect, useRef } from 'react';
import { ShieldAlert, BookOpen, Search, CheckCircle2, AlertTriangle, Calendar, Globe, Bell, MessageCircle, Send, User, Bot } from 'lucide-react';
import Hero from '@/components/ui/animated-shader-hero';

// Types
interface GuidelineStep {
  title: string;
  description?: string;
  documents_required?: string[];
  process?: string;
  methods?: string[];
  valid_ids?: string[];
}

interface Guidelines {
  form6: GuidelineStep;
  verification: GuidelineStep;
  polling_day: GuidelineStep;
}

interface Myth {
  myth: string;
  fact: string;
}

interface Update {
  date: string;
  title: string;
  content: string;
}

// Disclaimer Component
const Disclaimer = () => (
  <div className="bg-orange-500/10 border border-orange-200 text-orange-800 px-4 py-3 rounded-lg flex items-start gap-3 text-sm mx-4 mt-4 shadow-sm backdrop-blur-sm dark:bg-orange-900/20 dark:border-orange-800/50 dark:text-orange-200">
    <div className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider shrink-0 mt-0.5">
      AI-Generated
    </div>
    <div>
      <strong className="font-semibold">Notice:</strong> This is an Educational AI Assistant, NOT an official portal of the Election Commission of India (ECI). All information provided is for educational purposes. Always verify on <a href="https://eci.gov.in" target="_blank" rel="noreferrer" className="underline font-medium hover:text-orange-600 dark:hover:text-orange-400">eci.gov.in</a>.
    </div>
  </div>
);

// Daily Updates Ticker Component
const DailyUpdates = ({ updates }: { updates: Update[] | null }) => {
  if (!updates || updates.length === 0) return null;
  return (
    <div className="w-full bg-slate-900 text-white overflow-hidden py-2 border-b border-slate-800">
      <div className="whitespace-nowrap animate-[ticker_30s_linear_infinite] hover:[animation-play-state:paused] flex items-center">
        {updates.map((update, idx) => (
          <span key={idx} className="mx-8 flex items-center text-sm">
            <Bell size={14} className="text-orange-400 mr-2" />
            <strong className="text-orange-400 mr-2">{update.date}:</strong> 
            <span className="font-medium mr-2">{update.title}</span> - 
            <span className="text-slate-300 ml-2">{update.content}</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes ticker {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
};

// EVM Simulator Component
const EVMSimulator = () => {
  const [isVoting, setIsVoting] = useState(false);
  
  const handleVote = () => {
    if (isVoting) return;
    setIsVoting(true);
    setTimeout(() => {
      setIsVoting(false);
    }, 8000);
  };

  return (
    <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200/50 dark:border-slate-800/50 p-8 mt-8 text-center max-w-4xl mx-auto transition-all duration-300 hover:shadow-2xl hover:border-indigo-200 dark:hover:border-indigo-900/50">
      <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">Interactive EVM / VVPAT Simulator</h3>
      <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
        Experience the 7-second rule. Click the blue button to cast your mock vote and watch the VVPAT slip!
      </p>
      
      <div className="flex flex-col md:flex-row gap-12 justify-center items-center md:items-start">
        {/* EVM */}
        <div className="bg-slate-200 dark:bg-slate-800 p-6 rounded-xl shadow-inner border border-slate-300 dark:border-slate-700 w-full max-w-[300px]">
          <div className="bg-slate-800 dark:bg-slate-950 text-white font-mono py-2 px-4 rounded-md mb-6 shadow-md text-sm text-center tracking-widest border border-slate-700">
            BALLOT UNIT
          </div>
          {[1, 2, 3].map(candidate => (
            <div key={candidate} className="flex justify-between items-center bg-white dark:bg-slate-700 p-3 rounded-lg mb-3 shadow-sm border border-slate-200 dark:border-slate-600">
              <span className="font-bold text-slate-800 dark:text-slate-200">Candidate {candidate}</span>
              <button 
                onClick={handleVote}
                disabled={isVoting}
                className={`w-10 h-10 rounded-full bg-blue-500 shadow-[0_4px_0_#2563eb,inset_0_-2px_4px_rgba(0,0,0,0.2)] active:shadow-[0_0px_0_#2563eb,inset_0_2px_4px_rgba(0,0,0,0.4)] active:translate-y-1 transition-all ${isVoting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-400'}`}
              />
            </div>
          ))}
          <div className="flex justify-between items-center bg-white dark:bg-slate-700 p-3 rounded-lg shadow-sm border border-slate-200 dark:border-slate-600 mt-6">
            <span className="font-bold text-red-600 dark:text-red-400">NOTA</span>
            <button 
              onClick={handleVote}
              disabled={isVoting}
              className={`w-10 h-10 rounded-full bg-red-500 shadow-[0_4px_0_#dc2626,inset_0_-2px_4px_rgba(0,0,0,0.2)] active:shadow-[0_0px_0_#dc2626,inset_0_2px_4px_rgba(0,0,0,0.4)] active:translate-y-1 transition-all ${isVoting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-400'}`}
            />
          </div>
        </div>

        {/* VVPAT */}
        <div className="flex flex-col items-center">
          <div className="bg-slate-900 w-64 h-80 rounded-t-xl rounded-b-md shadow-2xl border-8 border-slate-800 relative overflow-hidden flex flex-col justify-end pb-8">
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/80 pointer-events-none z-10" />
            {isVoting && (
              <div className="bg-amber-50 text-black w-3/4 mx-auto p-4 text-center border border-dashed border-slate-400 animate-[slip_7s_ease-in-out_forwards] font-mono shadow-lg relative z-0">
                <strong className="text-lg block border-b border-slate-300 pb-2 mb-2">ELECTION 2026</strong>
                <span className="text-sm">Candidate Chosen</span><br/>
                <span className="text-4xl my-2 block">🗳️</span>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded border border-green-200">Valid</span>
              </div>
            )}
            <div className="absolute bottom-0 w-full h-8 bg-black border-t-2 border-slate-700 z-20" />
          </div>
          <p className="text-sm text-slate-500 mt-4 font-medium flex items-center gap-2">
            <ShieldAlert size={16} /> VVPAT Window (Visible for 7s)
          </p>
          <style>{`
            @keyframes slip {
              0% { transform: translateY(-100%); opacity: 0; }
              10% { transform: translateY(0); opacity: 1; }
              85% { transform: translateY(0); opacity: 1; }
              100% { transform: translateY(120%); opacity: 0; }
            }
          `}</style>
        </div>
      </div>
    </div>
  );
};

// Wizard Component
const Wizard = ({ guidelines }: { guidelines: Guidelines | null }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const steps = [
    { id: 1, title: 'Registration', icon: <BookOpen size={24} /> },
    { id: 2, title: 'Verification', icon: <Search size={24} /> },
    { id: 3, title: 'KYC', icon: <ShieldAlert size={24} /> },
    { id: 4, title: 'Polling Day', icon: <CheckCircle2 size={24} /> }
  ];

  if (!guidelines) return <div className="text-center py-20 text-slate-500 animate-pulse">Loading interactive wizard...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 mt-8">
      {/* Stepper Header */}
      <div className="relative flex justify-between items-center mb-16">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0 rounded-full" />
        <div 
          className="absolute top-1/2 left-0 h-1 bg-indigo-600 -translate-y-1/2 z-0 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />
        
        {steps.map(step => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          return (
            <div 
              key={step.id} 
              className="relative z-10 flex flex-col items-center cursor-pointer group" 
              onClick={() => setCurrentStep(step.id)}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg border-4 ${
                isActive ? 'bg-indigo-600 text-white border-indigo-200 scale-110' : 
                isCompleted ? 'bg-green-500 text-white border-green-100' : 
                'bg-white text-slate-400 border-slate-100 group-hover:border-indigo-100'
              }`}>
                {step.icon}
              </div>
              <span className={`absolute -bottom-8 whitespace-nowrap text-sm font-semibold transition-colors duration-300 ${
                isActive ? 'text-indigo-600 dark:text-indigo-400' : 
                isCompleted ? 'text-green-600 dark:text-green-400' : 
                'text-slate-500 dark:text-slate-400'
              }`}>
                {step.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-md rounded-3xl shadow-xl border border-slate-100/50 dark:border-slate-800/50 p-8 md:p-12 min-h-[400px] relative overflow-hidden">
        {/* Decorative Background Blob */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-50 dark:bg-indigo-900/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
        
        <div className="relative z-10 animate-fade-in-up">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 text-sm font-semibold mb-2">Step 1</div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{guidelines.form6.title}</h3>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">{guidelines.form6.description}</p>
              
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-700 mt-8">
                <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                  <BookOpen className="text-indigo-500" size={20} /> Required Documents
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {guidelines.form6.documents_required?.map((doc, i) => (
                    <div key={i} className="flex items-start gap-3 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                      <CheckCircle2 className="text-green-500 shrink-0 mt-0.5" size={18} />
                      <span className="text-slate-700 dark:text-slate-300">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 text-sm font-semibold mb-2">Step 2</div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{guidelines.verification.title}</h3>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">{guidelines.verification.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {guidelines.verification.methods?.map((method, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700 hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center mb-4">
                      <Search className="text-indigo-600 dark:text-indigo-400" size={24} />
                    </div>
                    <p className="font-medium text-slate-800 dark:text-slate-200">{method}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 text-sm font-semibold mb-2">Step 3</div>
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Know Your Candidate (KYC)</h3>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                Use the official ECI KYC App or the Affidavit Portal to check the background of your candidates before voting.
              </p>
              
              <div className="bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-800 dark:to-indigo-900/20 rounded-2xl p-8 border border-indigo-100 dark:border-indigo-800 mt-8">
                <ul className="space-y-4 mb-8">
                  {['Check Criminal Antecedents', 'Verify Educational Qualifications', 'Review Assets and Liabilities'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-200 font-medium text-lg">
                      <ShieldAlert className="text-indigo-500" size={24} /> {item}
                    </li>
                  ))}
                </ul>
                <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-md transition-colors w-full sm:w-auto">
                  Go to KYC Portal
                </button>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 text-sm font-semibold mb-2">Final Step</div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{guidelines.polling_day.title}</h3>
                  <p className="text-lg text-slate-600 dark:text-slate-300">You MUST carry one of the {guidelines.polling_day.valid_ids?.length} valid IDs.</p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium shadow-md transition-colors shrink-0">
                  <Calendar size={18} /> Sync to Calendar
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-6">
                {guidelines.polling_day.valid_ids?.slice(0, 5).map((id, i) => (
                  <div key={i} className="bg-slate-50 dark:bg-slate-800/80 px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-green-500 shrink-0" /> {id}
                  </div>
                ))}
                <div className="bg-slate-100 dark:bg-slate-800 px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-500 flex items-center justify-center cursor-pointer hover:bg-slate-200 transition-colors">
                  + {guidelines.polling_day.valid_ids ? guidelines.polling_day.valid_ids.length - 5 : 0} more...
                </div>
              </div>

              <EVMSimulator />
            </div>
          )}
        </div>
      </div>
      
      {/* Footer Navigation */}
      <div className="flex justify-between items-center mt-8">
        <button 
          disabled={currentStep === 1} 
          onClick={() => setCurrentStep(prev => prev - 1)}
          className={`px-6 py-3 rounded-xl font-semibold transition-all ${currentStep === 1 ? 'opacity-0 pointer-events-none' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 shadow-sm'}`}
        >
          Previous Step
        </button>
        <button 
          disabled={currentStep === steps.length} 
          onClick={() => setCurrentStep(prev => prev + 1)}
          className={`px-8 py-3 rounded-xl font-bold shadow-lg transition-all ${currentStep === steps.length ? 'opacity-0 pointer-events-none' : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-0.5'}`}
        >
          Next Step ➔
        </button>
      </div>
    </div>
  );
};

// MythBuster Component
const MythBuster = ({ myths }: { myths: Myth[] | null }) => {
  if (!myths) return <div className="text-center py-20 text-slate-500 animate-pulse">Loading verified facts...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 mt-8 space-y-6 pb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Fact Checking & Myth Busting</h2>
        <p className="text-lg text-slate-600 dark:text-slate-400">Don't fall for misinformation. Get the verified facts directly sourced from official guidelines.</p>
      </div>
      
      {myths.map((item, idx) => (
        <div key={idx} className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-md rounded-2xl shadow-md border border-slate-200/50 dark:border-slate-800/50 overflow-hidden transition-all hover:shadow-xl hover:border-indigo-200 group">
          <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">The Myth</span>
              </div>
              <p className="text-xl font-semibold text-slate-800 dark:text-slate-100 leading-snug group-hover:text-red-600 transition-colors">
                "{item.myth}"
              </p>
            </div>
            
            <div className="w-full md:w-px h-px md:h-32 bg-slate-200 dark:bg-slate-700 hidden md:block"></div>
            
            <div className="flex-1 bg-green-50 dark:bg-green-900/10 p-5 rounded-xl border border-green-100 dark:border-green-800/30">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="text-green-600" size={18} />
                <span className="text-green-700 dark:text-green-400 font-bold uppercase tracking-wide text-xs">Verified Fact</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {item.fact}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// AskQuestion Component
const AskQuestion = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    { role: 'assistant', content: 'Hello! I am the Election Process Education Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      });
      const data = await response.json();
      
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I am having trouble connecting to the server right now. Please make sure the backend is running.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 mt-8">
      <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-md rounded-3xl shadow-xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden flex flex-col h-[600px]">
        {/* Header */}
        <div className="bg-indigo-600 dark:bg-indigo-900/80 p-6 text-white flex items-center gap-4 shadow-sm z-10">
          <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm">
            <Bot size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold">Interactive Q&A</h3>
            <p className="text-indigo-100 text-sm">Ask me anything about the electoral process</p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'}`}>
                  {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className={`p-4 rounded-2xl shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-sm' : 'bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-tl-sm'}`}>
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start animate-fade-in">
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0 text-slate-500 shadow-sm">
                  <Bot size={20} />
                </div>
                <div className="p-4 rounded-2xl bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-slate-100 dark:border-slate-700 rounded-tl-sm shadow-sm flex items-center gap-2">
                  <div className="w-2 h-2 bg-indigo-500/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-indigo-500/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-indigo-500/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-sm border-t border-slate-200/50 dark:border-slate-800/50 z-10">
          <form onSubmit={handleSubmit} className="relative flex items-center max-w-3xl mx-auto">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about the election..."
              className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-full py-4 pl-6 pr-14 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 transition-shadow"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
            >
              <Send size={20} />
            </button>
          </form>
          <div className="text-center mt-3 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1 font-medium">
            <AlertTriangle size={12} className="text-orange-500" /> AI-Generated Content. Always verify with official sources.
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [activeTab, setActiveTab] = useState<'journey' | 'myths' | 'ask'>('journey');
  const [lang, setLang] = useState('EN');
  
  // API Data State
  const [guidelines, setGuidelines] = useState<Guidelines | null>(null);
  const [myths, setMyths] = useState<Myth[] | null>(null);
  const [updates, setUpdates] = useState<Update[] | null>(null);

  useEffect(() => {
    // Fetch data from FastAPI backend
    const fetchData = async () => {
      try {
        const [journeyRes, mythRes, updateRes] = await Promise.all([
          fetch('/api/journey'),
          fetch('/api/mythbuster'),
          fetch('/api/updates')
        ]);
        
        const journeyData = await journeyRes.json();
        const mythData = await mythRes.json();
        const updateData = await updateRes.json();
        
        setGuidelines(journeyData);
        setMyths(mythData.myths);
        setUpdates(updateData.updates);
      } catch (error) {
        console.error("Error fetching from backend, ensure FastAPI is running on port 8000", error);
      }
    };
    
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100">
      <DailyUpdates updates={updates} />
      
      {/* 
        NEW HERO SECTION 
        Integrated the premium animated-shader-hero.tsx as requested.
      */}
      <Hero
        trustBadge={{
          text: "AI-Powered Educational Assistant",
          icons: ["🇮🇳", "🗳️"]
        }}
        headline={{
          line1: "Democratize Your",
          line2: "Understanding"
        }}
        subtitle="Navigate the Indian Electoral Process with confidence. Interactive guides, myth-busting facts, and real-time EVM simulators."
        buttons={{
          primary: {
            text: "Start Your Journey",
            onClick: () => {
              document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' });
              setActiveTab('journey');
            }
          },
          secondary: {
            text: "Bust Myths",
            onClick: () => {
              document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' });
              setActiveTab('myths');
            }
          }
        }}
        className="h-[85vh]" // Make it slightly shorter than full screen to hint at content below
      />

      {/* Main Content App */}
      <div id="main-content" className="max-w-7xl mx-auto px-4 py-12 relative z-10 -mt-10">
        
        {/* Top bar with language toggle and Disclaimer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12">
          <Disclaimer />
          
          <button 
            onClick={() => setLang(lang === 'EN' ? 'HI' : 'EN')}
            className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-full shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors font-medium text-sm"
          >
            <Globe size={16} className="text-indigo-500" />
            {lang === 'EN' ? 'Switch to Hindi (हिन्दी)' : 'Switch to English'}
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-slate-200 dark:bg-slate-800 p-1.5 rounded-2xl">
            <button 
              className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 ${
                activeTab === 'journey' 
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-md transform scale-105' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
              onClick={() => setActiveTab('journey')}
            >
              Voter Journey Wizard
            </button>
            <button 
              className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 ${
                activeTab === 'myths' 
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-md transform scale-105' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
              onClick={() => setActiveTab('myths')}
            >
              Myth Buster
            </button>
            <button 
              className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 ${
                activeTab === 'ask' 
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-md transform scale-105' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
              onClick={() => setActiveTab('ask')}
            >
              Ask Question
            </button>
          </div>
        </div>

        <main className="pb-24">
          {activeTab === 'journey' && <Wizard guidelines={guidelines} />}
          {activeTab === 'myths' && <MythBuster myths={myths} />}
          {activeTab === 'ask' && <AskQuestion />}
        </main>
      </div>
    </div>
  );
}

export default App;
