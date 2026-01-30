export interface StudentData {
  university: string;
  faculty: string;
  fullName: string;
  projectTitle: string;
  company: string;
  supervisors: string;
  jury: string; // Comma separated
  academicYear: string;
  description: string;
  specialty: string;
}

export interface GeneratedFile {
  path: string;
  content: string;
}

export interface ProjectStructure {
  files: GeneratedFile[];
}

export enum GeneratorStatus {
  IDLE,
  GENERATING,
  SUCCESS,
  ERROR
}