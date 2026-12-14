import React, { useState, useEffect } from 'react';
import { Flame, ShieldAlert, HeartPulse, BarChart3, PlusCircle, Trash2, RefreshCw, Sparkles } from 'lucide-react';

const CATEGORIES = ['Work 💻', 'Tech 🖥️', 'Traffic 🚗', 'People 🗣️', 'Finance 💸', 'Other 🌪️'];

export default function App() {
  const [activeTab, setActiveTab] = useState('vent');
  const [rages, setRages] = useState(() => {
    const saved = localStorage.getItem('actions_rages');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Printer refused to print black ink when black ink was full!', category: 'Tech 🖥️', severity: 5, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      { id: 2, text: 'Someone replied-all to a company-wide email saying thanks.', category: 'Work 💻', severity: 4, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ];
  });

  const [inputText, setInputText] = useState('');
  const [inputCategory, setInputCategory] = useState(CATEGORIES[0]);
  const [inputSeverity, setInputSeverity] = useState(4);
  const [isShaking, setIsShaking] = useState(false);
  
  // Breathing exercise state
  const [breathPhase, setBreathPhase] = useState('Ready to Calm');
  const [isBreathingActive, setIsBreathingActive] = useState(false);

  useEffect(() => {
    localStorage.setItem('actions_rages', JSON.stringify(rages));
  }, [rages]);

  useEffect(() => {
    let timer;
    if (isBreathingActive) {
      const runCycle = () => {
        setBreathPhase('Inhale (4s)...');
        setTimeout(() => {
          setBreathPhase('Hold (7s)...');
          setTimeout(() => {
            setBreathPhase('Exhale (8s)...');
          }, 7000);
        }, 4000);
      };
      runCycle();
      timer = setInterval(runCycle, 19000);
    } else {
      setBreathPhase('Ready to Calm');
    }
    return () => clearInterval(timer);
  }, [isBreathingActive]);

  const handleAddRage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newRage = {
      id: Date.now(),
      text: inputText.trim(),
      category: inputCategory,
      severity: Number(inputSeverity),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setRages([newRage, ...rages]);
    setInputText('');
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const deleteRage = (id) => {
    setRages(rages.filter(r => r.id !== id));
  };

  const clearAllRages = () => {
    if (window.confirm('Are you sure you want to purge all rage logs? Inner peace awaits!')) {
      setRages([]);
    }
  };

  const avgSeverity = rages.length > 0 ? (rages.reduce((acc, r) => acc + r.severity, 0) / rages.length).toFixed(1) : 0;

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col ${isShaking ? 'animate-shake' : ''}`}>
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-50 px-4 py-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-red-600/20 p-2.5 rounded-xl border border-red-500/30 text-red-500">
              <Flame className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-wider text-red-500 flex items-center gap-2">
                ACTIONS <span>🤬🤬🤬🤬</span>
              </h1>
              <p className="text-xs text-slate-400">Log, scream into the void, and let the rage out safely.</p>
            </div>
          </div>

          <nav className="flex bg-slate-800/80 p-1 rounded-xl border border-slate-700/50">
            <button
              onClick={() => setActiveTab('vent')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'vent' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldAlert className="w-4 h-4" /> Venting Feed
            </button>
            <button
              onClick={() => setActiveTab('calm')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'calm' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <HeartPulse className="w-4 h-4" /> Calm Corner
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'stats' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" /> Rage Stats
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl w-full mx-auto p-4 sm:p-6 flex-1">
        {activeTab === 'vent' && (
          <div className="space-y-6">
            {/* Rage Input Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-2xl pointer-events-none" />
              <h2 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-red-500" /> What action made you rage today?
              </h2>

              <form onSubmit={handleAddRage} className="space-y-4">
                <textarea
                  rows="3"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Describe the absolute nonsense in vivid detail..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-red-500 transition-colors resize-none"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">Category</label>
                    <select
                      value={inputCategory}
                      onChange={(e) => setInputCategory(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-red-500"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                      Rage Level: {'🤬'.repeat(inputSeverity)}
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={inputSeverity}
                      onChange={(e) => setInputSeverity(Number(e.target.value))}
                      className="w-full accent-red-600 cursor-pointer mt-3"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-red-900/30 transition-all transform active:scale-95 flex items-center gap-2"
                  >
                    <Flame className="w-5 h-5" /> VENT IT OUT 🤬
                  </button>
                </div>
              </form>
            </div>

            {/* Feed Header & Actions */}
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-2">
                Recent Outbursts <span className="text-xs bg-slate-800 text-slate-400 px-2.5 py-1 rounded-full">{rages.length}</span>
              </h3>
              {rages.length > 0 && (
                <button
                  onClick={clearAllRages}
                  className="text-xs text-slate-400 hover:text-red-400 flex items-center gap-1 transition-colors px-3 py-1.5 rounded-lg border border-slate-800 hover:border-red-900"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear All Vent Logs
                </button>
              )}
            </div>

            {/* Rage Feed List */}
            <div className="space-y-3">
              {rages.length === 0 ? (
                <div className="text-center py-16 bg-slate-900/40 border border-slate-800/80 rounded-2xl">
                  <Sparkles className="w-12 h-12 text-cyan-500 mx-auto mb-3 opacity-60" />
                  <p className="text-slate-300 font-medium">Absolute Zen achieved. No active rages logged!</p>
                  <p className="text-xs text-slate-500 mt-1">Enjoy the peace while it lasts...</p>
                </div>
              ) : (
                rages.map((rage) => (
                  <div
                    key={rage.id}
                    className="bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full font-medium">
                          {rage.category}
                        </span>
                        <span className="text-sm" title={`Severity ${rage.severity}/5`}>
                          {'🤬'.repeat(rage.severity)}
                        </span>
                        <span className="text-xs text-slate-500">{rage.time}</span>
                      </div>
                      <p className="text-slate-200 text-base leading-relaxed">{rage.text}</p>
                    </div>

                    <button
                      onClick={() => deleteRage(rage.id)}
                      className="text-slate-600 group-hover:text-red-400 hover:bg-red-950/40 p-2 rounded-xl transition-all self-end sm:self-center"
                      title="Delete outburst"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'calm' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-8 max-w-xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 to-transparent pointer-events-none" />
            <div>
              <h2 className="text-2xl font-black text-cyan-400 mb-2">Calm Down Corner 🧘</h2>
              <p className="text-sm text-slate-400">Regulate your nervous system using the 4-7-8 breathing technique.</p>
            </div>

            {/* Breathing Circle */}
            <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
              <div className={`absolute inset-0 rounded-full bg-cyan-500/20 border-2 border-cyan-400/40 transition-all duration-1000 ${isBreathingActive ? 'animate-pulse-scale' : ''}`} />
              <div className="z-10 text-center">
                <p className="text-lg font-bold text-cyan-200">{breathPhase}</p>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setIsBreathingActive(!isBreathingActive)}
                className={`font-bold px-6 py-3 rounded-xl shadow-lg transition-all flex items-center gap-2 ${
                  isBreathingActive
                    ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-900/30'
                    : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-900/30'
                }`}
              >
                <RefreshCw className={`w-4 h-4 ${isBreathingActive ? 'animate-spin' : ''}`} />
                {isBreathingActive ? 'Stop Exercise' : 'Start Breathing Session'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-200">Rage Analytics Dashboard 📊</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Total Outbursts</p>
                <p className="text-4xl font-black text-red-500">{rages.length}</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Average Rage Level</p>
                <p className="text-4xl font-black text-orange-500">{avgSeverity} <span className="text-lg">/ 5</span></p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Peace Index</p>
                <p className="text-4xl font-black text-cyan-400">{Math.max(0, 100 - rages.length * 10)}%</p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-200">Category Breakdown</h3>
              <div className="space-y-3">
                {CATEGORIES.map(cat => {
                  const count = rages.filter(r => r.category === cat).length;
                  const percentage = rages.length > 0 ? (count / rages.length) * 100 : 0;
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300 font-medium">{cat}</span>
                        <span className="text-slate-400">{count} logged</span>
                      </div>
                      <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="bg-gradient-to-r from-red-600 to-orange-500 h-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-600">
        Actions 🤬🤬🤬🤬 &bull; Built for venting steam and preserving sanity.
      </footer>
    </div>
  );
}