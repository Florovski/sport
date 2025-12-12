import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const fetchPrograms = async () => {
  const { data } = await axios.get(`${API_URL}/programs`);
  return data;
};

export const fetchProgramById = async (id) => {
  const { data } = await axios.get(`${API_URL}/programs/${id}`);
  return data;
};

export const createProgram = async (program) => {
  const { data } = await axios.post(`${API_URL}/programs`, program);
  return data;
};

export const updateProgram = async ({ id, ...program }) => {
  const { data } = await axios.put(`${API_URL}/programs/${id}`, program);
  return data;
};

export const deleteProgram = async (id) => {
  await axios.delete(`${API_URL}/programs/${id}`);
};
