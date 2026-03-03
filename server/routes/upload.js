const express = require("express");
const multer = require("multer");
const { parsePDFBuffer } = require("../utils/parser");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });


router.post("/", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    if (req.file.mimetype !== 'application/pdf') {
      return res.status(400).json({ error: "Only PDF files are allowed" });
    }

    const buffer = req.file.buffer;

    const result = await parsePDFBuffer(buffer);

    res.json({
      skills: result.skills,
      textPreview: result.text.slice(0, 500)
    });

  } catch (error) {
    console.error("Upload error:", error.message);
    console.error(error.stack);
    res.status(500).json({ error: "Error processing PDF: " + error.message });
  }
});

module.exports = router;

