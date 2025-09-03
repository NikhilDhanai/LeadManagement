import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const createLead = async (leadData) => {
  try {
    const response = await axios.post(`${API_URL}/leads`, leadData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || "Failed to add lead";
  }
};

export const getLeads = async () => {
  try {
    const response = await axios.get(`${API_URL}/leads`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || "Failed to fetch leads";
  }
};
