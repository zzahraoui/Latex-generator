import React, { useState } from 'react';
import { StudentData } from '../types';
import { BookOpen, Briefcase, User, Users, Calendar, FileText, GraduationCap, Building2 } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: StudentData) => void;
  isGenerating: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isGenerating }) => {
  const [formData, setFormData] = useState<StudentData>({
    university: 'Université Mohammed Premier',
    faculty: 'Ecole Nationale des Sciences Appliquées Oujda',
    fullName: '',
    projectTitle: '',
    company: '',
    supervisors: '',
    jury: '',
    academicYear: new Date().getFullYear() + '-' + (new Date().getFullYear() + 1),
    description: '',
    specialty: 'Génie Informatique'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClassName = "w-full px-4 py-2 bg-gray-800 border border-gray-700 text-white placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all";

  return (
    <form onSubmit={handleSubmit} className="space-y-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100 h-full overflow-y-auto">
      
      {/* Header */}
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          Project Details
        </h2>
        <p className="text-sm text-gray-500 mt-1">Provide the details to generate your PFE report structure.</p>
      </div>

      {/* Section 1: Cover Page Configuration */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2 border-l-4 border-indigo-500 pl-3">
          Cover Page Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Building2 className="w-4 h-4" /> University Name
            </label>
            <input
              required
              name="university"
              value={formData.university}
              onChange={handleChange}
              placeholder="e.g. Université Mohammed Premier"
              className={inputClassName}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Faculty / School
            </label>
            <input
              required
              name="faculty"
              value={formData.faculty}
              onChange={handleChange}
              placeholder="e.g. Ecole Nationale des Sciences Appliquées Oujda"
              className={inputClassName}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Specialty (Filière)
            </label>
            <input
              required
              name="specialty"
              value={formData.specialty}
              onChange={handleChange}
              placeholder="e.g. Génie Informatique"
              className={inputClassName}
            />
          </div>

           <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Academic Year
            </label>
            <input
              name="academicYear"
              value={formData.academicYear}
              onChange={handleChange}
              className={inputClassName}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <FileText className="w-4 h-4" /> Project Title
            </label>
            <input
              required
              name="projectTitle"
              value={formData.projectTitle}
              onChange={handleChange}
              placeholder="e.g. Refonte de l’Architecture Conversationnelle du WinBot"
              className={inputClassName}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <User className="w-4 h-4" /> Student Name
            </label>
            <input
              required
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Imane LEGSIR"
              className={inputClassName}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Company / Host Organization
            </label>
            <input
              required
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Capgemini TS"
              className={inputClassName}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Users className="w-4 h-4" /> Supervisors (Encadrants)
            </label>
            <input
              required
              name="supervisors"
              value={formData.supervisors}
              onChange={handleChange}
              placeholder="e.g. Mme. BOUDAD (Capgemini), Pr. SABER (ENSAO)"
              className={inputClassName}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Users className="w-4 h-4" /> Jury Members
            </label>
            <input
              name="jury"
              value={formData.jury}
              onChange={handleChange}
              placeholder="e.g. Pr. SABER, Pr. BELKASMI, Pr. HAJA"
              className={inputClassName}
            />
          </div>
        </div>
      </div>

      {/* Section 2: Project Content */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2 border-l-4 border-indigo-500 pl-3">
          Project Content
        </h3>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
            <FileText className="w-4 h-4" /> Project Description (Context, Problem, Solution, Results)
          </label>
          <textarea
            required
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={8}
            placeholder="Describe your internship project in detail. This will be used to generate the Introduction, Abstract, and Chapter skeletons."
            className={`${inputClassName} resize-none`}
          />
        </div>
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={isGenerating}
          className={`w-full py-3 px-6 rounded-lg text-white font-semibold text-lg shadow-md transition-all flex items-center justify-center gap-2
            ${isGenerating 
              ? 'bg-indigo-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg active:scale-95'
            }`}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating LaTeX Template...
            </>
          ) : (
            <>
              Generate PFE Report
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default InputForm;