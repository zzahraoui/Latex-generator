import React, { useState } from 'react';
import InputForm from './components/InputForm';
import FileExplorer from './components/FileExplorer';
import CodeViewer from './components/CodeViewer';
import { StudentData, ProjectStructure, GeneratorStatus, GeneratedFile } from './types';
import { generateLatexProject } from './services/geminiService';
import { downloadProjectAsZip } from './utils/zip';
import { Download, AlertCircle, CheckCircle2, FileText, ChevronLeft } from 'lucide-react';

function App() {
  const [status, setStatus] = useState<GeneratorStatus>(GeneratorStatus.IDLE);
  const [projectStructure, setProjectStructure] = useState<ProjectStructure | null>(null);
  const [selectedFile, setSelectedFile] = useState<GeneratedFile | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [studentName, setStudentName] = useState<string>('');

  const handleGenerate = async (data: StudentData) => {
    setStatus(GeneratorStatus.GENERATING);
    setStudentName(data.fullName);
    setErrorMsg('');
    try {
      const structure = await generateLatexProject(data);
      setProjectStructure(structure);
      if (structure.files.length > 0) {
        // Select main.tex by default if it exists, else first file
        const main = structure.files.find(f => f.path === 'main.tex') || structure.files[0];
        setSelectedFile(main);
      }
      setStatus(GeneratorStatus.SUCCESS);
    } catch (e: any) {
      console.error(e);
      setErrorMsg(e.message || "An error occurred while generating the project.");
      setStatus(GeneratorStatus.ERROR);
    }
  };

  const handleDownload = () => {
    if (projectStructure) {
      downloadProjectAsZip(projectStructure, studentName || 'Projet_PFE');
    }
  };

  const handleReset = () => {
    setStatus(GeneratorStatus.IDLE);
    setProjectStructure(null);
    setSelectedFile(null);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shadow-sm z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">ZZH<span className="text-indigo-600">Latex</span></h1>
        </div>
        
        {status === GeneratorStatus.SUCCESS && (
          <div className="flex gap-3">
            <button 
              onClick={handleReset}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              New Project
            </button>
            <button 
              onClick={handleDownload}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm font-medium flex items-center gap-2 shadow-sm transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              Download ZIP
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden relative">
        
        {status === GeneratorStatus.ERROR && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 bg-red-50 text-red-700 px-6 py-4 rounded-lg shadow-lg border border-red-200 flex items-center gap-3">
            <AlertCircle className="w-5 h-5" />
            <div>
              <p className="font-semibold">Generation Failed</p>
              <p className="text-sm">{errorMsg}</p>
              <button onClick={() => setStatus(GeneratorStatus.IDLE)} className="text-xs underline mt-1">Try again</button>
            </div>
          </div>
        )}

        {status === GeneratorStatus.IDLE || status === GeneratorStatus.GENERATING ? (
          <div className="h-full max-w-4xl mx-auto p-6 md:p-10">
            <div className="h-full flex flex-col">
               <div className="mb-6">
                 <h2 className="text-3xl font-bold text-gray-900 mb-2">Create your PFE Report</h2>
                 <p className="text-gray-600 text-lg">Enter your internship details to generate a fully compliant ENSAO LaTeX template.</p>
               </div>
               <div className="flex-1 min-h-0">
                 <InputForm onSubmit={handleGenerate} isGenerating={status === GeneratorStatus.GENERATING} />
               </div>
            </div>
          </div>
        ) : (
          <div className="flex h-full animate-fade-in">
             {/* Results View */}
             {projectStructure && (
               <>
                 <FileExplorer 
                   files={projectStructure.files} 
                   selectedFile={selectedFile}
                   onSelectFile={setSelectedFile}
                 />
                 <CodeViewer file={selectedFile} />
               </>
             )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;