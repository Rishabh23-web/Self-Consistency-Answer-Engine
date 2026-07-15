import React from 'react';

const JudgeResult = ({ cleanAns }) => {
  if (!cleanAns) return null;

  let model = "Unknown";
  let content = "";

  if (typeof cleanAns === 'object') {
    // Try to handle case where backend SDK forces { explanation, output }
    // and the prompt's requested { response, model } is embedded as a string in 'output'
    if (typeof cleanAns.output === 'string') {
      try {
        const nested = JSON.parse(cleanAns.output);
        if (nested.model) model = nested.model;
        if (nested.response) content = nested.response;
      } catch (e) {
        // Not a JSON string
      }
    }
    
    // If still unknown, fall back to object properties
    if (model === "Unknown") {
      model = cleanAns.model || "Unknown";
    }
    if (!content) {
      content = cleanAns.response || cleanAns.explanation || cleanAns.output || JSON.stringify(cleanAns);
    }
    
    // If STILL unknown, guess from stringified object
    if (model === "Unknown" || model === "Unknown Model") {
      const text = JSON.stringify(cleanAns).toLowerCase();
      if (text.includes('"model":"gemini"') || text.includes('"model": "gemini"')) model = "Gemini";
      else if (text.includes('"model":"openai"') || text.includes('"model": "openai"')) model = "OpenAI";
      else if (text.includes('gemini')) model = "Gemini";
      else if (text.includes('openai')) model = "OpenAI";
    }
  } else {
    content = cleanAns;
    const text = cleanAns.toLowerCase();
    if (text.includes('"model":"gemini"') || text.includes('"model": "gemini"') || text.includes('gemini is the best') || text.includes('select gemini')) {
      model = "Gemini";
    } else if (text.includes('"model":"openai"') || text.includes('"model": "openai"') || text.includes('openai is the best') || text.includes('select openai')) {
      model = "OpenAI";
    }
  }
  
  if (model.toLowerCase() === 'openai') model = 'OpenAI';
  if (model.toLowerCase() === 'gemini') model = 'Gemini';

  return (
    <div className="relative mt-12 animate-fade-in group">
      <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-3xl blur-md opacity-75 group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-pulse"></div>
      <div className="relative glass bg-slate-900/90 rounded-3xl p-8 shadow-2xl">
        <div className="flex flex-col items-center mb-6 text-center">
          <div className="bg-gradient-to-r from-pink-500 to-indigo-500 text-transparent bg-clip-text text-xl font-bold uppercase tracking-widest mb-2">
            The AI Judge's Verdict
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Winner: <span className="text-yellow-400">{model}</span>
          </h2>
        </div>
        
        <div className="bg-slate-950/50 rounded-xl p-6 border border-slate-700/50">
          <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">Evaluation / Rationale</h4>
          <div className="text-lg text-slate-200 leading-relaxed whitespace-pre-wrap">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JudgeResult;
