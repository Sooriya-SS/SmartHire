import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const MatchResults = ({ matchData }) => {
  const { score, matched, missing, required } = matchData;

  const doughnutData = {
    labels: ['Match', 'Gap'],
    datasets: [
      {
        data: [score, 100 - score],
        backgroundColor: [
          score >= 80 ? '#10b981' : score >= 60 ? '#3b82f6' : score >= 40 ? '#f59e0b' : '#ef4444',
          '#e5e7eb'
        ],
        borderWidth: 0,
      },
    ],
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return { text: 'Excellent Match!', color: 'text-green-600' };
    if (score >= 60) return { text: 'Good Match', color: 'text-blue-600' };
    if (score >= 40) return { text: 'Fair Match', color: 'text-yellow-600' };
    return { text: 'Needs Improvement', color: 'text-red-600' };
  };

  const scoreLabel = getScoreLabel(score);

  const barData = {
    labels: ['Required', 'Matched', 'Missing'],
    datasets: [
      {
        label: 'Skills Count',
        data: [required?.length || 0, matched.length, missing.length],
        backgroundColor: ['#3b82f6', '#10b981', '#ef4444'],
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Match Results</h2>
      
      {/* Summary Statistics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg text-center">
          <p className="text-sm text-blue-600 font-medium mb-1">Required</p>
          <p className="text-3xl font-bold text-blue-700">{required?.length || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg text-center">
          <p className="text-sm text-green-600 font-medium mb-1">Matched</p>
          <p className="text-3xl font-bold text-green-700">{matched.length}</p>
        </div>
        <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg text-center">
          <p className="text-sm text-red-600 font-medium mb-1">Missing</p>
          <p className="text-3xl font-bold text-red-700">{missing.length}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg text-center">
          <p className="text-sm text-purple-600 font-medium mb-1">Match Rate</p>
          <p className="text-3xl font-bold text-purple-700">{score}%</p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Job Fit Score</h3>
          <div className="w-48 h-48">
            <Doughnut data={doughnutData} />
          </div>
          <p className="mt-4 text-3xl font-bold text-gray-800">{score}%</p>
          <p className={`mt-2 text-sm font-semibold ${scoreLabel.color}`}>{scoreLabel.text}</p>
        </div>
        
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Skills Breakdown</h3>
          <div className="w-full h-48">
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-3 text-blue-700">📋 Required Skills</h3>
          <div className="space-y-2">
            {required && required.length > 0 ? (
              required.map((skill, index) => (
                <div key={index} className="bg-blue-50 border border-blue-200 rounded px-3 py-2 text-blue-800">
                  {skill}
                </div>
              ))
            ) : (
              <p className="text-gray-500">No required skills found</p>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-green-700">✓ Matched Skills</h3>
          <div className="space-y-2">
            {matched.length > 0 ? (
              matched.map((skill, index) => (
                <div key={index} className="bg-green-50 border border-green-200 rounded px-3 py-2 text-green-800">
                  {skill}
                </div>
              ))
            ) : (
              <p className="text-gray-500">No matched skills</p>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 text-red-700">✗ Missing Skills</h3>
          <div className="space-y-2">
            {missing.length > 0 ? (
              missing.map((skill, index) => (
                <div key={index} className="bg-red-50 border border-red-200 rounded px-3 py-2 text-red-800">
                  {skill}
                </div>
              ))
            ) : (
              <p className="text-gray-500">No missing skills</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchResults;
