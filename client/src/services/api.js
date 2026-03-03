import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000/api';

export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append('resume', file);
  
  const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  
  return response.data;
};

export const matchJob = async (resumeSkills, jobDescription) => {
  const response = await axios.post(`${API_BASE_URL}/match`, {
    resumeSkills,
    jobDescription,
  });
  
  return response.data;
};
