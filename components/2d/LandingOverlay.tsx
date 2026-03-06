import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { AppPhase } from '../../types';

const LandingOverlay: React.FC = () => {
  const setPhase = useStore((state) => state.setPhase);
  const setUserName = useStore((state) => state.setUserName);
  
  const [name, setNameInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth delay
    setTimeout(() => {
      setUserName(name || 'Commander');
      setPhase(AppPhase.RECEPTION);
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-dark-900 text-neon-DEFAULT relative">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'linear-gradient(#00f0ff 1px, transparent 1px), linear-gradient(90deg, #00f0ff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="z-10 w-full max-w-md p-8 border border-neon-DEFAULT/30 bg-dark-800/80 backdrop-blur-md rounded-[30px] shadow-[0_0_20px_rgba(0,240,255,0.1)]">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tighter mb-2 text-white">CORE UI <span className="text-neon-DEFAULT">1.0</span></h1>
          <p className="text-sm text-gray-400 uppercase tracking-widest">System Access Portal</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-wider mb-2 text-gray-500">Identity</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="ENTER CREDENTIALS"
              className="w-full bg-dark-900 border border-gray-700 text-white p-3 focus:outline-none focus:border-neon-DEFAULT focus:ring-1 focus:ring-neon-DEFAULT transition-all font-mono rounded-lg"
            />
          </div>

          <div>
             <label className="block text-xs uppercase tracking-wider mb-2 text-gray-500">Passkey</label>
             <input 
               type="password" 
               value="password" // Mock
               readOnly
               className="w-full bg-dark-900 border border-gray-700 text-gray-500 p-3 focus:outline-none cursor-not-allowed font-mono rounded-lg"
             />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className={`w-full py-4 text-black font-bold uppercase tracking-wider transition-all duration-300 rounded-full
              ${loading ? 'bg-gray-600 cursor-wait' : 'bg-neon-DEFAULT hover:bg-neon-400 hover:shadow-[0_0_15px_rgba(0,240,255,0.4)]'}
            `}
          >
            {loading ? 'Authenticating...' : 'Initialize Session'}
          </button>
        </form>

        <div className="mt-6 flex justify-between text-xs text-gray-600">
          <span>SECURE CONNECTION</span>
          <span>PARAS SYS v2.4</span>
        </div>
      </div>
    </div>
  );
};

export default LandingOverlay;