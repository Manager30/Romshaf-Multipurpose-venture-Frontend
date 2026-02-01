import React from 'react';
import { RefreshCcw, Home, ShieldAlert } from 'lucide-react'; 

const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-red-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="relative max-w-md w-full text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white/5 border border-white/10 mb-8 transform rotate-12 transition-transform hover:rotate-0 duration-500">
          <ShieldAlert className="w-10 h-10 text-amber-500" /> 
        </div>

        <h1 className="text-3xl font-black text-white uppercase tracking-[0.2em] mb-4">
          Sanctuary Realigning
        </h1>
        
        <p className="text-zinc-500 text-sm leading-relaxed mb-8 uppercase tracking-widest">
          A celestial sync error has occurred. Our curators are realigning the artifacts.
        </p>

        <div className="space-y-4">
          <button
            onClick={resetErrorBoundary}
            className="w-full py-4 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-full flex items-center justify-center gap-2 hover:bg-amber-500 transition-all duration-500 active:scale-95"
          >
            <RefreshCcw className="w-4 h-4" /> Attempt Realignment
          </button>
          
          <button
            onClick={() => window.location.href = '/'}
            className="w-full py-4 bg-transparent border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full flex items-center justify-center gap-2 hover:bg-white/5 transition-all active:scale-95"
          >
            <Home className="w-4 h-4" /> Return to Hangar
          </button>
        </div>

        {process.env.NODE_ENV === 'development' && (
          <div className="mt-8 p-4 bg-red-500/5 border border-red-500/10 rounded-2xl text-left overflow-hidden">
            <p className="text-[9px] font-mono text-red-400/60 uppercase mb-2 tracking-widest">System Log:</p>
            <p className="text-[10px] font-mono text-red-400 break-words leading-tight">
              {error?.message || "Unknown celestial disturbance"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ErrorFallback;