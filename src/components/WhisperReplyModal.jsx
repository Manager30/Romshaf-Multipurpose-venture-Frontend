import React, { useState } from 'react';
import { Send, X, ShieldAlert } from 'lucide-react';

export default function WhisperReplyModal({ message, onClose, onReplySent }) {
  const [replyText, setReplyText] = useState("");
  const [isTransmitting, setIsTransmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    
    setIsTransmitting(true);
    await onReplySent(message._id, replyText);
    setIsTransmitting(false);
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-in fade-in duration-300"
      onClick={onClose} 
    >
      <div 
        className="w-full max-w-lg bg-slate-900 border border-white/10 rounded-[32px] shadow-2xl overflow-hidden" 
        onClick={(e) => e.stopPropagation()} 
      >
        <div className="px-8 py-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <ShieldAlert className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-sm font-black text-white uppercase tracking-widest">Secure Response</h3>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Origin: {message.name}</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-white/5 rounded-full text-slate-500 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Original Whisper</label>
            <div className="bg-black/40 p-5 rounded-2xl text-sm italic text-slate-300 border border-white/5 leading-relaxed">
              "{message.message}"
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Encrypted Reply</label>
            <textarea
              required
              rows="5"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Draft your transmission..."
              className="w-full bg-black/60 border border-white/10 rounded-2xl p-5 text-white placeholder:text-slate-700 focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 outline-none resize-none transition-all duration-300"
            />
          </div>

          <button
            type="submit"
            disabled={isTransmitting}
            className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.3em] transition-all duration-500 ${
              isTransmitting 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/20'
            }`}
          >
            {isTransmitting ? (
              "Transmitting..."
            ) : (
              <>
                <Send size={16} className="mb-0.5" />
                Dispatch Response
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}