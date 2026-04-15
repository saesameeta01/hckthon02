'use client';
import React, { useRef, useEffect, useState } from 'react';
import { Terminal, Trash2, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';
import type { Theme, OutputLine } from './IDEShell';

interface Props {
  theme: Theme;
  lines: OutputLine[];
  hasRun: boolean;
}

export default function OutputPanel({ theme, lines, hasRun }: Props) {
  const isDark = theme === 'dark';
  const bottomRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [lines]);

  const panelBg = isDark ? '#0D1117' : '#1E1E2E';
  const rowBorder = isDark ? '#1E2130' : '#2A2D3E';
  const headerBg = isDark ? '#181B2A' : '#252836';

  const copyOutput = async () => {
    const text = lines.map((l) => l.content).join('\n');
    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('Output copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  if (!hasRun) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full gap-3 px-6"
        style={{ background: panelBg }}
      >
        <Terminal size={24} style={{ color: '#4FC3F7' }} />
        <p className="text-sm font-medium text-center" style={{ color: '#94A3B8' }}>
          Output will appear here
        </p>
        <p className="text-xs text-center" style={{ color: '#6B7280' }}>
          Press Run to execute your Python code
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: panelBg }}>
      {/* Header */}
      <div
        className="flex items-center justify-between px-3 py-1.5 border-b flex-shrink-0"
        style={{ borderColor: rowBorder, background: headerBg }}
      >
        <div className="flex items-center gap-2">
          <Terminal size={12} style={{ color: '#4FC3F7' }} />
          <span className="text-xs font-semibold" style={{ color: '#6B7280', fontSize: '10px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Output
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={copyOutput}
            className="p-1.5 rounded transition-colors"
            title="Copy output"
            style={{ color: '#6B7280' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#94A3B8')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7280')}
          >
            {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
          </button>
          <button
            className="p-1.5 rounded transition-colors"
            title="Clear output"
            style={{ color: '#6B7280' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#F87171')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7280')}
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>

      {/* Output lines */}
      <div className="flex-1 overflow-y-auto ide-scrollbar p-3">
        {lines.map((line) => {
          let color = '#CDD6F4';
          if (line.type === 'stderr') color = '#F87171';
          if (line.type === 'info') color = '#4FC3F7';

          const isPattern = /^\*+$/.test(line.content.trim());

          return (
            <div
              key={line.id}
              className="font-mono leading-relaxed"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: isPattern ? '14px' : '12px',
                color,
                letterSpacing: isPattern ? '2px' : 'normal',
                paddingBottom: '1px',
              }}
            >
              {line.type === 'info' && (
                <span style={{ color: '#4B5563', marginRight: '4px' }}>{'>'}</span>
              )}
              {line.content}
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Stats footer */}
      <div
        className="px-3 py-1.5 border-t flex items-center gap-3 flex-shrink-0"
        style={{ borderColor: rowBorder, background: headerBg }}
      >
        <span className="text-xs" style={{ color: '#4FC3F7', fontFamily: 'JetBrains Mono, monospace' }}>
          ✓ exit code 0
        </span>
        <span className="text-xs" style={{ color: '#6B7280' }}>
          {lines.filter((l) => l.type === 'stdout').length} lines output
        </span>
        <span className="text-xs" style={{ color: '#6B7280' }}>
          12 steps traced
        </span>
      </div>
    </div>
  );
}