import React, { useState, useEffect } from 'react';

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formStep, setFormStep] = useState('input');

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-contact-modal', handleOpen);
    return () => window.removeEventListener('open-contact-modal', handleOpen);
  }, []);

  // Fungsi Submit Mockup
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStep('success'); 
    
    setTimeout(() => {
      setIsOpen(false);
      setFormStep('input'); 
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in">
      
      
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-2xl shadow-cyan-500/10">    
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-slate-500 hover:text-white transition"
        >
          ✕
        </button>
        {formStep === 'input' && (
          <>
            <h2 className="text-2xl font-bold text-white mb-2">Initialize Contact_</h2>
            <p className="text-slate-400 text-sm mb-8 font-mono">Masukkan detail untuk memulai koneksi.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="group">
                    <label className="block text-xs font-mono text-cyan-500 mb-1 opacity-70">USERNAME</label>
                    <div className="flex items-center border-b border-slate-700 group-focus-within:border-cyan-400 transition-colors py-2">
                    <span className="text-cyan-400 mr-3 font-bold animate-pulse">&gt;</span>
                    <input 
                        type="text" 
                        placeholder="Nama Anda" 
                        required
                        className="bg-transparent w-full outline-none text-slate-200 placeholder-slate-600 font-mono"
                    />
                </div>
              </div>
              <div className="group">
                <label className="block text-xs font-mono text-cyan-500 mb-1 opacity-70">EMAIL_ADDRESS</label>
                <div className="flex items-center border-b border-slate-700 group-focus-within:border-cyan-400 transition-colors py-2">
                  <span className="text-cyan-400 mr-3 font-bold animate-pulse">&gt;</span>
                  <input 
                    type="email" 
                    placeholder="email@contoh.com" 
                    required
                    className="bg-transparent w-full outline-none text-slate-200 placeholder-slate-600 font-mono"
                  />
                </div>
              </div>
              <div className="group">
                <label className="block text-xs font-mono text-cyan-500 mb-1 opacity-70">MESSAGE_PAYLOAD</label>
                <div className="flex items-start border-b border-slate-700 group-focus-within:border-cyan-400 transition-colors py-2">
                  <span className="text-cyan-400 mr-3 font-bold animate-pulse mt-1">&gt;</span>
                  <textarea 
                    placeholder="Tulis pesan anda di sini..." 
                    required
                    rows="3"
                    className="bg-transparent w-full outline-none text-slate-200 placeholder-slate-600 font-mono resize-none"
                  ></textarea>
                </div>
              </div>
              <button 
                type="submit"
                className="w-full py-3 mt-4 bg-slate-800 text-cyan-400 border border-slate-700 font-mono font-bold rounded hover:bg-cyan-500 hover:text-slate-900 transition-all duration-300"
              >
                [ EXECUTE SEND ]
              </button>
            </form>
          </>
        )}
        {formStep === 'success' && (
          <div className="flex flex-col items-center justify-center py-10 text-center animate-fade-in">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4 text-green-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
            <p className="text-slate-400 font-mono text-sm">
              &gt; Data transmission successful.<br/>
              &gt; Closing connection...
            </p>
          </div>
        )}

      </div>
    </div>
  );
}