'use client';
import React from 'react';

const CODE_LINES = [
  { indent: 0, tokens: [{ t: 'keyword', v: 'def ' }, { t: 'func', v: 'fibonacci' }, { t: 'plain', v: '(n):' }] },
  { indent: 1, tokens: [{ t: 'keyword', v: 'if ' }, { t: 'plain', v: 'n <= ' }, { t: 'number', v: '1' }, { t: 'plain', v: ':' }] },
  { indent: 2, tokens: [{ t: 'keyword', v: 'return ' }, { t: 'plain', v: 'n' }] },
  { indent: 1, tokens: [{ t: 'keyword', v: 'return ' }, { t: 'func', v: 'fibonacci' }, { t: 'plain', v: '(n - ' }, { t: 'number', v: '1' }, { t: 'plain', v: ') + ' }, { t: 'func', v: 'fibonacci' }, { t: 'plain', v: '(n - ' }, { t: 'number', v: '2' }, { t: 'plain', v: ')' }] },
  { indent: 0, tokens: [] },
  { indent: 0, tokens: [{ t: 'comment', v: '# Generate Fibonacci sequence' }] },
  { indent: 0, tokens: [{ t: 'plain', v: 'result = [' }, { t: 'func', v: 'fibonacci' }, { t: 'plain', v: '(i) ' }, { t: 'keyword', v: 'for ' }, { t: 'plain', v: 'i ' }, { t: 'keyword', v: 'in ' }, { t: 'func', v: 'range' }, { t: 'plain', v: '(' }, { t: 'number', v: '10' }, { t: 'plain', v: ')]' }] },
  { indent: 0, tokens: [{ t: 'func', v: 'print' }, { t: 'plain', v: '(' }, { t: 'string', v: '"Fibonacci:"' }, { t: 'plain', v: ', result)' }] },
  { indent: 0, tokens: [] },
  { indent: 0, tokens: [{ t: 'keyword', v: 'class ' }, { t: 'func', v: 'Stack' }, { t: 'plain', v: ':' }] },
  { indent: 1, tokens: [{ t: 'keyword', v: 'def ' }, { t: 'func', v: '__init__' }, { t: 'plain', v: '(self):' }] },
  { indent: 2, tokens: [{ t: 'plain', v: 'self.items = []' }] },
  { indent: 1, tokens: [{ t: 'keyword', v: 'def ' }, { t: 'func', v: 'push' }, { t: 'plain', v: '(self, item):' }] },
  { indent: 2, tokens: [{ t: 'plain', v: 'self.items.' }, { t: 'func', v: 'append' }, { t: 'plain', v: '(item)' }] },
  { indent: 1, tokens: [{ t: 'keyword', v: 'def ' }, { t: 'func', v: 'pop' }, { t: 'plain', v: '(self):' }] },
  { indent: 2, tokens: [{ t: 'keyword', v: 'return ' }, { t: 'plain', v: 'self.items.' }, { t: 'func', v: 'pop' }, { t: 'plain', v: '()' }] },
];

const COLOR_MAP: Record<string, string> = {
  keyword: '#C792EA',
  func: '#82AAFF',
  string: '#C3E88D',
  number: '#F78C6C',
  comment: '#546E7A',
  plain: '#607D8B',
};

export default function CodeBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-25 select-none pointer-events-none">
      <div className="absolute top-8 left-8 font-mono text-sm leading-7">
        {CODE_LINES.map((line, li) => (
          <div key={`bg-line-${li}`} style={{ paddingLeft: `${line.indent * 20}px` }}>
            {line.tokens.length === 0 ? (
              <span>&nbsp;</span>
            ) : (
              line.tokens.map((tok, ti) => (
                <span key={`bg-tok-${li}-${ti}`} style={{ color: COLOR_MAP[tok.t] }}>
                  {tok.v}
                </span>
              ))
            )}
          </div>
        ))}
      </div>
      {/* Decorative blobs */}
      <div className="absolute bottom-20 right-8 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl" />
      <div className="absolute top-32 right-16 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl" />
    </div>
  );
}