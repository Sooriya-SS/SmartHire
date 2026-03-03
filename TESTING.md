# Testing Guide

## 🧪 Manual Testing Checklist

### Backend API Testing

#### 1. Test Server Health
```bash
# Start backend
cd server
npm run dev

# In another terminal, test the endpoint
curl http://localhost:4000
# Expected: "SmartHire AI Backend Running 🚀"
```

#### 2. Test Resume Upload
```bash
# Upload the sample resume.pdf
curl -X POST http://localhost:4000/api/upload \
  -F "resume=@resume.pdf"

# Expected response:
# {
#   "skills": ["react", "node", "mongodb", ...],
#   "textPreview": "..."
# }
```

#### 3. Test Job Matching
```bash
curl -X POST http://localhost:4000/api/match \
  -H "Content-Type: application/json" \
  -d '{
    "resumeSkills": ["react", "node", "mongodb", "docker"],
    "jobDescription": "Looking for React and Node developer with Docker experience"
  }'

# Expected response:
# {
#   "score": 75,
#   "matched": ["react", "node", "docker"],
#   "missing": []
# }
```

### Frontend Testing

#### 1. Start Frontend
```bash
cd client
npm run dev
# Open http://localhost:5173
```

#### 2. UI Component Tests

**Resume Upload Component**
- [ ] Upload button is visible
- [ ] File input accepts only PDF
- [ ] Shows selected file name
- [ ] Upload button disabled when no file
- [ ] Shows "Uploading..." during upload
- [ ] Displays error for non-PDF files

**Job Description Component**
- [ ] Textarea is visible
- [ ] Disabled when no resume uploaded
- [ ] Enabled after resume upload
- [ ] Shows "Analyzing..." during match
- [ ] Button disabled for empty input

**Match Results Component**
- [ ] Doughnut chart displays correctly
- [ ] Bar chart shows skill counts
- [ ] Match score percentage shown
- [ ] Matched skills listed in green
- [ ] Missing skills listed in red
- [ ] Empty states handled gracefully

#### 3. Integration Flow Test

**Complete User Journey**
1. [ ] Open application in browser
2. [ ] See "SmartHire AI" header
3. [ ] Upload a PDF resume
4. [ ] See extracted skills displayed
5. [ ] Paste job description
6. [ ] Click "Analyze Match"
7. [ ] See match results with charts
8. [ ] Verify score is calculated correctly
9. [ ] Check matched skills are correct
10. [ ] Check missing skills are correct

### Test Scenarios

#### Scenario 1: Perfect Match
**Resume Skills**: react, node, mongodb, docker, git  
**Job Description**: "Looking for React, Node, MongoDB, Docker, and Git expert"  
**Expected Score**: 100%  
**Expected Matched**: All 5 skills  
**Expected Missing**: None

#### Scenario 2: Partial Match
**Resume Skills**: react, node, html, css  
**Job Description**: "Need React, Node, Docker, Kubernetes developer"  
**Expected Score**: 50%  
**Expected Matched**: react, node  
**Expected Missing**: docker, kubernetes

#### Scenario 3: No Match
**Resume Skills**: python, django, postgresql  
**Job Description**: "Looking for React and Node developer"  
**Expected Score**: 0%  
**Expected Matched**: None  
**Expected Missing**: react, node

#### Scenario 4: Case Insensitivity
**Resume Skills**: REACT, Node.js, MongoDB  
**Job Description**: "react and node experience required"  
**Expected**: Should match correctly (case-insensitive)

### Error Handling Tests

#### Backend Errors
- [ ] Upload without file returns 400 error
- [ ] Upload non-PDF returns error
- [ ] Match without resumeSkills handles gracefully
- [ ] Match with empty JD returns 0 score

#### Frontend Errors
- [ ] Network error shows alert
- [ ] Invalid file type shows alert
- [ ] Empty job description shows alert
- [ ] API timeout handled gracefully

### Performance Tests

#### File Upload
- [ ] Small PDF (< 1MB) uploads quickly
- [ ] Medium PDF (1-5MB) uploads successfully
- [ ] Large PDF (> 5MB) handled appropriately

#### Response Time
- [ ] Upload response < 2 seconds
- [ ] Match response < 1 second
- [ ] UI remains responsive during operations

### Browser Compatibility

Test in multiple browsers:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if on Mac)

### Responsive Design

Test at different screen sizes:
- [ ] Desktop (1920x1080)
- [ ] Laptop (1366x768)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)

### Accessibility Tests

- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Color contrast sufficient
- [ ] Alt text for images (if any)
- [ ] Screen reader friendly (basic)

## 🔧 Automated Testing (Future Enhancement)

### Backend Unit Tests (Jest)
```javascript
// Example test structure
describe('Skill Extraction', () => {
  test('should extract skills from text', () => {
    const text = 'I know React and Node.js';
    const skills = extractSkills(text);
    expect(skills).toContain('react');
    expect(skills).toContain('node');
  });
});
```

### Frontend Component Tests (React Testing Library)
```javascript
// Example test structure
describe('ResumeUpload', () => {
  test('should render upload button', () => {
    render(<ResumeUpload />);
    expect(screen.getByText('Upload Resume')).toBeInTheDocument();
  });
});
```

## 🐛 Known Issues / Limitations

1. **PDF Parsing**: Complex PDFs with images may not parse correctly
2. **Skill Dictionary**: Limited to predefined skills
3. **Case Sensitivity**: Handled but may miss variations
4. **File Size**: No explicit limit set (should add)
5. **Concurrent Uploads**: Not optimized for multiple simultaneous uploads

## ✅ Testing Completion Criteria

Before considering the project "tested":
- [ ] All backend endpoints work
- [ ] All frontend components render
- [ ] Complete user flow works end-to-end
- [ ] Error cases handled gracefully
- [ ] Responsive on mobile and desktop
- [ ] No console errors in browser
- [ ] No server errors in terminal

## 📊 Test Results Template

```
Date: ___________
Tester: ___________

Backend Tests: ☐ Pass ☐ Fail
Frontend Tests: ☐ Pass ☐ Fail
Integration Tests: ☐ Pass ☐ Fail
Error Handling: ☐ Pass ☐ Fail
Responsive Design: ☐ Pass ☐ Fail

Issues Found:
1. ___________
2. ___________

Notes:
___________
```

## 🚀 Quick Test Command

```bash
# Run this to quickly verify both servers start
cd server && npm run dev &
cd client && npm run dev &

# Wait 5 seconds, then test
sleep 5
curl http://localhost:4000
curl http://localhost:5173
```

---

Happy Testing! 🧪
