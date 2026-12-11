import { GoogleGenAI } from "@google/genai"; 

const ai=new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY 
}) 

// CONVERT TEXT INTO EMBEDDINGS ... 

export const createEmbedding=async(text,taskType)=>{
    const response=await ai.models.embedContent({
        model:"gemini-embedding-001", 
        contents:text,

        config:{
            taskType:taskType
        }
    })
} 

return response.embedding[0].values; 

// Generate Answer using Gemini 


export const generateAnswer=async(question,context)=>{
    const response=await ai.models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents: `Answer using only the following document information.
        Document:${context} 
        Question:${question}
        If the answer is not available, 
        say "Answer not found in the uploaded document... "
        `
    })
} 


return response.text; 