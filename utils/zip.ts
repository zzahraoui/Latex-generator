import JSZip from 'jszip';
import saveAs from 'file-saver';
import { ProjectStructure } from '../types';

export const downloadProjectAsZip = async (project: ProjectStructure, projectName: string) => {
  const zip = new JSZip();

  project.files.forEach(file => {
    zip.file(file.path, file.content);
  });

  const content = await zip.generateAsync({ type: "blob" });
  saveAs(content, `${projectName.replace(/\s+/g, '_')}_LaTeX.zip`);
};