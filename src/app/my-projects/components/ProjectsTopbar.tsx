'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Search, Sun, Moon, Plus, SortAsc, Terminal, FolderKanban, Code2,  } from 'lucide-react';

interface Props {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNewProject: () => void;
  search: string;
  onSearch: (v: string) => void;
  sortBy: 'modified' | 'name' | 'lines' | 'files';
  onSort: (v: 'modified' | 'name' | 'lines' | 'files') => void;
  filterStatus: 'all' | 'active' | 'error' | 'draft';
  onFilterStatus: (v: 'all' | 'active' | 'error' | 'draft') => void;
  totalCount: number;
  filteredCount: number;
}

export default function ProjectsTopbar({
  theme, onToggleTheme, onNewProject, search, onSearch,
  sortBy, onSort, filterStatus, onFilterStatus, totalCount, filteredCount,
}: Props) {
  const router = useRouter();
  const isDark = theme === 'dark';

  const topbarStyle = {
    background: isDark ? '#0D1117' : '#E8E8E8',
    borderColor: isDark ? '#2A2D3E' : '#D0D0D0',
    color: isDark ? '#CDD6F4' : '#1E1E2E',
  };

  const inputStyle = {
    background: isDark ? '#1E2030' : '#FFFFFF',
    borderColor: isDark ? '#2A2D3E' : '#D0D0D0',
    color: isDark ? '#CDD6F4' : '#1E1E2E',
  };

  return (
    <header
      className="border-b px-6 py-0 flex-shrink-0"
      style={topbarStyle}
    >
      {/* Top row */}
      <div className="flex items-center justify-between h-14 gap-4">
        {/* Logo */}
        <button
          onClick={() => router.push('/python-ide')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity flex-shrink-0"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-purple-400 flex items-center justify-center">
            <Terminal size={15} className="text-slate-900" />
          </div>
          <span className="font-bold text-base hidden sm:block" style={{ color: isDark ? '#E2E8F0' : '#1E1E2E' }}>
            PyCodeLab
          </span>
        </button>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1">
          <button
            onClick={() => router.push('/python-ide')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <Code2 size={14} />
            <span>IDE</span>
          </button>
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
            style={{
              background: isDark ? 'rgba(79,195,247,0.1)' : 'rgba(14,165,233,0.1)',
              color: '#4FC3F7',
            }}
          >
            <FolderKanban size={14} />
            <span>My Projects</span>
          </button>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg transition-all duration-150 hover:bg-white/10 active:scale-95"
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            style={{ color: isDark ? '#94A3B8' : '#6B7280' }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-400 to-purple-400 flex items-center justify-center text-xs font-bold text-slate-900 cursor-pointer">
            A
          </div>

          <button
            onClick={onNewProject}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-150 active:scale-95"
            style={{ background: '#0EA5E9', color: '#0F172A' }}
          >
            <Plus size={15} />
            <span className="hidden sm:block">New Project</span>
          </button>
        </div>
      </div>

      {/* Filter row */}
      <div className="flex items-center gap-3 pb-3 flex-wrap">
        {/* Search */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg flex-1 min-w-[200px] max-w-sm"
          style={{ ...inputStyle, border: `1px solid ${inputStyle.borderColor}` }}
        >
          <Search size={13} style={{ color: isDark ? '#6B7280' : '#9CA3AF', flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search projects, tags…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm outline-none"
            style={{ color: inputStyle.color }}
          />
          {search && (
            <button
              onClick={() => onSearch('')}
              className="text-xs"
              style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Status filter */}
        <div className="flex gap-1">
          {(['all', 'active', 'error', 'draft'] as const).map((s) => (
            <button
              key={`filter-${s}`}
              onClick={() => onFilterStatus(s)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors duration-100"
              style={{
                background: filterStatus === s
                  ? s === 'error' ? 'rgba(248,113,113,0.15)'
                  : s === 'active' ? 'rgba(52,211,153,0.15)'
                  : s === 'draft' ? 'rgba(251,191,36,0.15)'
                  : isDark ? 'rgba(79,195,247,0.15)' : 'rgba(14,165,233,0.12)'
                  : isDark ? '#1E2030' : '#FFFFFF',
                color: filterStatus === s
                  ? s === 'error' ? '#F87171'
                  : s === 'active' ? '#34D399'
                  : s === 'draft'? '#FBBF24' :'#4FC3F7' : isDark ?'#6B7280' : '#9CA3AF',
                border: `1px solid ${isDark ? '#2A2D3E' : '#D0D0D0'}`,
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-1.5">
          <SortAsc size={13} style={{ color: isDark ? '#6B7280' : '#9CA3AF' }} />
          <select
            value={sortBy}
            onChange={(e) => onSort(e.target.value as typeof sortBy)}
            className="text-xs rounded-lg px-2 py-1 outline-none cursor-pointer"
            style={{
              background: isDark ? '#1E2030' : '#FFFFFF',
              color: isDark ? '#94A3B8' : '#6B7280',
              border: `1px solid ${isDark ? '#2A2D3E' : '#D0D0D0'}`,
            }}
          >
            <option value="modified">Last modified</option>
            <option value="name">Name A–Z</option>
            <option value="lines">Lines of code</option>
            <option value="files">File count</option>
          </select>
        </div>

        <span className="text-xs ml-auto" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>
          {filteredCount === totalCount
            ? `${totalCount} projects`
            : `${filteredCount} of ${totalCount} projects`}
        </span>
      </div>
    </header>
  );
}