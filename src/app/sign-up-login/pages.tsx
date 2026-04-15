import React from 'react';
import AuthPanel from './components/AuthPanel';
import CodeBackground from './components/CodeBackground';

export default function SignUpLoginPage() {
  return (
    <div className="min-h-screen flex bg-[#0F1117]">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#0D1117] border-r border-white/5">
        <CodeBackground />
        <div className="absolute inset-0 flex flex-col justify-center items-start px-16 z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-purple-400 flex items-center justify-center">
              <span className="font-mono text-lg font-bold text-slate-900">&gt;_</span>
            </div>
            <span className="font-sans text-2xl font-700 text-white tracking-tight">
              PyCodeLab
            </span>
          </div>
          <h1 className="text-4xl font-bold text-white leading-tight mb-4">
            Learn Python by<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-400">
              actually writing it.
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-sm leading-relaxed">
            A VS Code-style IDE built for students. Write, run, debug, and save
            Python projects — all in your browser.
          </p>
          <div className="mt-10 flex flex-col gap-3">
            {[
              { icon: '⚡', label: 'Instant execution with step-by-step tracing' },
              { icon: '🔍', label: 'Live variable inspection as your code runs' },
              { icon: '💾', label: 'Save projects to your account, pick up anytime' },
              { icon: '🎨', label: 'Dark & light theme — code your way' },
            ]?.map((feat) => (
              <div key={`feat-${feat?.icon}`} className="flex items-center gap-3 text-slate-300">
                <span className="text-xl">{feat?.icon}</span>
                <span className="text-sm">{feat?.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Right auth panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <AuthPanel />
      </div>
    </div>
  );
}