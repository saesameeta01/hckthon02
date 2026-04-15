'use client';
import React, { useState, useRef } from 'react';
import { X, AlertCircle } from 'lucide-react';
import type { Theme, FileNode } from './IDEShell';

interface Props {
  theme: Theme;
  code: string;
  onChange: (code: string) => void;
  openTabs: string[];
  activeFileId: string;
  onTabSelect: (id: string) => void;
  onTabClose: (id: string) => void;
  files: FileNode[];
  isRunning: boolean;
}

function findFile(files: FileNode[], id: string): FileNode | null {
  for (const f of files) {
    if (f.id === id) return f;
    if (f.children) {
      const found = findFile(f.children, id);
      if (found) return found;
    }
  }
  return null;
}

// Simple syntax highlighter that returns JSX spans
function highlightPython(line: string): React.ReactNode[] {
  const KEYWORDS = /\b(def|class|return|if|elif|else|for|while|in|not|and|or|import|from|as|pass|break|continue|True|False|None|lambda|yield|with|try|except|finally|raise|del|global|nonlocal|assert)\b/g;
  const BUILTINS = /\b(print|len|range|input|int|str|float|list|dict|set|tuple|type|isinstance|enumerate|zip|map|filter|sorted|reversed|sum|min|max|abs|round|open|append|extend|pop|copy)\b/g;
  const STRING_DQ = /"[^"]*"/g;
  const STRING_SQ = /'[^']*'/g;
  const COMMENT = /#.*/g;
  const NUMBER = /\b\d+(\.\d+)?\b/g;

  const tokens: Array<{ start: number; end: number; type: string; text: string }> = [];

  const addMatches = (regex: RegExp, type: string) => {
    let m;
    const r = new RegExp(regex.source, regex.flags);
    while ((m = r.exec(line)) !== null) {
      tokens.push({ start: m.index, end: m.index + m[0].length, type, text: m[0] });
    }
  };

  addMatches(COMMENT, 'comment');
  addMatches(STRING_DQ, 'string');
  addMatches(STRING_SQ, 'string');
  addMatches(KEYWORDS, 'keyword');
  addMatches(BUILTINS, 'builtin');
  addMatches(NUMBER, 'number');

  // Sort and remove overlaps
  tokens.sort((a, b) => a.start - b.start);
  const filtered: typeof tokens = [];
  let cursor = 0;
  for (const tok of tokens) {
    if (tok.start >= cursor) {
      filtered.push(tok);
      cursor = tok.end;
    }
  }

  const colorMap: Record<string, string> = {
    keyword: '#C792EA',
    string: '#C3E88D',
    comment: '#546E7A',
    builtin: '#82AAFF',
    number: '#F78C6C',
  };

  const result: React.ReactNode[] = [];
  let pos = 0;
  filtered.forEach((tok, ti) => {
    if (tok.start > pos) {
      result.push(<span key={`plain-${ti}`}>{line.slice(pos, tok.start)}</span>);
    }
    result.push(
      <span key={`tok-${ti}`} style={{ color: colorMap[tok.type] }}>
        {tok.text}
      </span>
    );
    pos = tok.end;
  });
  if (pos < line.length) {
    result.push(<span key="plain-end">{line.slice(pos)}</span>);
  }
  return result;
}

export default function CodeEditorPanel({
  theme, code, onChange, openTabs, activeFileId,
  onTabSelect, onTabClose, files, isRunning,
}: Props) {
  const isDark = theme === 'dark';
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [cursorLine, setCursorLine] = useState(1);

  const lines = code.split('\n');
  const activeFile = findFile(files, activeFileId);

  // Error lines for the active file
  const errorLines = new Set<number>();
  if (activeFile?.hasError && activeFile.errorLine) {
    errorLines.add(activeFile.errorLine);
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = e.currentTarget;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const newVal = code.substring(0, start) + '    ' + code.substring(end);
      onChange(newVal);
      setTimeout(() => {
        ta.selectionStart = ta.selectionEnd = start + 4;
      }, 0);
    }
  };

  const handleSelect = (e: React.SyntheticEvent<HTMLTextAreaElement>) => {
    const ta = e.currentTarget;
    const textBefore = code.substring(0, ta.selectionStart);
    setCursorLine(textBefore.split('\n').length);
  };

  const editorBg = isDark ? '#1E2030' : '#FAFAFA';
  const gutterBg = isDark ? '#181B2A' : '#F0F0F0';
  const lineColor = isDark ? '#4A4F6A' : '#BBBBBB';
  const textColor = isDark ? '#CDD6F4' : '#383A42';

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: editorBg }}>
      {/* Tabs */}
      <div
        className="flex items-center border-b flex-shrink-0 overflow-x-auto ide-scrollbar"
        style={{
          borderColor: isDark ? '#2A2D3E' : '#E0E0E0',
          background: isDark ? '#181B2A' : '#EBEBEB',
          minHeight: '36px',
        }}
      >
        {openTabs.map((tabId) => {
          const f = findFile(files, tabId);
          if (!f) return null;
          const isActive = tabId === activeFileId;
          return (
            <div
              key={`tab-${tabId}`}
              className="flex items-center gap-2 px-4 text-xs cursor-pointer flex-shrink-0 group"
              style={{
                height: '36px',
                background: isActive
                  ? isDark ? '#1E2030' : '#FAFAFA' :'transparent',
                borderTop: isActive ? '2px solid #4FC3F7' : '2px solid transparent',
                borderRight: `1px solid ${isDark ? '#2A2D3E' : '#E0E0E0'}`,
                color: isActive
                  ? isDark ? '#CDD6F4' : '#1E1E2E' : isDark ?'#6B7280' : '#9CA3AF',
              }}
              onClick={() => onTabSelect(tabId)}
            >
              {f.hasError && <AlertCircle size={11} className="text-red-400 flex-shrink-0" />}
              <span className="truncate max-w-[120px]">{f.name}</span>
              <button
                onClick={(e) => { e.stopPropagation(); onTabClose(tabId); }}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-white/10"
              >
                <X size={11} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Editor area */}
      <div className="flex-1 overflow-auto ide-scrollbar relative">
        {isRunning && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center"
            style={{ background: isDark ? 'rgba(30,32,48,0.7)' : 'rgba(250,250,250,0.7)' }}
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-sky-400/30 border-t-sky-400 rounded-full animate-spin" />
              <span className="text-sm font-medium" style={{ color: '#4FC3F7' }}>Executing…</span>
            </div>
          </div>
        )}

        <div className="flex min-h-full" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', lineHeight: '21px' }}>
          {/* Gutter */}
          <div
            className="flex-shrink-0 select-none text-right pr-3 pt-3 pb-3"
            style={{
              background: gutterBg,
              color: lineColor,
              minWidth: '48px',
              borderRight: `1px solid ${isDark ? '#2A2D3E' : '#E0E0E0'}`,
            }}
          >
            {lines.map((_, li) => {
              const lineNum = li + 1;
              const isError = errorLines.has(lineNum);
              const isCurrent = lineNum === cursorLine;
              return (
                <div
                  key={`gutter-${li}`}
                  className="px-2 relative"
                  style={{
                    color: isCurrent ? '#4FC3F7' : isError ? '#F87171' : lineColor,
                    background: isError ? 'rgba(248,113,113,0.1)' : 'transparent',
                    borderLeft: isError ? '2px solid #F87171' : '2px solid transparent',
                  }}
                >
                  {isError && (
                    <span
                      className="absolute left-0 top-0.5 text-red-400"
                      title="SyntaxError: expected ':'"
                    >
                      ●
                    </span>
                  )}
                  {lineNum}
                </div>
              );
            })}
          </div>

          {/* Highlighted code overlay + textarea */}
          <div className="flex-1 relative pt-3 pb-3 pl-4">
            {/* Rendered highlight layer */}
            <div
              className="absolute inset-0 pt-3 pb-3 pl-4 pr-4 pointer-events-none whitespace-pre"
              aria-hidden="true"
              style={{ color: textColor }}
            >
              {lines.map((line, li) => {
                const lineNum = li + 1;
                const isError = errorLines.has(lineNum);
                return (
                  <div
                    key={`hl-line-${li}`}
                    style={{
                      background: isError ? 'rgba(248,113,113,0.08)' : 'transparent',
                      minHeight: '21px',
                    }}
                  >
                    {highlightPython(line)}
                    {'\n'}
                  </div>
                );
              })}
            </div>

            {/* Actual textarea (transparent, on top) */}
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={handleKeyDown}
              onSelect={handleSelect}
              spellCheck={false}
              className="absolute inset-0 w-full h-full pt-3 pb-3 pl-4 pr-4 resize-none outline-none bg-transparent caret-sky-400 ide-scrollbar"
              style={{
                color: 'transparent',
                caretColor: '#4FC3F7',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '13px',
                lineHeight: '21px',
                zIndex: 1,
              }}
            />
          </div>
        </div>
      </div>

      {/* Error tooltip for active errors */}
      {activeFile?.hasError && (
        <div
          className="flex items-center gap-2 px-4 py-2 border-t text-xs flex-shrink-0"
          style={{
            borderColor: isDark ? '#2A2D3E' : '#E0E0E0',
            background: isDark ? '#2D1B1B' : '#FFF5F5',
            color: '#F87171',
          }}
        >
          <AlertCircle size={13} />
          <span>
            <strong>SyntaxError</strong> on line {activeFile.errorLine}: expected &apos;:&apos; after condition — check your{' '}
            <code className="font-mono bg-red-400/10 px-1 rounded">elif</code> statement
          </span>
        </div>
      )}
    </div>
  );
}