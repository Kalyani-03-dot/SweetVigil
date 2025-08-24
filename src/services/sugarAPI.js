import axios from 'axios';

const API_URL = "http://localhost:8080/api/sugar-levels";

export const addSugarReading = async (readingData) => {
  try {
    const response = await axios.post(API_URL, readingData);
    return response.data;
  } catch (error) {
    console.error("Error posting sugar reading:", error);
    throw error;
  }
};
