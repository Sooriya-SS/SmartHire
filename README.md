# SmartHire AI - Resume Analyzer & Job Match Platform

## 🎯 One-Line Description
SmartHire AI is a full-stack web application that analyzes resumes, extracts relevant skills, and matches them against job descriptions to generate a job-fit score and skill gap insights using NLP-based keyword matching.

## 🚀 Features

- **Resume Upload & Parsing**: Upload PDF resumes and extract text content
- **Skill Extraction**: Identify technical skills using a controlled dictionary
- **Job Description Analysis**: Extract required skills from job postings
- **Matching & Scoring**: Calculate job-fit percentage with explainable logic
- **Dashboard Visualization**: Interactive charts showing match scores and skill gaps

## 🛠️ Tech Stack

### Frontend
- React
- Tailwind CSS
- Chart.js (react-chartjs-2)
- Axios

### Backend
- Node.js
- Express.js
- Multer (file upload)
- pdf-parse (PDF text extraction)

### Development
- VS Code
- Git & GitHub
- DevContainer (Docker)

## 📁 Project Structure

```
smarthire/
├── .devcontainer/          # Docker development environment
├── server/                 # Backend API
│   ├── index.js           # Express server
│   ├── routes/            # API routes
│   │   ├── upload.js      # Resume upload endpoint
│   │   └── match.js       # Job matching endpoint
│   └── utils/
│       └── parser.js      # PDF parsing & skill extraction
├── client/                # Frontend React app
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service layer
│   │   └── App.jsx        # Main application
│   └── package.json
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup
```bash
cd server
npm install
npm run dev
```
Server runs on `http://localhost:4000`

### Frontend Setup
```bash
cd client
npm install
npm run dev
```
Client runs on `http://localhost:5173`

## 🎮 Usage

1. **Upload Resume**: Click to upload a PDF resume
2. **View Extracted Skills**: See skills automatically identified from your resume
3. **Paste Job Description**: Enter the job posting text
4. **Analyze Match**: Click to calculate job-fit score
5. **Review Results**: View match percentage, matched skills, and skill gaps

## 🧠 How It Works

### Skill Matching Logic

The system uses a **transparent, explainable** approach:

1. **Skill Dictionary**: Maintains a controlled list of technical skills
2. **Text Normalization**: Converts text to lowercase for consistent matching
3. **Keyword Extraction**: Searches for known skills in resume and JD
4. **Score Calculation**: 
   ```
   score = (matched_skills / total_jd_skills) × 100
   ```

### Why This Approach?

- ✅ Transparent and explainable
- ✅ No black-box ML
- ✅ Easy to debug and improve
- ✅ Deterministic results
- ✅ Production-ready

## 📊 API Endpoints

### POST /api/upload
Upload resume and extract skills

**Request**: Multipart form-data with PDF file

**Response**:
```json
{
  "skills": ["react", "node", "mongodb"],
  "textPreview": "Experienced frontend developer..."
}
```

### POST /api/match
Match resume skills with job description

**Request**:
```json
{
  "resumeSkills": ["react", "node", "mongodb"],
  "jobDescription": "Looking for React and Node developer..."
}
```

**Response**:
```json
{
  "score": 66,
  "matched": ["react", "node"],
  "missing": ["docker"]
}
```

## 🎯 Resume Bullet Points

- Built a full-stack resume analysis platform that matches resumes with job descriptions and highlights skill gaps
- Implemented PDF resume parsing and NLP-based keyword extraction for skill identification
- Designed similarity-based matching logic to compute job-fit scores
- Developed interactive dashboards to visualize match percentage and missing skills
- Created a reproducible development environment using VS Code DevContainers

## 🔮 Future Enhancements

- TF-IDF weighting for better skill importance
- Resume section classification (education, experience, skills)
- Skill ontology and synonyms
- Multi-language support
- Export match reports as PDF

## 📝 Interview Q&A

**Q: Is this real AI?**  
A: It uses NLP-based keyword extraction and similarity scoring. I focused on explainability and reliability instead of black-box ML.

**Q: Can this scale?**  
A: Yes. The matching logic is stateless and can be horizontally scaled behind an API gateway.

**Q: What would you improve next?**  
A: Add TF-IDF weighting, resume section classification, and a skill ontology.

## 📄 License

MIT

## 👨‍💻 Author

Built as a demonstration of full-stack development skills with practical NLP application.
