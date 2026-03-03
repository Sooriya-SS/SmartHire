const { PDFParse } = require("pdf-parse");

// Controlled Skill Dictionary
const skillDictionary = [
  "javascript",
  "typescript",
  "python",
  "java",
  "c++",
  "c#",
  "react",
  "angular",
  "vue",
  "node",
  "express",
  "django",
  "flask",
  "spring boot",
  "mongodb",
  "mysql",
  "postgresql",
  "redis",
  "html",
  "css",
  "tailwind",
  "bootstrap",
  "sass",
  "docker",
  "kubernetes",
  "aws",
  "azure",
  "gcp",
  "socket.io",
  "git",
  "github",
  "gitlab",
  "rest api",
  "graphql",
  "microservices",
  "agile",
  "scrum",
  "ci/cd",
  "jenkins",
  "webpack",
  "vite",
  "npm",
  "yarn",
  "jest",
  "mocha",
  "pytest",
  "junit"
];

async function parsePDFBuffer(buffer) {
  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText();

  const rawText = result.text || "";
  const cleanText = rawText.toLowerCase().replace(/\s+/g, " ");

  // Extract skills
  const foundSkills = skillDictionary.filter(skill =>
    cleanText.includes(skill)
  );

  return {
    text: cleanText,
    skills: foundSkills
  };
}

module.exports = { parsePDFBuffer };
