import React from 'react';

const ResponseCard = ({ modelName, response, isWinner }) => {
  const isGemini = modelName.toLowerCase().includes('gemini');
  
  // Choose gradient based on model
  const gradientClass = isGemini 
    ? 'from-blue-500/20 to-purple-500/20' 
    : 'from-emerald-500/20 to-teal-500/20';

  const borderClass = isGemini
    ? 'border-blue-500/30'
    : 'border-emerald-500/30';

  const iconClass = isGemini
    ? 'text-blue-400'
    : 'text-emerald-400';

  return (
    <div className={`glass-panel rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] relative overflow-hidden group ${borderClass}`}>
      {/* Subtle animated background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass} opacity-50 group-hover:opacity-80 transition-opacity duration-500`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            {isGemini ? (
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${iconClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                <path d="M2 12h20" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${iconClass}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            )}
            <h3 className="text-xl font-semibold tracking-wide text-white">{modelName}</h3>
          </div>
          {isWinner && (
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-yellow-300 bg-yellow-500/20 border border-yellow-500/40 rounded-full animate-pulse">
              Winner
            </span>
          )}
        </div>
        
        <div className="prose prose-invert max-w-none text-slate-300 flex-grow overflow-y-auto custom-scrollbar max-h-96 pr-2">
          {response ? (
            <div className="whitespace-pre-wrap leading-relaxed">{response}</div>
          ) : (
            <div className="italic text-slate-500">No response provided.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResponseCard;
