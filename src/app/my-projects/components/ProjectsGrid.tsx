'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Clock, FileCode, Play, Trash2, Pin, PinOff,
  MoreVertical, AlertCircle, CheckCircle2, Edit3,
  FolderOpen, Code2,
} from 'lucide-react';
import type { Project } from './MyProjectsShell';

interface Props {
  theme: 'dark' | 'light';
  projects: Project[];
  onDelete: (id: string) => void;
  onPin: (id: string) => void;
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

const STATUS_CONFIG = {
  active: { label: 'Active', color: '#34D399', bg: 'rgba(52,211,153,0.12)', Icon: CheckCircle2 },
  error:  { label: 'Error',  color: '#F87171', bg: 'rgba(248,113,113,0.12)', Icon: AlertCircle },
  draft:  { label: 'Draft',  color: '#FBBF24', bg: 'rgba(251,191,36,0.12)',  Icon: Edit3 },
};

const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  algorithms:         { bg: 'rgba(130,170,255,0.12)', text: '#82AAFF' },
  sorting:            { bg: 'rgba(130,170,255,0.12)', text: '#82AAFF' },
  recursion:          { bg: 'rgba(199,146,234,0.12)', text: '#C792EA' },
  'dynamic-programming': { bg: 'rgba(199,146,234,0.12)', text: '#C792EA' },
  'data-structures':  { bg: 'rgba(79,195,247,0.12)',  text: '#4FC3F7' },
  cs101:              { bg: 'rgba(79,195,247,0.12)',  text: '#4FC3F7' },
  game:               { bg: 'rgba(240,165,0,0.12)',   text: '#F0A500' },
  beginner:           { bg: 'rgba(240,165,0,0.12)',   text: '#F0A500' },
  data:               { bg: 'rgba(52,211,153,0.12)',  text: '#34D399' },
  files:              { bg: 'rgba(52,211,153,0.12)',  text: '#34D399' },
  security:           { bg: 'rgba(248,113,113,0.12)', text: '#F87171' },
  utils:              { bg: 'rgba(128,203,196,0.12)', text: '#80CBC4' },
  math:               { bg: 'rgba(206,147,216,0.12)', text: '#CE93D8' },
  'linear-algebra':   { bg: 'rgba(206,147,216,0.12)', text: '#CE93D8' },
  nlp:                { bg: 'rgba(255,204,128,0.12)', text: '#FFCC80' },
  text:               { bg: 'rgba(255,204,128,0.12)', text: '#FFCC80' },
};

function ProjectCard({
  project, theme, onDelete, onPin,
}: {
  project: Project;
  theme: 'dark' | 'light';
  onDelete: (id: string) => void;
  onPin: (id: string) => void;
}) {
  const router = useRouter();
  const isDark = theme === 'dark';
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const statusCfg = STATUS_CONFIG[project.status];
  const StatusIcon = statusCfg.Icon;

  const cardBg = isDark ? '#141720' : '#FFFFFF';
  const cardBorder = isDark ? '#2A2D3E' : '#E4E4E4';
  const textPrimary = isDark ? '#E2E8F0' : '#1E1E2E';
  const textMuted = isDark ? '#6B7280' : '#9CA3AF';
  const metaBg = isDark ? '#1E2130' : '#F5F5F5';

  const handleOpen = () => {
    router.push('/python-ide');
  };

  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    onDelete(project.id);
    toast.success(`"${project.name}" deleted`);
    setConfirmDelete(false);
    setMenuOpen(false);
  };

  const handlePin = () => {
    onPin(project.id);
    toast.success(project.pinned ? 'Project unpinned' : 'Project pinned');
    setMenuOpen(false);
  };

  return (
    <div
      className="rounded-xl border flex flex-col transition-all duration-150 group relative"
      style={{
        background: cardBg,
        borderColor: project.status === 'error' ? 'rgba(248,113,113,0.3)' : cardBorder,
        boxShadow: isDark ? '0 1px 3px rgba(0,0,0,0.4)' : '0 1px 3px rgba(0,0,0,0.08)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          project.status === 'error' ? 'rgba(248,113,113,0.5)' : isDark ? '#4FC3F7' : '#0EA5E9';
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          isDark ? '0 4px 16px rgba(0,0,0,0.5)' : '0 4px 16px rgba(0,0,0,0.12)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor =
          project.status === 'error' ? 'rgba(248,113,113,0.3)' : cardBorder;
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          isDark ? '0 1px 3px rgba(0,0,0,0.4)' : '0 1px 3px rgba(0,0,0,0.08)';
      }}
    >
      {/* Card header */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          {/* Project icon + name */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background: project.status === 'error' ?'rgba(248,113,113,0.12)' : isDark ?'rgba(79,195,247,0.1)' : 'rgba(14,165,233,0.1)',
              }}
            >
              <Code2
                size={16}
                style={{ color: project.status === 'error' ? '#F87171' : '#4FC3F7' }}
              />
            </div>
            <div className="min-w-0">
              <h3
                className="font-semibold text-sm truncate font-mono"
                style={{ color: textPrimary, fontFamily: 'JetBrains Mono, monospace' }}
                title={project.name}
              >
                {project.name}
              </h3>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {project.pinned && (
              <Pin size={12} style={{ color: '#F0A500' }} />
            )}

            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setMenuOpen((v) => !v); setConfirmDelete(false); }}
                className="p-1.5 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                style={{ color: textMuted }}
                onMouseEnter={(e) => (e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <MoreVertical size={14} />
              </button>

              {menuOpen && (
                <div
                  className="absolute right-0 top-full mt-1 w-44 rounded-xl border shadow-xl z-50 py-1 animate-fade-in"
                  style={{
                    background: isDark ? '#1A1D2E' : '#FFFFFF',
                    borderColor: isDark ? '#2A2D3E' : '#E0E0E0',
                  }}
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); handleOpen(); setMenuOpen(false); }}
                    className="flex items-center gap-2.5 w-full px-3 py-2 text-xs transition-colors"
                    style={{ color: textPrimary }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = isDark ? '#2A2D3E' : '#F3F4F6')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <FolderOpen size={13} />
                    Open in IDE
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handlePin(); }}
                    className="flex items-center gap-2.5 w-full px-3 py-2 text-xs transition-colors"
                    style={{ color: textPrimary }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = isDark ? '#2A2D3E' : '#F3F4F6')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    {project.pinned ? <PinOff size={13} /> : <Pin size={13} />}
                    {project.pinned ? 'Unpin project' : 'Pin project'}
                  </button>
                  <div className="border-t my-1" style={{ borderColor: isDark ? '#2A2D3E' : '#E0E0E0' }} />
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(); }}
                    className="flex items-center gap-2.5 w-full px-3 py-2 text-xs transition-colors"
                    style={{ color: confirmDelete ? '#FFFFFF' : '#F87171', background: confirmDelete ? '#EF4444' : 'transparent' }}
                    onMouseEnter={(e) => {
                      if (!confirmDelete) (e.currentTarget.style.background = isDark ? '#2A2D3E' : '#F3F4F6');
                    }}
                    onMouseLeave={(e) => {
                      if (!confirmDelete) (e.currentTarget.style.background = 'transparent');
                    }}
                  >
                    <Trash2 size={13} />
                    {confirmDelete ? 'Click again to confirm' : 'Delete project'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <p
          className="text-xs leading-relaxed line-clamp-2 mb-3"
          style={{ color: textMuted }}
        >
          {project.description}
        </p>

        {/* Tags */}
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {project.tags.slice(0, 3).map((tag) => {
              const tagStyle = TAG_COLORS[tag] || { bg: 'rgba(107,114,128,0.12)', text: '#6B7280' };
              return (
                <span
                  key={`tag-${project.id}-${tag}`}
                  className="px-1.5 py-0.5 rounded text-xs"
                  style={{ background: tagStyle.bg, color: tagStyle.text, fontSize: '10px' }}
                >
                  {tag}
                </span>
              );
            })}
            {project.tags.length > 3 && (
              <span className="px-1.5 py-0.5 rounded text-xs" style={{ color: textMuted, fontSize: '10px' }}>
                +{project.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Status badge */}
        <div className="flex items-center gap-1.5">
          <span
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ background: statusCfg.bg, color: statusCfg.color }}
          >
            <StatusIcon size={10} />
            {statusCfg.label}
          </span>
          <span
            className="text-xs px-2 py-0.5 rounded-full font-medium"
            style={{ background: isDark ? 'rgba(130,170,255,0.1)' : 'rgba(14,165,233,0.08)', color: '#82AAFF', fontSize: '10px' }}
          >
            Python 3.11
          </span>
        </div>
      </div>

      {/* Metadata bar */}
      <div
        className="px-4 py-2.5 border-t flex items-center gap-3 flex-wrap"
        style={{ borderColor: isDark ? '#2A2D3E' : '#EEEEEE', background: metaBg, borderRadius: '0 0 12px 12px' }}
      >
        <div className="flex items-center gap-1" style={{ color: textMuted }}>
          <FileCode size={11} />
          <span className="text-xs">{project.fileCount} {project.fileCount === 1 ? 'file' : 'files'}</span>
        </div>
        <div className="flex items-center gap-1" style={{ color: textMuted }}>
          <span className="text-xs font-mono" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            {project.linesOfCode} lines
          </span>
        </div>
        <div className="flex items-center gap-1 ml-auto" style={{ color: textMuted }}>
          <Clock size={11} />
          <span className="text-xs">{timeAgo(project.lastModified)}</span>
        </div>
      </div>

      {/* Open button — appears on hover */}
      <div
        className="absolute inset-0 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none"
        style={{ background: 'transparent' }}
      >
        <button
          className="pointer-events-auto flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold
                     transition-all duration-150 active:scale-95 shadow-lg"
          style={{ background: '#0EA5E9', color: '#0F172A' }}
          onClick={handleOpen}
        >
          <Play size={14} fill="currentColor" />
          Open in IDE
        </button>
      </div>
    </div>
  );
}

export default function ProjectsGrid({ theme, projects, onDelete, onPin }: Props) {
  const isDark = theme === 'dark';

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: isDark ? '#1E2130' : '#EBEBEB' }}
        >
          <FolderOpen size={28} style={{ color: '#4FC3F7' }} />
        </div>
        <div className="text-center">
          <p className="text-base font-semibold mb-1" style={{ color: isDark ? '#E2E8F0' : '#1E1E2E' }}>
            No projects found
          </p>
          <p className="text-sm" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>
            Try adjusting your search or filter, or create a new Python project to get started.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          theme={theme}
          onDelete={onDelete}
          onPin={onPin}
        />
      ))}
    </div>
  );
}