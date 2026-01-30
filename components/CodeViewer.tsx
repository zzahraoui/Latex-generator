import React from 'react';
import { GeneratedFile } from '../types';

interface CodeViewerProps {
  file: GeneratedFile | null;
}

const CodeViewer: React.FC<CodeViewerProps> = ({ file }) => {
  if (!file) {
    return (
      <div className="flex-1 bg-latex-bg flex items-center justify-center text-gray-500">
        <p>Select a file to view its content</p>
      </div>
    );
  }

  // Basic LaTeX syntax highlighting logic (visual only)
  const highlightLatex = (code: string) => {
    // Escaping HTML entities
    let safeCode = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // Comments
    safeCode = safeCode.replace(/(%.*)$/gm, '<span class="text-latex-comment">$1</span>');
    // Commands (\documentclass, \usepackage, etc.)
    safeCode = safeCode.replace(/(\\[a-zA-Z@]+)/g, '<span class="text-latex-keyword">$1</span>');
    // Environment arguments {argument}
    safeCode = safeCode.replace(/\{([^}]+)\}/g, '<span class="text-gray-400">{</span><span class="text-latex-string">$1</span><span class="text-gray-400">}</span>');
    // Optional arguments [argument]
    safeCode = safeCode.replace(/\[([^\]]+)\]/g, '<span class="text-gray-400">[</span><span class="text-yellow-200">$1</span><span class="text-gray-400">]</span>');

    return safeCode;
  };

  return (
    <div className="flex-1 bg-latex-bg flex flex-col h-full overflow-hidden">
      {/* File Tab */}
      <div className="bg-latex-sidebar px-4 py-2 border-b border-gray-700 flex items-center justify-between">
        <span className="text-gray-200 text-sm font-mono">{file.path}</span>
        <span className="text-xs text-gray-500 uppercase tracking-wider">LaTeX</span>
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-auto p-4">
        <pre className="font-mono text-sm leading-relaxed whitespace-pre font-normal text-latex-text">
          <code dangerouslySetInnerHTML={{ __html: highlightLatex(file.content) }} />
        </pre>
      </div>
    </div>
  );
};

export default CodeViewer;