'use client';
import React, { useState } from 'react';
import { Toaster } from 'sonner';
import ProjectsTopbar from './ProjectsTopbar';
import ProjectsGrid from './ProjectsGrid';
import NewProjectModal from './NewProjectModal';

export interface Project {
  id: string;
  name: string;
  description: string;
  fileCount: number;
  lastModified: string;
  lastRun: string | null;
  status: 'active' | 'error' | 'draft';
  linesOfCode: number;
  tags: string[];
  pinned: boolean;
}

const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-001',
    name: 'bubble_sort_project',
    description: 'Classic sorting algorithms implemented in Python with step-by-step execution tracing.',
    fileCount: 4,
    lastModified: '2026-04-15T16:30:00Z',
    lastRun: '2026-04-15T16:28:00Z',
    status: 'active',
    linesOfCode: 142,
    tags: ['algorithms', 'sorting'],
    pinned: true,
  },
  {
    id: 'proj-002',
    name: 'fibonacci_visualizer',
    description: 'Recursive and iterative Fibonacci implementations with memoization comparison.',
    fileCount: 2,
    lastModified: '2026-04-14T11:20:00Z',
    lastRun: '2026-04-14T11:18:00Z',
    status: 'active',
    linesOfCode: 78,
    tags: ['recursion', 'dynamic-programming'],
    pinned: true,
  },
  {
    id: 'proj-003',
    name: 'data_structures_lab',
    description: 'Stack, Queue, Linked List and Binary Tree implementations for CS101 homework.',
    fileCount: 6,
    lastModified: '2026-04-12T09:45:00Z',
    lastRun: '2026-04-12T09:40:00Z',
    status: 'error',
    linesOfCode: 315,
    tags: ['data-structures', 'cs101'],
    pinned: false,
  },
  {
    id: 'proj-004',
    name: 'text_adventure_game',
    description: 'A simple text-based adventure game using Python dictionaries and control flow.',
    fileCount: 3,
    lastModified: '2026-04-10T14:00:00Z',
    lastRun: null,
    status: 'draft',
    linesOfCode: 210,
    tags: ['game', 'beginner'],
    pinned: false,
  },
  {
    id: 'proj-005',
    name: 'csv_data_analyzer',
    description: 'Read and analyze CSV files, compute statistics and print formatted reports.',
    fileCount: 2,
    lastModified: '2026-04-08T17:15:00Z',
    lastRun: '2026-04-08T17:10:00Z',
    status: 'active',
    linesOfCode: 95,
    tags: ['data', 'files'],
    pinned: false,
  },
  {
    id: 'proj-006',
    name: 'password_generator',
    description: 'Generate secure passwords with custom length and character sets using the secrets module.',
    fileCount: 1,
    lastModified: '2026-04-06T10:00:00Z',
    lastRun: '2026-04-06T09:58:00Z',
    status: 'active',
    linesOfCode: 54,
    tags: ['security', 'utils'],
    pinned: false,
  },
  {
    id: 'proj-007',
    name: 'matrix_operations',
    description: 'Matrix multiplication, transposition and determinant computation without NumPy.',
    fileCount: 3,
    lastModified: '2026-04-03T13:30:00Z',
    lastRun: '2026-04-03T13:25:00Z',
    status: 'error',
    linesOfCode: 187,
    tags: ['math', 'linear-algebra'],
    pinned: false,
  },
  {
    id: 'proj-008',
    name: 'word_frequency_counter',
    description: 'Count word frequencies in a text file, display top-N words and generate a bar chart.',
    fileCount: 2,
    lastModified: '2026-03-30T08:00:00Z',
    lastRun: '2026-03-30T07:55:00Z',
    status: 'active',
    linesOfCode: 66,
    tags: ['nlp', 'text'],
    pinned: false,
  },
  {
    id: 'proj-009',
    name: 'number_guessing_game',
    description: 'Classic number guessing game with difficulty levels and score tracking.',
    fileCount: 1,
    lastModified: '2026-03-25T19:00:00Z',
    lastRun: null,
    status: 'draft',
    linesOfCode: 43,
    tags: ['game', 'beginner'],
    pinned: false,
  },
  {
    id: 'proj-010',
    name: 'prime_sieve',
    description: 'Sieve of Eratosthenes implementation to find all primes up to N efficiently.',
    fileCount: 1,
    lastModified: '2026-03-20T15:00:00Z',
    lastRun: '2026-03-20T14:58:00Z',
    status: 'active',
    linesOfCode: 38,
    tags: ['math', 'algorithms'],
    pinned: false,
  },
];

export default function MyProjectsShell() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'modified' | 'name' | 'lines' | 'files'>('modified');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'error' | 'draft'>('all');
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);

  const isDark = theme === 'dark';

  const filtered = projects
    .filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.includes(search.toLowerCase()));
      const matchStatus = filterStatus === 'all' || p.status === filterStatus;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      if (sortBy === 'modified') return new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime();
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'lines') return b.linesOfCode - a.linesOfCode;
      if (sortBy === 'files') return b.fileCount - a.fileCount;
      return 0;
    });

  const handleDelete = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const handlePin = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, pinned: !p.pinned } : p))
    );
  };

  return (
    <div className={isDark ? 'dark' : 'light'}>
      <div
        className="min-h-screen flex flex-col"
        style={{ background: isDark ? '#0F1117' : '#F5F5F5', color: isDark ? '#CDD6F4' : '#1E1E2E' }}
      >
        <Toaster position="bottom-right" theme={isDark ? 'dark' : 'light'} richColors />

        <ProjectsTopbar
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          onNewProject={() => setIsNewProjectOpen(true)}
          search={search}
          onSearch={setSearch}
          sortBy={sortBy}
          onSort={setSortBy}
          filterStatus={filterStatus}
          onFilterStatus={setFilterStatus}
          totalCount={projects.length}
          filteredCount={filtered.length}
        />

        <main className="flex-1 px-6 py-6 max-w-screen-2xl mx-auto w-full">
          <ProjectsGrid
            theme={theme}
            projects={filtered}
            onDelete={handleDelete}
            onPin={handlePin}
          />
        </main>

        {isNewProjectOpen && (
          <NewProjectModal
            theme={theme}
            onClose={() => setIsNewProjectOpen(false)}
            onCreate={(name, desc) => {
              const newProj: Project = {
                id: `proj-${Date.now()}`,
                name: name.toLowerCase().replace(/\s+/g, '_'),
                description: desc,
                fileCount: 1,
                lastModified: new Date().toISOString(),
                lastRun: null,
                status: 'draft',
                linesOfCode: 0,
                tags: [],
                pinned: false,
              };
              setProjects((prev) => [newProj, ...prev]);
              setIsNewProjectOpen(false);
            }}
          />
        )}
      </div>
    </div>
  );
}