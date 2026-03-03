import { useState } from 'react';

const JobDescriptionInput = ({ onMatch, resumeSkills, disabled, loading }) => {
  const [jobDescription, setJobDescription] = useState('');
  const [charCount, setCharCount] = useState(0);

  const handleChange = (e) => {
    setJobDescription(e.target.value);
    setCharCount(e.target.value.length);
  };

  const handleMatch = async () => {
    if (!jobDescription.trim()) {
      alert('Please enter a job description');
      return;
    }

    try {
      await onMatch(jobDescription);
    } catch (error) {
      console.error('Match error:', error);
    }
  };

  const handlePasteSample = () => {
    const sample = `We are looking for a talented Full Stack Developer to join our team.

Required Skills:
- React and JavaScript
- Node and Express
- MongoDB or MySQL
- Docker and Kubernetes
- Git and GitHub
- REST API development
- HTML and CSS
- Tailwind or Bootstrap

Nice to Have:
- TypeScript
- AWS or Azure
- GraphQL
- CI/CD experience`;
    
    setJobDescription(sample);
    setCharCount(sample.length);
  };

  return (
    <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl shadow-2xl hover:shadow-blue-500/20 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center shadow-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
            Job Description
          </h2>
        </div>
        <button
          onClick={handlePasteSample}
          disabled={disabled}
          className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/50 rounded-lg text-blue-300 text-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Sample
        </button>
      </div>
      
      <div className="space-y-4">
        {disabled && (
          <div className="flex items-center space-x-2 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p className="text-sm text-yellow-300">Please upload a resume first</p>
          </div>
        )}
        
        <div className="relative">
          <textarea
            value={jobDescription}
            onChange={handleChange}
            placeholder="Paste the job description here...

Example:
We are looking for a Full Stack Developer with experience in React, Node.js, and MongoDB..."
            disabled={disabled}
            className="w-full h-56 p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-900/50 disabled:cursor-not-allowed transition-all duration-300 resize-none"
          />
          <div className="absolute bottom-3 right-3 text-xs text-gray-500">
            {charCount} characters
          </div>
        </div>
        
        <button
          onClick={handleMatch}
          disabled={disabled || !jobDescription.trim() || loading}
          className="w-full relative overflow-hidden group bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-4 rounded-xl font-semibold disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg hover:shadow-green-500/50 disabled:shadow-none"
        >
          <span className="relative z-10 flex items-center justify-center space-x-2">
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                <span>Analyze Match</span>
              </>
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    </div>
  );
};

export default JobDescriptionInput;
