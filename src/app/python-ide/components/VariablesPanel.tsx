'use client';
import React, { useState } from 'react';
import { Search, Info } from 'lucide-react';
import type { Theme, Variable } from './IDEShell';

interface Props {
  theme: Theme;
  variables: Variable[];
  hasRun: boolean;
}

const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  int:      { bg: 'rgba(247,140,108,0.15)', text: '#F78C6C' },
  float:    { bg: 'rgba(247,140,108,0.15)', text: '#F78C6C' },
  str:      { bg: 'rgba(195,232,141,0.15)', text: '#C3E88D' },
  bool:     { bg: 'rgba(199,146,234,0.15)', text: '#C792EA' },
  list:     { bg: 'rgba(79,195,247,0.15)',  text: '#4FC3F7' },
  dict:     { bg: 'rgba(240,165,0,0.15)',   text: '#F0A500' },
  tuple:    { bg: 'rgba(79,195,247,0.12)',  text: '#80CBC4' },
  NoneType: { bg: 'rgba(107,114,128,0.15)', text: '#6B7280' },
  set:      { bg: 'rgba(206,147,216,0.12)', text: '#CE93D8' },
};

export default function VariablesPanel({ theme, variables, hasRun }: Props) {
  const isDark = theme === 'dark';
  const [search, setSearch] = useState('');
  const [scopeFilter, setScopeFilter] = useState<'all' | 'global' | 'local'>('all');

  const filtered = variables.filter((v) => {
    const matchSearch = v.name.toLowerCase().includes(search.toLowerCase());
    const matchScope = scopeFilter === 'all' || v.scope === scopeFilter;
    return matchSearch && matchScope;
  });

  const panelBg = isDark ? '#12151F' : '#F8F8F8';
  const headerBg = isDark ? '#181B2A' : '#F0F0F0';
  const rowBorder = isDark ? '#2A2D3E' : '#E8E8E8';
  const textPrimary = isDark ? '#CDD6F4' : '#1E1E2E';
  const textMuted = isDark ? '#6B7280' : '#9CA3AF';

  if (!hasRun) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full gap-3 px-6"
        style={{ background: panelBg }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ background: isDark ? '#1E2030' : '#EBEBEB' }}
        >
          <Info size={22} style={{ color: '#4FC3F7' }} />
        </div>
        <p className="text-sm font-medium text-center" style={{ color: textPrimary }}>
          No variables yet
        </p>
        <p className="text-xs text-center" style={{ color: textMuted }}>
          Run your code to inspect variables in scope
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: panelBg }}>
      {/* Search + filter */}
      <div
        className="px-3 py-2 border-b flex flex-col gap-2 flex-shrink-0"
        style={{ borderColor: rowBorder, background: headerBg }}
      >
        <div
          className="flex items-center gap-2 px-2 py-1.5 rounded-lg"
          style={{ background: isDark ? '#1E2030' : '#FFFFFF', border: `1px solid ${rowBorder}` }}
        >
          <Search size={12} style={{ color: textMuted }} />
          <input
            type="text"
            placeholder="Filter variables…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-xs outline-none"
            style={{ color: textPrimary, fontFamily: 'JetBrains Mono, monospace' }}
          />
        </div>
        <div className="flex gap-1">
          {(['all', 'global', 'local'] as const).map((s) => (
            <button
              key={`scope-${s}`}
              onClick={() => setScopeFilter(s)}
              className="px-2 py-0.5 rounded text-xs capitalize transition-colors duration-100"
              style={{
                background: scopeFilter === s
                  ? isDark ? '#4FC3F7' : '#0EA5E9' : isDark ?'#1E2030' : '#FFFFFF',
                color: scopeFilter === s
                  ? '#0F172A'
                  : textMuted,
                border: `1px solid ${rowBorder}`,
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Column headers */}
      <div
        className="grid text-xs font-semibold uppercase tracking-wider px-3 py-1.5 flex-shrink-0"
        style={{
          gridTemplateColumns: '1fr 60px 1fr',
          gap: '8px',
          color: textMuted,
          background: headerBg,
          borderBottom: `1px solid ${rowBorder}`,
          fontSize: '10px',
          letterSpacing: '0.06em',
        }}
      >
        <span>Name</span>
        <span>Type</span>
        <span>Value</span>
      </div>

      {/* Variable rows */}
      <div className="flex-1 overflow-y-auto ide-scrollbar">
        {filtered.length === 0 ? (
          <div className="flex items-center justify-center py-8">
            <span className="text-xs" style={{ color: textMuted }}>No variables match filter</span>
          </div>
        ) : (
          filtered.map((v) => {
            const typeStyle = TYPE_COLORS[v.type] || { bg: 'rgba(107,114,128,0.15)', text: '#6B7280' };
            return (
              <div
                key={v.id}
                className="grid items-center px-3 py-1.5 border-b transition-colors duration-100"
                style={{
                  gridTemplateColumns: '1fr 60px 1fr',
                  gap: '8px',
                  borderColor: rowBorder,
                  background: v.changed
                    ? isDark ? 'rgba(79,195,247,0.05)' : 'rgba(79,195,247,0.08)'
                    : 'transparent',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = v.changed
                    ? isDark ? 'rgba(79,195,247,0.05)' : 'rgba(79,195,247,0.08)'
                    : 'transparent';
                }}
              >
                {/* Name */}
                <div className="flex items-center gap-1.5 min-w-0">
                  {v.changed && (
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" title="Changed in last run" />
                  )}
                  <span
                    className="font-mono text-xs truncate"
                    style={{ color: textPrimary, fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {v.name}
                  </span>
                </div>

                {/* Type badge */}
                <span
                  className="text-xs rounded px-1.5 py-0.5 font-mono text-center truncate"
                  style={{
                    background: typeStyle.bg,
                    color: typeStyle.text,
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '10px',
                  }}
                >
                  {v.type}
                </span>

                {/* Value */}
                <span
                  className="font-mono text-xs truncate"
                  style={{
                    color: typeStyle.text,
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '11px',
                  }}
                  title={v.value}
                >
                  {v.value}
                </span>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div
        className="px-3 py-1.5 border-t flex-shrink-0 flex items-center justify-between"
        style={{ borderColor: rowBorder, background: headerBg }}
      >
        <span className="text-xs" style={{ color: textMuted }}>
          {filtered.length} of {variables.length} variables
        </span>
        <span className="text-xs" style={{ color: textMuted }}>
          {variables.filter((v) => v.changed).length} changed
        </span>
      </div>
    </div>
  );
}