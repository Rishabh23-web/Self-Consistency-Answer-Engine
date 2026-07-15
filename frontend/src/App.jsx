import { useState } from 'react';
import ResponseCard from './components/ResponseCard';
import JudgeResult from './components/JudgeResult';
import './index.css';

function App() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/evaluate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch evaluation');
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error(err);
      setError('Something went wrong while connecting to the backend. Is it running?');
    } finally {
      setLoading(false);
    }
  };

  const getCleanAnsWinner = (cleanAns) => {
    if (!cleanAns) return null;
    let textToSearch = "";
    
    if (typeof cleanAns === 'object') {
      if (cleanAns.model) {
        const m = cleanAns.model.toLowerCase();
        if (m === 'openai') return 'OpenAI';
        if (m === 'gemini') return 'Gemini';
      }
      
      if (typeof cleanAns.output === 'string') {
        try {
          const nested = JSON.parse(cleanAns.output);
          if (nested.model) {
            const m = nested.model.toLowerCase();
            if (m === 'openai') return 'OpenAI';
            if (m === 'gemini') return 'Gemini';
          }
        } catch (e) {}
      }
      
      textToSearch = JSON.stringify(cleanAns).toLowerCase();
    } else {
      textToSearch = cleanAns.toLowerCase();
    }
    
    if (textToSearch.includes('"model":"gemini"') || textToSearch.includes('"model": "gemini"')) return 'Gemini';
    if (textToSearch.includes('"model":"openai"') || textToSearch.includes('"model": "openai"')) return 'OpenAI';
    
    if (textToSearch.includes('gemini is the best') || textToSearch.includes('select gemini')) return 'Gemini';
    if (textToSearch.includes('openai is the best') || textToSearch.includes('select openai')) return 'OpenAI';
    
    if (textToSearch.includes('gemini')) return 'Gemini';
    if (textToSearch.includes('openai')) return 'OpenAI';
    
    return null;
  };

  return (
    <div className="min-h-screen p-6 md:p-12 font-sans selection:bg-brand-500/30">
      <header className="max-w-4xl mx-auto text-center mb-16 animate-slide-up">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-accent-400 to-brand-400 animate-pulse">
          AI Evaluator
        </h1>
        <p className="text-lg md:text-xl text-slate-400 font-light max-w-2xl mx-auto">
          Submit a prompt and watch as Gemini and OpenAI generate responses, while our AI Judge determines the absolute best answer.
        </p>
      </header>

      <main className="max-w-6xl mx-auto space-y-16">
        <section className="max-w-3xl mx-auto w-full animate-slide-up" style={{ animationDelay: '100ms' }}>
          <form onSubmit={handleSubmit} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-accent-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex flex-col md:flex-row gap-4 bg-slate-900 rounded-2xl p-2 items-center ring-1 ring-white/10 shadow-2xl">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask anything... e.g., Explain quantum computing like I'm 5"
                className="w-full bg-transparent text-white placeholder-slate-500 px-6 py-4 text-lg focus:outline-none"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="w-full md:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-200 focus:ring-4 focus:ring-brand-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Evaluating...
                  </>
                ) : (
                  'Generate & Evaluate'
                )}
              </button>
            </div>
          </form>
          
          {error && (
            <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-center animate-fade-in">
              {error}
            </div>
          )}
        </section>

        {results && (
          <section className="animate-slide-up" style={{ animationDelay: '200ms' }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ResponseCard 
                modelName="OpenAI" 
                response={results.openAIResponse} 
                isWinner={getCleanAnsWinner(results.cleanAns) === 'OpenAI'}
              />
              <ResponseCard 
                modelName="Gemini" 
                response={results.geminiResponse} 
                isWinner={getCleanAnsWinner(results.cleanAns) === 'Gemini'}
              />
            </div>

            <JudgeResult cleanAns={results.cleanAns} />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
