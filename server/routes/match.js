const express = require("express");
const router = express.Router();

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

router.post("/", (req, res) => {
  const { resumeSkills = [], jobDescription = "" } = req.body;

  const cleanJD = jobDescription.toLowerCase();

  // Extract JD skills
  const jdSkills = skillDictionary.filter(skill =>
    cleanJD.includes(skill)
  );

  // Find matched skills
  const matched = resumeSkills.filter(skill =>
    jdSkills.includes(skill)
  );

  // Find missing skills
  const missing = jdSkills.filter(skill =>
    !matched.includes(skill)
  );

  // Calculate score
  const score = jdSkills.length > 0
    ? Math.round((matched.length / jdSkills.length) * 100)
    : 0;

  res.json({
    score,
    matched,
    missing,
    required: jdSkills
  });
});

module.exports = router;
