import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const getEmails = async () => {
    const response = await axios.get(`${API_URL}/emails`);
    return response.data;
};

export const getPrompts = async () => {
    const response = await axios.get(`${API_URL}/prompts`);
    return response.data;
};

export const updatePrompt = async (key, template) => {
    const response = await axios.put(`${API_URL}/prompts/${key}`, { template });
    return response.data;
};

export const processInbox = async () => {
    const response = await axios.post(`${API_URL}/emails/process`);
    return response.data;
};

export const chatAgent = async (query, email_id) => {
    const response = await axios.post(`${API_URL}/agent/chat`, { query, email_id });
    return response.data;
};

export const generateDraft = async (email_id, instructions) => {
    const response = await axios.post(`${API_URL}/agent/draft`, { email_id, instructions });
    return response.data;
};
