'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Play, Save, Sun, Moon, FolderOpen, ChevronDown,
  Terminal, Settings, User, LogOut, FolderKanban,
} from 'lucide-react';
import type { Theme, FileNode } from './IDEShell';

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
  onRun: () => void;
  isRunning: boolean;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  activeFileName: string;
  files: FileNode[];
}

function findFileName(files: FileNode[], id: string): string {
  for (const f of files) {
    if (f.id === id) return f.name;
    if (f.children) {
      const found = findFileName(f.children, id);
      if (found) return found;
    }
  }
  return 'untitled.py';
}

export default function IDETopbar({
  theme, onToggleTheme, onRun, isRunning,
  isSidebarOpen, onToggleSidebar, activeFileName, files,
}: Props) {
  const router = useRouter();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const isDark = theme === 'dark';

  const handleSave = async () => {
    setIsSaving(true);
    // TODO: Connect to Supabase — upsert file content to projects table
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    toast.success('Project saved to your account');
  };

  const fileName = findFileName(files, activeFileName);

  const topbarStyle = {
    background: isDark ? '#0D1117' : '#E8E8E8',
    borderColor: isDark ? '#2A2D3E' : '#D0D0D0',
    color: isDark ? '#CDD6F4' : '#1E1E2E',
  };

  return (
    <div
      className="flex items-center justify-between px-3 h-11 border-b flex-shrink-0 select-none"
      style={topbarStyle}
    >
      {/* Left: Logo + file name */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          title="Toggle file explorer"
        >
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-sky-400 to-purple-400 flex items-center justify-center flex-shrink-0">
            <Terminal size={13} className="text-slate-900" />
          </div>
          <span className="font-semibold text-sm hidden sm:block" style={{ color: isDark ? '#E2E8F0' : '#1E1E2E' }}>
            PyCodeLab
          </span>
        </button>

        <div className="hidden sm:flex items-center gap-1 text-xs" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>
          <span>bubble_sort_project</span>
          <span>/</span>
          <span style={{ color: isDark ? '#CDD6F4' : '#1E1E2E' }}>{fileName}</span>
        </div>
      </div>

      {/* Center: Run controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={onRun}
          disabled={isRunning}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-150 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background: isRunning ? '#0369A1' : '#0EA5E9',
            color: '#0F172A',
            minWidth: '80px',
            justifyContent: 'center',
          }}
        >
          {isRunning ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin" />
              <span>Running</span>
            </>
          ) : (
            <>
              <Play size={13} fill="currentColor" />
              <span>Run</span>
            </>
          )}
        </button>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 active:scale-95 disabled:opacity-60"
          style={{
            background: isDark ? '#1E2130' : '#DEDEDE',
            color: isDark ? '#94A3B8' : '#475569',
            border: `1px solid ${isDark ? '#2A2D3E' : '#C8C8C8'}`,
          }}
        >
          {isSaving ? (
            <div className="w-3.5 h-3.5 border-2 border-slate-400/30 border-t-slate-400 rounded-full animate-spin" />
          ) : (
            <Save size={13} />
          )}
          <span>{isSaving ? 'Saving…' : 'Save'}</span>
        </button>
      </div>

      {/* Right: Theme + user */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => router.push('/my-projects')}
          className="p-2 rounded-lg transition-all duration-150 hover:bg-white/10 active:scale-95"
          title="My Projects"
          style={{ color: isDark ? '#94A3B8' : '#6B7280' }}
        >
          <FolderKanban size={16} />
        </button>

        <button
          onClick={onToggleTheme}
          className="p-2 rounded-lg transition-all duration-150 hover:bg-white/10 active:scale-95"
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          style={{ color: isDark ? '#94A3B8' : '#6B7280' }}
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <div className="relative">
          <button
            onClick={() => setUserMenuOpen((v) => !v)}
            className="flex items-center gap-1.5 p-1.5 rounded-lg transition-all duration-150 hover:bg-white/10"
            style={{ color: isDark ? '#94A3B8' : '#6B7280' }}
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-sky-400 to-purple-400 flex items-center justify-center text-xs font-bold text-slate-900">
              A
            </div>
            <ChevronDown size={12} />
          </button>

          {userMenuOpen && (
            <div
              className="absolute right-0 top-full mt-1 w-52 rounded-xl border shadow-xl z-50 py-1 animate-fade-in"
              style={{
                background: isDark ? '#1A1D2E' : '#FFFFFF',
                borderColor: isDark ? '#2A2D3E' : '#E0E0E0',
              }}
            >
              <div className="px-4 py-2.5 border-b" style={{ borderColor: isDark ? '#2A2D3E' : '#E0E0E0' }}>
                <p className="text-sm font-medium" style={{ color: isDark ? '#E2E8F0' : '#1E1E2E' }}>Alex Chen</p>
                <p className="text-xs" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>student@pycodelab.dev</p>
              </div>
              {[
                { icon: User, label: 'Profile', action: () => {} },
                { icon: FolderOpen, label: 'My Projects', action: () => router.push('/my-projects') },
                { icon: Settings, label: 'Settings', action: () => {} },
              ].map((item) => (
                <button
                  key={`menu-${item.label}`}
                  onClick={() => { item.action(); setUserMenuOpen(false); }}
                  className="flex items-center gap-3 w-full px-4 py-2 text-sm transition-colors"
                  style={{ color: isDark ? '#94A3B8' : '#6B7280' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = isDark ? '#2A2D3E' : '#F3F4F6')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <item.icon size={14} />
                  {item.label}
                </button>
              ))}
              <div className="border-t mt-1" style={{ borderColor: isDark ? '#2A2D3E' : '#E0E0E0' }} />
              <button
                onClick={() => { router.push('/sign-up-login'); setUserMenuOpen(false); }}
                className="flex items-center gap-3 w-full px-4 py-2 text-sm transition-colors text-red-400"
                onMouseEnter={(e) => (e.currentTarget.style.background = isDark ? '#2A2D3E' : '#F3F4F6')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <LogOut size={14} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}