'use client';
import React, { useState } from 'react';
import { ChevronRight, ChevronDown, FileCode, Folder, FolderOpen, FilePlus, FolderPlus, RefreshCw,  } from 'lucide-react';
import type { Theme, FileNode } from './IDEShell';

interface Props {
  theme: Theme;
  files: FileNode[];
  activeFileId: string;
  onFileSelect: (id: string, content: string) => void;
}

function FileTreeNode({
  node, depth, theme, activeFileId, onFileSelect, expandedFolders, toggleFolder,
}: {
  node: FileNode;
  depth: number;
  theme: Theme;
  activeFileId: string;
  onFileSelect: (id: string, content: string) => void;
  expandedFolders: Set<string>;
  toggleFolder: (id: string) => void;
}) {
  const isDark = theme === 'dark';
  const isActive = activeFileId === node.id;
  const isExpanded = expandedFolders.has(node.id);

  if (node.type === 'folder') {
    return (
      <div>
        <button
          onClick={() => toggleFolder(node.id)}
          className="flex items-center gap-1 w-full py-0.5 pr-2 rounded text-xs font-medium transition-colors duration-100 group"
          style={{
            paddingLeft: `${8 + depth * 12}px`,
            color: isDark ? '#94A3B8' : '#6B7280',
            background: 'transparent',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
        >
          {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          {isExpanded ? (
            <FolderOpen size={14} style={{ color: '#F0A500' }} />
          ) : (
            <Folder size={14} style={{ color: '#F0A500' }} />
          )}
          <span className="ml-1 truncate">{node.name}</span>
        </button>
        {isExpanded && node.children?.map((child) => (
          <FileTreeNode
            key={child.id}
            node={child}
            depth={depth + 1}
            theme={theme}
            activeFileId={activeFileId}
            onFileSelect={onFileSelect}
            expandedFolders={expandedFolders}
            toggleFolder={toggleFolder}
          />
        ))}
      </div>
    );
  }

  return (
    <button
      onClick={() => onFileSelect(node.id, node.content || '')}
      className="flex items-center gap-1.5 w-full py-0.5 pr-2 rounded text-xs transition-colors duration-100 group"
      style={{
        paddingLeft: `${8 + depth * 12}px`,
        background: isActive
          ? isDark ? 'rgba(79,195,247,0.12)' : 'rgba(79,195,247,0.15)'
          : 'transparent',
        color: isActive
          ? '#4FC3F7' : isDark ?'#94A3B8' : '#6B7280',
      }}
      onMouseEnter={(e) => {
        if (!isActive) e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
      }}
      onMouseLeave={(e) => {
        if (!isActive) e.currentTarget.style.background = 'transparent';
      }}
    >
      <span className="w-3 flex-shrink-0" />
      <FileCode size={13} style={{ color: node.hasError ? '#F87171' : '#82AAFF', flexShrink: 0 }} />
      <span className="truncate flex-1 text-left">{node.name}</span>
      {node.hasError && (
        <span
          className="flex-shrink-0 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold"
          style={{ background: '#F87171', color: '#0F1117', fontSize: '9px' }}
          title="Syntax error detected"
        >
          !
        </span>
      )}
    </button>
  );
}

export default function FileExplorer({ theme, files, activeFileId, onFileSelect }: Props) {
  const isDark = theme === 'dark';
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(['folder-algorithms', 'folder-data-structures'])
  );

  const toggleFolder = (id: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="flex flex-col h-full ide-scrollbar overflow-y-auto">
      {/* Explorer header */}
      <div
        className="flex items-center justify-between px-3 py-2 border-b flex-shrink-0"
        style={{ borderColor: isDark ? '#2A2D3E' : '#D8D8D8' }}
      >
        <span
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: isDark ? '#6B7280' : '#9CA3AF', fontSize: '10px' }}
        >
          Explorer
        </span>
        <div className="flex items-center gap-1">
          <button
            className="p-1 rounded transition-colors"
            title="New file"
            style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = isDark ? '#CDD6F4' : '#1E1E2E')}
            onMouseLeave={(e) => (e.currentTarget.style.color = isDark ? '#6B7280' : '#9CA3AF')}
          >
            <FilePlus size={13} />
          </button>
          <button
            className="p-1 rounded transition-colors"
            title="New folder"
            style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = isDark ? '#CDD6F4' : '#1E1E2E')}
            onMouseLeave={(e) => (e.currentTarget.style.color = isDark ? '#6B7280' : '#9CA3AF')}
          >
            <FolderPlus size={13} />
          </button>
          <button
            className="p-1 rounded transition-colors"
            title="Refresh"
            style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = isDark ? '#CDD6F4' : '#1E1E2E')}
            onMouseLeave={(e) => (e.currentTarget.style.color = isDark ? '#6B7280' : '#9CA3AF')}
          >
            <RefreshCw size={13} />
          </button>
        </div>
      </div>

      {/* Project name */}
      <div
        className="px-3 py-1.5 border-b"
        style={{ borderColor: isDark ? '#2A2D3E' : '#D8D8D8' }}
      >
        <div className="flex items-center gap-1.5">
          <ChevronDown size={11} style={{ color: isDark ? '#6B7280' : '#9CA3AF' }} />
          <span className="text-xs font-semibold truncate" style={{ color: isDark ? '#E2E8F0' : '#1E1E2E', fontSize: '11px' }}>
            BUBBLE_SORT_PROJECT
          </span>
        </div>
      </div>

      {/* File tree */}
      <div className="flex-1 py-1 px-1">
        {files.map((node) => (
          <FileTreeNode
            key={node.id}
            node={node}
            depth={0}
            theme={theme}
            activeFileId={activeFileId}
            onFileSelect={onFileSelect}
            expandedFolders={expandedFolders}
            toggleFolder={toggleFolder}
          />
        ))}
      </div>

      {/* Bottom section */}
      <div
        className="border-t px-3 py-2 flex-shrink-0"
        style={{ borderColor: isDark ? '#2A2D3E' : '#D8D8D8' }}
      >
        <div className="flex items-center gap-1.5 text-xs" style={{ color: isDark ? '#6B7280' : '#9CA3AF' }}>
          <span className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
          <span className="truncate">2 errors found</span>
        </div>
      </div>
    </div>
  );
}