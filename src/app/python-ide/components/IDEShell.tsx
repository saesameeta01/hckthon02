'use client';
import React, { useState, useCallback } from 'react';
import { Toaster } from 'sonner';
import IDETopbar from './IDETopbar';
import FileExplorer from './FileExplorer';
import CodeEditorPanel from './CodeEditorPanel';
import VariablesPanel from './VariablesPanel';
import ExecutionStepsPanel from './ExecutionStepsPanel';
import OutputPanel from './OutputPanel';

export type Theme = 'dark' | 'light';

export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  content?: string;
  hasError?: boolean;
  errorLine?: number;
}

export interface Variable {
  id: string;
  name: string;
  type: string;
  value: string;
  scope: 'global' | 'local';
  changed: boolean;
}

export interface ExecutionStep {
  id: string;
  step: number;
  line: number;
  action: string;
  scope: string;
  note: string;
  isActive: boolean;
}

export interface OutputLine {
  id: string;
  type: 'stdout' | 'stderr' | 'info';
  content: string;
}

const INITIAL_CODE = `# Bubble Sort — Classic Algorithm
# PyCodeLab Demo Project

def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr

# Test data
numbers = [64, 34, 25, 12, 22, 11, 90]
sorted_nums = bubble_sort(numbers.copy())

print("Original:", numbers)
print("Sorted:  ", sorted_nums)

# Print a simple pattern
for i in range(1, 6):
    print("*" * i)
`;

const INITIAL_FILES: FileNode[] = [
  {
    id: 'folder-algorithms',
    name: 'algorithms',
    type: 'folder',
    children: [
      { id: 'file-bubble', name: 'bubble_sort.py', type: 'file', content: INITIAL_CODE, hasError: false },
      { id: 'file-binary', name: 'binary_search.py', type: 'file', content: '# Binary Search\n\ndef binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n', hasError: true, errorLine: 8 },
    ],
  },
  {
    id: 'folder-data-structures',
    name: 'data_structures',
    type: 'folder',
    children: [
      { id: 'file-stack', name: 'stack.py', type: 'file', content: '# Stack implementation\n\nclass Stack:\n    def __init__(self):\n        self.items = []\n\n    def push(self, item):\n        self.items.append(item)\n\n    def pop(self):\n        return self.items.pop()\n\n    def peek(self):\n        return self.items[-1]\n\n    def is_empty(self):\n        return len(self.items) == 0\n', hasError: false },
      { id: 'file-queue', name: 'queue.py', type: 'file', content: '# Queue implementation\nfrom collections import deque\n\nclass Queue:\n    def __init__(self):\n        self.items = deque()\n\n    def enqueue(self, item):\n        self.items.append(item)\n\n    def dequeue(self):\n        return self.items.popleft()\n', hasError: false },
    ],
  },
  { id: 'file-main', name: 'main.py', type: 'file', content: '# Main entry point\nprint("Hello, PyCodeLab!")\n', hasError: false },
  { id: 'file-utils', name: 'utils.py', type: 'file', content: '# Utility functions\n\ndef clamp(value, min_val, max_val):\n    return max(min_val, min(max_val, value))\n\ndef flatten(nested):\n    return [item for sublist in nested for item in sublist]\n', hasError: false },
];

const MOCK_VARIABLES: Variable[] = [
  { id: 'var-arr', name: 'arr', type: 'list', value: '[64, 34, 25, 12, 22, 11, 90]', scope: 'local', changed: false },
  { id: 'var-n', name: 'n', type: 'int', value: '7', scope: 'local', changed: false },
  { id: 'var-i', name: 'i', type: 'int', value: '2', scope: 'local', changed: true },
  { id: 'var-j', name: 'j', type: 'int', value: '3', scope: 'local', changed: true },
  { id: 'var-swapped', name: 'swapped', type: 'bool', value: 'True', scope: 'local', changed: true },
  { id: 'var-numbers', name: 'numbers', type: 'list', value: '[64, 34, 25, 12, 22, 11, 90]', scope: 'global', changed: false },
  { id: 'var-sorted', name: 'sorted_nums', type: 'list', value: '[11, 12, 22, 25, 34, 64, 90]', scope: 'global', changed: true },
  { id: 'var-result', name: 'result', type: 'NoneType', value: 'None', scope: 'global', changed: false },
];

const MOCK_STEPS: ExecutionStep[] = [
  { id: 'step-1', step: 1, line: 4, action: 'Function defined', scope: 'global', note: 'bubble_sort added to namespace', isActive: false },
  { id: 'step-2', step: 2, line: 16, action: 'Variable assigned', scope: 'global', note: 'numbers = [64, 34, 25, 12, 22, 11, 90]', isActive: false },
  { id: 'step-3', step: 3, line: 17, action: 'Function call', scope: 'global', note: 'bubble_sort(numbers.copy()) called', isActive: false },
  { id: 'step-4', step: 4, line: 5, action: 'Variable assigned', scope: 'local', note: 'n = len(arr) → 7', isActive: false },
  { id: 'step-5', step: 5, line: 6, action: 'Loop started', scope: 'local', note: 'for i in range(7) — iteration 0', isActive: false },
  { id: 'step-6', step: 6, line: 7, action: 'Variable assigned', scope: 'local', note: 'swapped = False', isActive: false },
  { id: 'step-7', step: 7, line: 8, action: 'Loop started', scope: 'local', note: 'for j in range(0, 7) — inner loop', isActive: false },
  { id: 'step-8', step: 8, line: 9, action: 'Comparison', scope: 'local', note: 'arr[0] > arr[1] → 64 > 34 → True', isActive: true },
  { id: 'step-9', step: 9, line: 10, action: 'Swap executed', scope: 'local', note: 'arr[0], arr[1] = 34, 64', isActive: false },
  { id: 'step-10', step: 10, line: 11, action: 'Variable assigned', scope: 'local', note: 'swapped = True', isActive: false },
  { id: 'step-11', step: 11, line: 12, action: 'Condition check', scope: 'local', note: 'not swapped → False, continue', isActive: false },
  { id: 'step-12', step: 12, line: 14, action: 'Return statement', scope: 'local', note: 'return arr → [11, 12, 22, 25, 34, 64, 90]', isActive: false },
];

const MOCK_OUTPUT: OutputLine[] = [
  { id: 'out-1', type: 'info', content: '▶  Running bubble_sort.py...' },
  { id: 'out-2', type: 'stdout', content: 'Original: [64, 34, 25, 12, 22, 11, 90]' },
  { id: 'out-3', type: 'stdout', content: 'Sorted:   [11, 12, 22, 25, 34, 64, 90]' },
  { id: 'out-4', type: 'stdout', content: '*' },
  { id: 'out-5', type: 'stdout', content: '**' },
  { id: 'out-6', type: 'stdout', content: '***' },
  { id: 'out-7', type: 'stdout', content: '****' },
  { id: 'out-8', type: 'stdout', content: '*****' },
  { id: 'out-9', type: 'info', content: '✓  Execution complete — 12 steps, 0 errors' },
];

export default function IDEShell() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [activeFileId, setActiveFileId] = useState('file-bubble');
  const [files, setFiles] = useState<FileNode[]>(INITIAL_FILES);
  const [openTabs, setOpenTabs] = useState<string[]>(['file-bubble', 'file-binary']);
  const [code, setCode] = useState(INITIAL_CODE);
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(true);
  const [activeStep, setActiveStep] = useState(7);
  const [sidebarWidth, setSidebarWidth] = useState(220);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [rightPanelTab, setRightPanelTab] = useState<'variables' | 'steps' | 'output'>('variables');

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleRun = useCallback(async () => {
    setIsRunning(true);
    // TODO: Connect to Python execution backend (e.g., Pyodide or server-side runner)
    await new Promise((r) => setTimeout(r, 1800));
    setIsRunning(false);
    setHasRun(true);
  }, []);

  const handleFileSelect = useCallback((fileId: string, content: string) => {
    setActiveFileId(fileId);
    setCode(content);
    if (!openTabs.includes(fileId)) {
      setOpenTabs((prev) => [...prev, fileId]);
    }
  }, [openTabs]);

  const closeTab = useCallback((fileId: string) => {
    setOpenTabs((prev) => {
      const next = prev.filter((id) => id !== fileId);
      if (activeFileId === fileId && next.length > 0) {
        setActiveFileId(next[next.length - 1]);
      }
      return next;
    });
  }, [activeFileId]);

  const isDark = theme === 'dark';

  return (
    <div className={isDark ? 'dark' : 'light'}>
      <div
        className="flex flex-col h-screen overflow-hidden"
        style={{ background: isDark ? '#0F1117' : '#F5F5F5', color: isDark ? '#CDD6F4' : '#1E1E2E' }}
      >
        <Toaster position="bottom-right" theme={isDark ? 'dark' : 'light'} richColors />

        {/* Topbar */}
        <IDETopbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onRun={handleRun}
          isRunning={isRunning}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((v) => !v)}
          activeFileName={activeFileId}
          files={files}
        />

        {/* Main IDE layout */}
        <div className="flex flex-1 overflow-hidden">
          {/* File Explorer */}
          {isSidebarOpen && (
            <div
              className="flex-shrink-0 overflow-hidden border-r flex flex-col"
              style={{
                width: sidebarWidth,
                borderColor: isDark ? '#2A2D3E' : '#E0E0E0',
                background: isDark ? '#0D1117' : '#EBEBEB',
              }}
            >
              <FileExplorer
                theme={theme}
                files={files}
                activeFileId={activeFileId}
                onFileSelect={handleFileSelect}
              />
            </div>
          )}

          {/* Editor + Right panels */}
          <div className="flex flex-1 overflow-hidden">
            {/* Code Editor */}
            <div className="flex flex-col flex-1 overflow-hidden min-w-0">
              <CodeEditorPanel
                theme={theme}
                code={code}
                onChange={setCode}
                openTabs={openTabs}
                activeFileId={activeFileId}
                onTabSelect={(id) => {
                  setActiveFileId(id);
                }}
                onTabClose={closeTab}
                files={files}
                isRunning={isRunning}
              />
            </div>

            {/* Right panels */}
            <div
              className="flex-shrink-0 flex flex-col border-l"
              style={{
                width: 320,
                borderColor: isDark ? '#2A2D3E' : '#E0E0E0',
              }}
            >
              {/* Panel tabs */}
              <div
                className="flex border-b text-xs font-medium"
                style={{
                  borderColor: isDark ? '#2A2D3E' : '#E0E0E0',
                  background: isDark ? '#0D1117' : '#EBEBEB',
                }}
              >
                {(['variables', 'steps', 'output'] as const).map((tab) => (
                  <button
                    key={`panel-tab-${tab}`}
                    onClick={() => setRightPanelTab(tab)}
                    className="px-4 py-2.5 capitalize transition-colors duration-150"
                    style={{
                      color: rightPanelTab === tab
                        ? '#4FC3F7' : isDark ?'#6B7280' : '#9CA3AF',
                      borderBottom: rightPanelTab === tab ? '2px solid #4FC3F7' : '2px solid transparent',
                      background: rightPanelTab === tab
                        ? isDark ? '#1A1D2E' : '#FFFFFF' :'transparent',
                    }}
                  >
                    {tab === 'variables' ? 'Variables' : tab === 'steps' ? 'Exec Steps' : 'Output'}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-hidden">
                {rightPanelTab === 'variables' && (
                  <VariablesPanel theme={theme} variables={MOCK_VARIABLES} hasRun={hasRun} />
                )}
                {rightPanelTab === 'steps' && (
                  <ExecutionStepsPanel
                    theme={theme}
                    steps={MOCK_STEPS}
                    activeStep={activeStep}
                    onStepSelect={setActiveStep}
                    hasRun={hasRun}
                  />
                )}
                {rightPanelTab === 'output' && (
                  <OutputPanel theme={theme} lines={MOCK_OUTPUT} hasRun={hasRun} />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div
          className="flex items-center justify-between px-4 py-1 text-xs border-t flex-shrink-0"
          style={{
            borderColor: isDark ? '#2A2D3E' : '#E0E0E0',
            background: isDark ? '#0A0D14' : '#E0E0E0',
            color: isDark ? '#6B7280' : '#6B7280',
          }}
        >
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              Python 3.11
            </span>
            <span>UTF-8</span>
            <span>LF</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Ln 8, Col 24</span>
            <span>Spaces: 4</span>
            <span style={{ color: hasRun ? '#4FC3F7' : '#6B7280' }}>
              {hasRun ? '✓ Last run: just now' : 'Not run yet'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}