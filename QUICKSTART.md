# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Step 2: Start the Application

**Option A: Using VS Code Tasks (Recommended)**
1. Open Command Palette (Ctrl+Shift+P / Cmd+Shift+P)
2. Type "Tasks: Run Task"
3. Select "Start All"

**Option B: Manual Start**

Terminal 1 - Backend:
```bash
cd server
npm run dev
```

Terminal 2 - Frontend:
```bash
cd client
npm run dev
```

### Step 3: Test the Application

1. Open browser to `http://localhost:5173`
2. Upload a PDF resume (use the sample from `sample-resume.md`)
3. Paste a job description
4. Click "Analyze Match"
5. View your results!

## 🧪 Testing

### Backend API Test
```bash
# Test server is running
curl http://localhost:4000

# Expected: "SmartHire AI Backend Running 🚀"
```

### Upload Test
```bash
curl -X POST http://localhost:4000/api/upload \
  -F "resume=@path/to/resume.pdf"
```

### Match Test
```bash
curl -X POST http://localhost:4000/api/match \
  -H "Content-Type: application/json" \
  -d '{
    "resumeSkills": ["react", "node", "mongodb"],
    "jobDescription": "Looking for React and Node developer with MongoDB experience"
  }'
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 4000 (backend)
npx kill-port 4000

# Kill process on port 5173 (frontend)
npx kill-port 5173
```

### CORS Issues
- Ensure backend is running on port 4000
- Check that frontend API calls point to `http://localhost:4000`

### PDF Upload Not Working
- Verify file is actually a PDF
- Check file size (should be < 10MB)
- Look at browser console for errors

## 📦 Production Build

```bash
# Build frontend
cd client
npm run build

# The dist/ folder contains production-ready files
# Serve with any static file server
```

## 🔧 Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload
2. **Debugging**: Use VS Code's "Debug Backend" launch configuration
3. **Linting**: Run `npm run lint` in client folder
4. **Git**: Commit frequently with clear messages

## 📚 Next Steps

- Read the full [README.md](README.md)
- Check the [API documentation](#api-endpoints)
- Explore the codebase structure
- Add more skills to the dictionary
- Customize the UI styling
