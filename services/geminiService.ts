import { GoogleGenAI, Type } from "@google/genai";
import { StudentData, ProjectStructure, GeneratedFile } from "../types";

export const generateLatexProject = async (data: StudentData): Promise<ProjectStructure> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `
    You are a Senior Software Engineer and LaTeX Expert specialized in generating academic PFE (Projet de Fin d'Études) reports.
    Your goal is to output a strictly structured JSON object containing the file paths and content for a LaTeX project.
    
    STRICT TEMPLATE RULES (Based on ENSAO Oujda Standard):
    1.  **Layout**:
        - Paper: A4
        - Margins: Top 3cm, Bottom 3cm, Left 4.5cm, Right 2cm.
        - Font: 12pt, Times New Roman (or similar serif).
        - Line Spacing: 1.5 (\\onehalfspacing).
    2.  **Structure & Order**:
        - Cover Page (Custom layout, no page number).
        - Empty Page.
        - Dedicace (Dédicace).
        - Remerciements (Remerciements).
        - Resume/Abstracts (Français, English, Arabic) on one page or facing pages.
        - List of Abbreviations.
        - List of Figures.
        - List of Tables (sections/tables.tex).
        - Table of Contents.
        - General Introduction (Introduction générale).
        - Chapters (Chapitre 1, 2, 3...).
        - General Conclusion (Conclusion générale).
        - Bibliography (via sections/bibliographie.tex).
        - Annexes (optional).
    3.  **Cover Page Specifics (sections/page_de_garde.tex)**:
        - **Layout**: Center everything, use \`\\thispagestyle{empty}\`. Use \`\\vfill\` to distribute vertical space evenly.
        - **Header**:
            - \`\\begin{minipage}\` layout for logos (left/right) and text (center) is preferred if possible, otherwise center text.
            - "Université Mohammed Premier" (Size \`\\Large\`, Uppercase, Bold).
            - "Ecole Nationale des Sciences Appliquées Oujda" (Size \`\\Large\`, Uppercase, Bold).
            - Add placeholders for logos: \`% \\includegraphics[height=2.5cm]{logo_ump.png}\` (left) and \`% \\includegraphics[height=2.5cm]{logo_ensao.png}\` (right).
        - **Specialty**: 
            - Add vertical space (\`\\vspace{1cm}\`).
            - "Filière : [Specialty]" (Size \`\\Large\`, Bold).
        - **Document Type**:
            - Add vertical space.
            - "Mémoire de Projet de Fin d’Études" (Size \`\\Huge\`, \`\\textbf\`, \`\\textsc\`).
            - "Présenté en vue d’obtenir le diplôme d’Ingénieur d’État" (Size \`\\large\`, italics).
        - **Project Title**:
            - Add vertical space.
            - Enclose in a frame/box (e.g., \`\\fbox{\\parbox{0.9\\textwidth}{\\centering \\Huge \\bfseries [Title]}}\`).
            - Ensure the title is prominent.
        - **Student Info**: 
            - Add vertical space.
            - "Présenté par :"
            - \`\\textbf{\\Large [Student Name]}\`
        - **Jury & Supervisors**:
            - Add vertical space.
            - "Soutenu le [Date] devant le jury composé de :"
            - Use a centered \`tabular\` environment for the list.
            - Format: Name & Grade/Title & Affiliation & Role (President, Examiner, Supervisor).
        - **Footer**: 
            - "Année Universitaire : [Year]" (Size \`\\large\`, Bold, bottom of page).
    4.  **Content**:
        - Generate realistic, high-quality, academic filler content based on the student's project description.
        - Do not leave empty sections; fill them with relevant generated text based on the topic.
        - Use \\usepackage{babel} with french, english options. 
        - For Arabic, use a placeholder comment "% TODO: Insert Arabic Abstract Here" to ensure compilation safety in standard pdflatex, unless you can generate safe utf8 code.
    5.  **Technical**:
        - Main file must be named 'main.tex'.
        - Use \\input{} for sections.
        - Use a separate 'preamble.tex' for packages and settings.
        - **Bibliography Configuration**:
            - **preamble.tex**: MUST include \`\\usepackage[backend=biber,style=numeric]{biblatex}\` and \`\\addbibresource{bibliography.bib}\`.
            - **bibliography.bib**: Generate at least 5 relevant BibTeX entries based on the project description.
            - **sections/bibliographie.tex**: MUST contain \`\\printbibliography[heading=bibintoc, title={Bibliographie}]\`.
            - **main.tex**: Include \`\\input{sections/bibliographie.tex}\` after the Conclusion and before Annexes.
        - **List of Tables Configuration**:
            - **sections/tables.tex**: MUST contain \`\\listoftables\`. Ensure it appears in the Table of Contents (e.g., using \`\\addcontentsline{toc}{chapter}{Liste des tableaux}\` or ensuring \`tocbibind\` or similar is used if appropriate, otherwise manual addition).
            - **main.tex**: Include \`\\input{sections/tables.tex}\` in the correct position (usually after List of Figures).
  `;

  const userPrompt = `
    Generate the LaTeX project for the following student project:
    - University: ${data.university}
    - Faculty: ${data.faculty}
    - Name: ${data.fullName}
    - Title: ${data.projectTitle}
    - Specialty: ${data.specialty}
    - Company: ${data.company}
    - Supervisors: ${data.supervisors}
    - Jury: ${data.jury}
    - Academic Year: ${data.academicYear}
    - Description: ${data.description}

    Return a JSON object where keys are file paths (e.g., "main.tex", "sections/introduction.tex") and values are the full LaTeX source code for that file.
    Ensure strict adherence to the margins (left 4.5cm is critical for binding).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            "main.tex": { type: Type.STRING },
            "preamble.tex": { type: Type.STRING },
            "bibliography.bib": { type: Type.STRING },
            "sections/page_de_garde.tex": { type: Type.STRING },
            "sections/dedicace.tex": { type: Type.STRING },
            "sections/remerciements.tex": { type: Type.STRING },
            "sections/resume.tex": { type: Type.STRING },
            "sections/abbreviations.tex": { type: Type.STRING },
            "sections/tables.tex": { type: Type.STRING },
            "sections/introduction.tex": { type: Type.STRING },
            "sections/chapitre1.tex": { type: Type.STRING },
            "sections/chapitre2.tex": { type: Type.STRING },
            "sections/chapitre3.tex": { type: Type.STRING },
            "sections/conclusion.tex": { type: Type.STRING },
            "sections/bibliographie.tex": { type: Type.STRING },
          },
          required: ["main.tex", "preamble.tex", "sections/page_de_garde.tex", "sections/introduction.tex", "sections/conclusion.tex", "bibliography.bib", "sections/bibliographie.tex", "sections/tables.tex"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response from Gemini");

    const parsed = JSON.parse(jsonText);
    
    // Convert the flat JSON object to our ProjectStructure array
    const files: GeneratedFile[] = Object.entries(parsed).map(([path, content]) => ({
      path,
      content: content as string
    }));

    return { files };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};