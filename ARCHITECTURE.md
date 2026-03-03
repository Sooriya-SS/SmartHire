# SmartHire AI - System Architecture

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         User Browser                         │
│                     (http://localhost:5173)                  │
└────────────────────────────┬────────────────────────────────┘
                             │
                             │ HTTP/HTTPS
                             │
┌────────────────────────────▼────────────────────────────────┐
│                      Frontend Layer                          │
│                    (React + Tailwind)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Resume     │  │     Job      │  │    Match     │     │
│  │   Upload     │  │ Description  │  │   Results    │     │
│  │  Component   │  │  Component   │  │  Component   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                             │                                │
│                    ┌────────▼────────┐                      │
│                    │   API Service   │                      │
│                    │    (Axios)      │                      │
│                    └────────┬────────┘                      │
└─────────────────────────────┼─────────────────────────────┘
                              │
                              │ REST API
                              │
┌─────────────────────────────▼─────────────────────────────┐
│                      Backend Layer                          │
│                  (Node.js + Express)                        │
│                  (http://localhost:4000)                    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐ │
│  │                    API Routes                         │ │
│  │  ┌────────────────┐      ┌────────────────┐         │ │
│  │  │ POST /upload   │      │  POST /match   │         │ │
│  │  │  (Multer)      │      │   (Matching)   │         │ │
│  │  └────────┬───────┘      └────────┬───────┘         │ │
│  └───────────┼──────────────────────┼──────────────────┘ │
│              │                       │                     │
│  ┌───────────▼───────────────────────▼──────────────────┐ │
│  │              Business Logic Layer                     │ │
│  │  ┌────────────────┐      ┌────────────────┐         │ │
│  │  │  PDF Parser    │      │  Skill Matcher │         │ │
│  │  │  (pdf-parse)   │      │   (Algorithm)  │         │ │
│  │  └────────┬───────┘      └────────┬───────┘         │ │
│  │           │                       │                  │ │
│  │  ┌────────▼───────────────────────▼──────────────┐  │ │
│  │  │         Skill Dictionary (In-Memory)          │  │ │
│  │  │  [javascript, react, node, express, ...]     │  │ │
│  │  └───────────────────────────────────────────────┘  │ │
│  └──────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

### Upload Resume Flow
```
1. User selects PDF file
   ↓
2. Frontend: FormData with file
   ↓
3. POST /api/upload (Multer receives file)
   ↓
4. PDF → Buffer → pdf-parse
   ↓
5. Extract text → Normalize (lowercase)
   ↓
6. Search for skills in skill dictionary
   ↓
7. Return: { skills: [...], textPreview: "..." }
   ↓
8. Frontend displays extracted skills
```

### Job Match Flow
```
1. User pastes job description
   ↓
2. Frontend: POST /api/match with resumeSkills + jobDescription
   ↓
3. Backend: Normalize JD text (lowercase)
   ↓
4. Extract JD skills from dictionary
   ↓
5. Find intersection (matched skills)
   ↓
6. Find difference (missing skills)
   ↓
7. Calculate score: (matched / jd_skills) × 100
   ↓
8. Return: { score, matched, missing }
   ↓
9. Frontend displays charts and results
```

## 🔧 Component Architecture

### Frontend Components

```
App.jsx (Root)
├── State Management
│   ├── resumeSkills (array)
│   └── matchData (object)
│
├── ResumeUpload.jsx
│   ├── File input handler
│   ├── Upload button
│   └── API call: uploadResume()
│
├── JobDescriptionInput.jsx
│   ├── Textarea for JD
│   ├── Analyze button
│   └── API call: matchJob()
│
└── MatchResults.jsx
    ├── Doughnut Chart (score)
    ├── Bar Chart (skill counts)
    ├── Matched Skills List
    └── Missing Skills List
```

### Backend Routes

```
server/index.js (Main)
├── Middleware
│   ├── cors()
│   └── express.json()
│
├── routes/upload.js
│   ├── Multer configuration
│   ├── POST / handler
│   └── Uses: parsePDFBuffer()
│
└── routes/match.js
    ├── POST / handler
    ├── Skill extraction logic
    └── Matching algorithm
```

## 🧠 Matching Algorithm

### Pseudocode
```javascript
function matchJob(resumeSkills, jobDescription) {
  // 1. Normalize job description
  const cleanJD = jobDescription.toLowerCase();
  
  // 2. Extract required skills from JD
  const jdSkills = skillDictionary.filter(skill => 
    cleanJD.includes(skill)
  );
  
  // 3. Find matched skills
  const matched = resumeSkills.filter(skill => 
    jdSkills.includes(skill)
  );
  
  // 4. Find missing skills
  const missing = jdSkills.filter(skill => 
    !matched.includes(skill)
  );
  
  // 5. Calculate score
  const score = jdSkills.length > 0 
    ? (matched.length / jdSkills.length) * 100 
    : 0;
  
  return { score, matched, missing };
}
```

### Time Complexity
- Skill extraction: O(n × m) where n = dictionary size, m = text length
- Matching: O(n) where n = number of skills
- Overall: O(n × m) - Linear and efficient

### Space Complexity
- O(n) where n = number of unique skills
- Minimal memory footprint

## 🔐 Security Considerations

### Current Implementation
- ✅ CORS enabled (configurable)
- ✅ File type validation (PDF only)
- ✅ Memory storage (no disk writes)
- ✅ Input sanitization (lowercase normalization)

### Production Enhancements
- [ ] Rate limiting (express-rate-limit)
- [ ] File size limits (Multer maxSize)
- [ ] Input validation (express-validator)
- [ ] HTTPS/SSL certificates
- [ ] Authentication (JWT)
- [ ] API key management

## 📈 Scalability

### Current Architecture
- **Stateless**: No session storage
- **Horizontal Scaling**: Can run multiple instances
- **Load Balancing**: Ready for Nginx/ALB

### Scaling Strategy
```
                    ┌─────────────┐
                    │Load Balancer│
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────▼────┐       ┌────▼────┐       ┌────▼────┐
   │Backend 1│       │Backend 2│       │Backend 3│
   └─────────┘       └─────────┘       └─────────┘
```

### Performance Optimizations
1. **Caching**: Redis for skill dictionary
2. **CDN**: CloudFront for frontend assets
3. **Compression**: Gzip for API responses
4. **Database**: PostgreSQL for match history

## 🗄️ Data Models

### Resume Upload Response
```typescript
interface UploadResponse {
  skills: string[];        // Extracted skills
  textPreview: string;     // First 500 chars
}
```

### Match Request
```typescript
interface MatchRequest {
  resumeSkills: string[];  // From upload
  jobDescription: string;  // User input
}
```

### Match Response
```typescript
interface MatchResponse {
  score: number;           // 0-100
  matched: string[];       // Common skills
  missing: string[];       // Gap skills
}
```

## 🔄 State Management

### Frontend State Flow
```
Initial State
├── resumeSkills: null
└── matchData: null

After Upload
├── resumeSkills: ["react", "node", ...]
└── matchData: null

After Match
├── resumeSkills: ["react", "node", ...]
└── matchData: { score: 75, matched: [...], missing: [...] }
```

## 🛠️ Technology Stack Details

### Frontend Stack
```
React 19.2.0
├── Vite (Build tool)
├── Tailwind CSS (Styling)
├── Chart.js (Visualization)
├── Axios (HTTP client)
└── ESLint (Linting)
```

### Backend Stack
```
Node.js 18+
├── Express 5.2.1 (Web framework)
├── Multer 2.0.2 (File upload)
├── pdf-parse 2.4.5 (PDF processing)
├── CORS 2.8.6 (Cross-origin)
└── Nodemon 3.1.11 (Dev server)
```

## 🚀 Deployment Architecture

### Production Setup
```
┌─────────────────────────────────────────┐
│              CloudFlare CDN              │
│         (SSL, DDoS Protection)           │
└────────────────┬────────────────────────┘
                 │
    ┌────────────┴────────────┐
    │                         │
┌───▼────┐              ┌────▼─────┐
│Frontend│              │ Backend  │
│(Vercel)│              │ (Render) │
└────────┘              └──────────┘
```

## 📊 Monitoring Points

### Key Metrics
- API response time
- Upload success rate
- Match accuracy
- Error rate
- User engagement

### Logging Strategy
```javascript
// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Error logging
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal error' });
});
```

## 🎯 Design Principles

1. **Simplicity**: Clear, understandable code
2. **Transparency**: Explainable matching logic
3. **Scalability**: Stateless, horizontally scalable
4. **Maintainability**: Modular, well-documented
5. **Reliability**: Error handling, validation

---

This architecture is designed to be interview-friendly, production-ready, and easy to explain!
