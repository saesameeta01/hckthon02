'use client';
import React, { useEffect, useRef } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import type { Theme, ExecutionStep } from './IDEShell';

interface Props {
  theme: Theme;
  steps: ExecutionStep[];
  activeStep: number;
  onStepSelect: (step: number) => void;
  hasRun: boolean;
}

const ACTION_COLORS: Record<string, string> = {
  'Function defined':   '#82AAFF',
  'Variable assigned':  '#C3E88D',
  'Function call':      '#C792EA',
  'Loop started':       '#F78C6C',
  'Comparison':         '#4FC3F7',
  'Swap executed':      '#F0A500',
  'Condition check':    '#CE93D8',
  'Return statement':   '#80CBC4',
};

export default function ExecutionStepsPanel({ theme, steps, activeStep, onStepSelect, hasRun }: Props) {
  const isDark = theme === 'dark';
  const activeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeStep]);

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
          <Zap size={22} style={{ color: '#4FC3F7' }} />
        </div>
        <p className="text-sm font-medium text-center" style={{ color: textPrimary }}>
          No execution trace
        </p>
        <p className="text-xs text-center" style={{ color: textMuted }}>
          Run your code to see step-by-step execution
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: panelBg }}>
      {/* Header */}
      <div
        className="px-3 py-2 border-b flex items-center justify-between flex-shrink-0"
        style={{ borderColor: rowBorder, background: headerBg }}
      >
        <span className="text-xs font-semibold" style={{ color: textMuted, fontSize: '10px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          Execution Trace
        </span>
        <span
          className="text-xs font-mono px-2 py-0.5 rounded"
          style={{ background: isDark ? '#1E2030' : '#FFFFFF', color: '#4FC3F7', border: `1px solid ${rowBorder}` }}
        >
          {steps.length} steps
        </span>
      </div>

      {/* Steps */}
      <div className="flex-1 overflow-y-auto ide-scrollbar py-1">
        {steps.map((step, si) => {
          const isActive = step.step === activeStep + 1;
          const isPast = step.step < activeStep + 1;
          const actionColor = ACTION_COLORS[step.action] || '#94A3B8';

          return (
            <div
              key={step.id}
              ref={isActive ? activeRef : null}
              onClick={() => onStepSelect(si)}
              className="flex gap-2.5 px-3 py-2 cursor-pointer border-b transition-colors duration-100"
              style={{
                borderColor: rowBorder,
                background: isActive
                  ? isDark ? 'rgba(79,195,247,0.08)' : 'rgba(79,195,247,0.1)'
                  : 'transparent',
                borderLeft: isActive ? '2px solid #4FC3F7' : '2px solid transparent',
                opacity: isPast ? 0.55 : 1,
              }}
              onMouseEnter={(e) => {
                if (!isActive) (e.currentTarget as HTMLDivElement).style.background = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) (e.currentTarget as HTMLDivElement).style.background = 'transparent';
              }}
            >
              {/* Step number */}
              <div
                className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center text-xs font-mono font-bold mt-0.5"
                style={{
                  background: isActive
                    ? '#4FC3F7' : isDark ?'#1E2030' : '#E8E8E8',
                  color: isActive ? '#0F172A' : textMuted,
                  fontSize: '10px',
                }}
              >
                {step.step}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span
                    className="text-xs font-medium"
                    style={{ color: actionColor }}
                  >
                    {step.action}
                  </span>
                  <span
                    className="text-xs px-1 rounded"
                    style={{ background: isDark ? '#1E2030' : '#E8E8E8', color: textMuted, fontSize: '10px' }}
                  >
                    L{step.line}
                  </span>
                  <span
                    className="text-xs px-1 rounded"
                    style={{
                      background: step.scope === 'global' ?'rgba(206,147,216,0.15)' : 'rgba(79,195,247,0.12)',
                      color: step.scope === 'global' ? '#CE93D8' : '#4FC3F7',
                      fontSize: '10px',
                    }}
                  >
                    {step.scope}
                  </span>
                </div>
                <p
                  className="text-xs font-mono truncate"
                  style={{ color: textMuted, fontFamily: 'JetBrains Mono, monospace', fontSize: '11px' }}
                  title={step.note}
                >
                  {step.note}
                </p>
              </div>

              {isActive && (
                <ArrowRight size={12} className="flex-shrink-0 mt-1" style={{ color: '#4FC3F7' }} />
              )}
            </div>
          );
        })}
      </div>

      {/* Navigation footer */}
      <div
        className="px-3 py-2 border-t flex items-center justify-between flex-shrink-0"
        style={{ borderColor: rowBorder, background: headerBg }}
      >
        <button
          onClick={() => onStepSelect(Math.max(0, activeStep - 1))}
          disabled={activeStep === 0}
          className="px-3 py-1 rounded text-xs font-medium transition-all duration-100 active:scale-95 disabled:opacity-40"
          style={{
            background: isDark ? '#1E2030' : '#E8E8E8',
            color: textPrimary,
            border: `1px solid ${rowBorder}`,
          }}
        >
          ← Prev
        </button>
        <span className="text-xs font-mono" style={{ color: textMuted }}>
          {activeStep + 1} / {steps.length}
        </span>
        <button
          onClick={() => onStepSelect(Math.min(steps.length - 1, activeStep + 1))}
          disabled={activeStep === steps.length - 1}
          className="px-3 py-1 rounded text-xs font-medium transition-all duration-100 active:scale-95 disabled:opacity-40"
          style={{
            background: isDark ? '#1E2030' : '#E8E8E8',
            color: textPrimary,
            border: `1px solid ${rowBorder}`,
          }}
        >
          Next →
        </button>
      </div>
    </div>
  );
}