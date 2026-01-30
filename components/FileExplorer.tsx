import React from 'react';
import { GeneratedFile } from '../types';
import { FileText, Folder, FileCode, ChevronRight, ChevronDown } from 'lucide-react';

interface FileExplorerProps {
  files: GeneratedFile[];
  selectedFile: GeneratedFile | null;
  onSelectFile: (file: GeneratedFile) => void;
}

const FileExplorer: React.FC<FileExplorerProps> = ({ files, selectedFile, onSelectFile }) => {
  // Simple grouping logic for "sections/"
  const rootFiles = files.filter(f => !f.path.includes('/'));
  const sections = files.filter(f => f.path.startsWith('sections/'));

  return (
    <div className="w-64 bg-latex-sidebar text-gray-300 flex flex-col h-full border-r border-gray-700">
      <div className="p-4 border-b border-gray-700 font-mono text-sm font-bold text-gray-100 flex items-center gap-2">
        <Folder className="w-4 h-4 text-blue-400" />
        PROJECT-ROOT
      </div>
      <div className="flex-1 overflow-y-auto py-2">
        {/* Root Files */}
        {rootFiles.map(file => (
          <div
            key={file.path}
            onClick={() => onSelectFile(file)}
            className={`px-4 py-1.5 cursor-pointer flex items-center gap-2 text-sm hover:bg-gray-700 transition-colors
              ${selectedFile?.path === file.path ? 'bg-latex-active text-white' : ''}`}
          >
            <FileCode className="w-4 h-4 text-yellow-400" />
            {file.path}
          </div>
        ))}

        {/* Sections Folder */}
        {sections.length > 0 && (
          <div className="mt-1">
            <div className="px-4 py-1.5 flex items-center gap-1 text-sm font-semibold text-gray-400">
              <ChevronDown className="w-3 h-3" />
              <div className="flex items-center gap-2">
                <Folder className="w-4 h-4 text-purple-400" />
                sections
              </div>
            </div>
            <div className="pl-4">
              {sections.map(file => (
                <div
                  key={file.path}
                  onClick={() => onSelectFile(file)}
                  className={`px-4 py-1.5 cursor-pointer flex items-center gap-2 text-sm hover:bg-gray-700 transition-colors
                    ${selectedFile?.path === file.path ? 'bg-latex-active text-white' : ''}`}
                >
                  <FileText className="w-4 h-4 text-gray-400" />
                  {file.path.replace('sections/', '')}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileExplorer;