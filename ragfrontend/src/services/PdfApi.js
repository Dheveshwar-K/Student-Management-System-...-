import axios from "axios";

const apibaseurl=import.meta.env.VITE_BACKEND_URL; 
const API = axios.create({
  baseURL: apibaseurl
}); 

// Upload PDF
export const uploadPDF = (file) => {

  const formData = new FormData();

  formData.append("file", file);

  return API.post("/upload", formData);

};

// Ask question
export const askQuestion = (question, documentId) => {

  return API.post("/ask", {
    question,
    documentId
  });
}; 
