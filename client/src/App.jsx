/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import ResumeUpload from './components/ResumeUpload';
import JobDescriptionInput from './components/JobDescriptionInput';
import MatchResults from './components/MatchResults';
import { uploadResume, matchJob } from './services/api';

function App() {
  const [resumeSkills, setResumeSkills] = useState(null);
  const [matchData, setMatchData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resumeText, setResumeText] = useState('');
  const [animateHeader, setAnimateHeader] = useState(false);

  useEffect(() => {
    setAnimateHeader(true);
  }, []);

  const handleUploadSuccess = async (file) => {
    setLoading(true);
    try {
      const data = await uploadResume(file);
      setResumeSkills(data.skills);
      setResumeText(data.textPreview);
      setMatchData(null);
    } catch (error) {
      alert('Error uploading resume: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMatch = async (jobDescription) => {
    setLoading(true);
    try {
      const data = await matchJob(resumeSkills, jobDescription);
      setMatchData(data);
    } catch (error) {
      alert('Error matching job: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResumeSkills(null);
    setMatchData(null);
    setResumeText('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob top-0 -left-4"></div>
        <div className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 top-0 right-4"></div>
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000 bottom-8 left-20"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <header className={`text-center mb-12 transition-all duration-1000 ${animateHeader ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <div className="inline-block mb-4">
            <div className="flex items-center justify-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/50">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                SmartHire AI
              </h1>
            </div>
          </div>
          <p className="text-xl text-gray-300 font-light">
            Next-Gen Resume Analysis & Job Matching Platform
          </p>
          <div className="mt-4 flex items-center justify-center space-x-2">
            <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-300 text-sm">
              AI-Powered
            </span>
            <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/50 rounded-full text-blue-300 text-sm">
              Real-Time Analysis
            </span>
            <span className="px-3 py-1 bg-pink-500/20 border border-pink-500/50 rounded-full text-pink-300 text-sm">
              Instant Results
            </span>
          </div>
        </header>

        {/* Stats Bar */}
        {resumeSkills && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 backdrop-blur-lg border border-purple-500/20 rounded-xl p-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-300 text-sm">Skills Extracted</p>
                  <p className="text-3xl font-bold text-white">{resumeSkills.length}</p>
                </div>
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
            
            {matchData && (
              <>
                <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 backdrop-blur-lg border border-green-500/20 rounded-xl p-4 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-300 text-sm">Match Score</p>
                      <p className="text-3xl font-bold text-white">{matchData.score}%</p>
                    </div>
                    <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-red-500/10 to-red-600/10 backdrop-blur-lg border border-red-500/20 rounded-xl p-4 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-red-300 text-sm">Skills Gap</p>
                      <p className="text-3xl font-bold text-white">{matchData.missing.length}</p>
                    </div>
                    <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <ResumeUpload onUploadSuccess={handleUploadSuccess} loading={loading} />
          <JobDescriptionInput 
            onMatch={handleMatch} 
            resumeSkills={resumeSkills}
            disabled={!resumeSkills}
            loading={loading}
          />
        </div>

        {/* Extracted Skills */}
        {resumeSkills && (
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl shadow-2xl mb-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                🎯 Extracted Skills from Resume
              </h3>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg text-red-300 text-sm transition-all duration-300"
              >
                Reset
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {resumeSkills.map((skill, index) => (
                <span 
                  key={index} 
                  className="group relative px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-lg text-blue-300 font-medium hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-blue-500/50"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="relative z-10">{skill}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/30 group-hover:to-purple-500/30 rounded-lg transition-all duration-300"></div>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Match Results */}
        {matchData && <MatchResults matchData={matchData} />}

        {/* Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-purple-500/50 rounded-2xl p-8 shadow-2xl">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin animation-delay-150"></div>
                </div>
                <p className="text-white font-semibold">Processing...</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
