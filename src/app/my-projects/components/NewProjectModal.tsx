'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { X, FolderPlus, Terminal } from 'lucide-react';

interface Props {
  theme: 'dark' | 'light';
  onClose: () => void;
  onCreate: (name: string, description: string) => void;
}

interface FormValues {
  name: string;
  description: string;
}

const TEMPLATES = [
  { id: 'tpl-blank',     label: 'Blank Python file',       desc: 'Start from scratch with an empty main.py' },
  { id: 'tpl-algo',      label: 'Algorithm starter',       desc: 'Pre-loaded with a sorting function template' },
  { id: 'tpl-class',     label: 'OOP starter',             desc: 'Class definition with __init__ and methods' },
  { id: 'tpl-ds',        label: 'Data structures',         desc: 'Stack and Queue implementations ready to edit' },
];

export default function NewProjectModal({ theme, onClose, onCreate }: Props) {
  const isDark = theme === 'dark';
  const overlayRef = useRef<HTMLDivElement>(null);
  const [selectedTemplate, setSelectedTemplate] = React.useState('tpl-blank');
  const [isCreating, setIsCreating] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormValues>({
    defaultValues: { name: '', description: '' },
  });

  const nameValue = watch('name');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const onSubmit = async (data: FormValues) => {
    setIsCreating(true);
    // TODO: Connect to Supabase — insert new project row for current user
    await new Promise((r) => setTimeout(r, 900));
    onCreate(data.name, data.description);
    toast.success(`Project "${data.name.toLowerCase().replace(/\s+/g, '_')}" created`);
    setIsCreating(false);
  };

  const modalBg = isDark ? '#1A1D2E' : '#FFFFFF';
  const borderColor = isDark ? '#2A2D3E' : '#E0E0E0';
  const textPrimary = isDark ? '#E2E8F0' : '#1E1E2E';
  const textMuted = isDark ? '#6B7280' : '#9CA3AF';
  const inputBg = isDark ? '#12151F' : '#F8F8F8';

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div
        className="w-full max-w-lg rounded-2xl border shadow-2xl animate-fade-in"
        style={{ background: modalBg, borderColor }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor }}>
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(79,195,247,0.12)' }}
            >
              <FolderPlus size={16} style={{ color: '#4FC3F7' }} />
            </div>
            <div>
              <h2 className="text-base font-semibold" style={{ color: textPrimary }}>
                New Python Project
              </h2>
              <p className="text-xs" style={{ color: textMuted }}>
                Create a new workspace to save and run Python files
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg transition-colors"
            style={{ color: textMuted }}
            onMouseEnter={(e) => (e.currentTarget.style.background = isDark ? '#2A2D3E' : '#F3F4F6')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="px-6 py-5 flex flex-col gap-4">
            {/* Project name */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: textPrimary }}>
                Project name
                <span className="text-red-400 ml-1">*</span>
              </label>
              <p className="text-xs mb-2" style={{ color: textMuted }}>
                Use lowercase letters, numbers and underscores. Spaces are auto-converted.
              </p>
              <div className="relative">
                <input
                  type="text"
                  placeholder="my_python_project"
                  {...register('name', {
                    required: 'Project name is required',
                    minLength: { value: 2, message: 'Minimum 2 characters' },
                    maxLength: { value: 40, message: 'Maximum 40 characters' },
                    pattern: {
                      value: /^[a-zA-Z0-9_ ]+$/,
                      message: 'Only letters, numbers, spaces and underscores',
                    },
                  })}
                  className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all font-mono"
                  style={{
                    background: inputBg,
                    border: `1px solid ${errors.name ? '#F87171' : borderColor}`,
                    color: textPrimary,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = errors.name ? '#F87171' : '#4FC3F7')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = errors.name ? '#F87171' : borderColor)}
                />
                {nameValue && (
                  <div
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono"
                    style={{ color: textMuted }}
                  >
                    → {nameValue.toLowerCase().replace(/\s+/g, '_')}
                  </div>
                )}
              </div>
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: textPrimary }}>
                Description
                <span className="text-xs font-normal ml-2" style={{ color: textMuted }}>(optional)</span>
              </label>
              <textarea
                rows={2}
                placeholder="What will you build in this project?"
                {...register('description', { maxLength: { value: 160, message: 'Maximum 160 characters' } })}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all resize-none"
                style={{
                  background: inputBg,
                  border: `1px solid ${errors.description ? '#F87171' : borderColor}`,
                  color: textPrimary,
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#4FC3F7')}
                onBlur={(e) => (e.currentTarget.style.borderColor = errors.description ? '#F87171' : borderColor)}
              />
              {errors.description && (
                <p className="mt-1.5 text-xs text-red-400">{errors.description.message}</p>
              )}
            </div>

            {/* Template picker */}
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: textPrimary }}>
                Starter template
              </label>
              <div className="grid grid-cols-2 gap-2">
                {TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedTemplate(tpl.id)}
                    className="flex flex-col items-start gap-0.5 px-3 py-2.5 rounded-lg border text-left transition-all duration-100"
                    style={{
                      background: selectedTemplate === tpl.id
                        ? isDark ? 'rgba(79,195,247,0.08)' : 'rgba(14,165,233,0.06)'
                        : inputBg,
                      borderColor: selectedTemplate === tpl.id ? '#4FC3F7' : borderColor,
                    }}
                  >
                    <span className="text-xs font-medium" style={{ color: selectedTemplate === tpl.id ? '#4FC3F7' : textPrimary }}>
                      {tpl.label}
                    </span>
                    <span className="text-xs leading-snug" style={{ color: textMuted }}>
                      {tpl.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t" style={{ borderColor }}>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 active:scale-95"
              style={{
                background: isDark ? '#1E2130' : '#F3F4F6',
                color: textMuted,
                border: `1px solid ${borderColor}`,
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isCreating}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 active:scale-95 disabled:opacity-60"
              style={{ background: '#0EA5E9', color: '#0F172A', minWidth: '130px', justifyContent: 'center' }}
            >
              {isCreating ? (
                <div className="w-4 h-4 border-2 border-slate-900/30 border-t-slate-900 rounded-full animate-spin" />
              ) : (
                <>
                  <Terminal size={14} />
                  Create Project
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}