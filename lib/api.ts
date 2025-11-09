import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("accessToken");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default {
  // Auth
  async login(email: string, password: string) {
    const { data } = await api.post("/auth/login", { email, password });
    return data;
  },
  async signup(email: string, password: string, full_name: string) {
    const { data } = await api.post("/auth/signup", { email, password, full_name });
    return data;
  },
  async me() {
    const { data } = await api.get("/auth/me");
    return data;
  },

  // Assistants
  async getAssistants() {
    const { data } = await api.get("/assistants");
    return data;
  },
  async getAssistant(id: number) {
    const { data } = await api.get(`/assistants/${id}`);
    return data;
  },
  async createAssistant(payload: any) {
    const { data } = await api.post("/assistants", payload);
    return data;
  },
  async updateAssistant(id: number, payload: any) {
    const { data } = await api.put(`/assistants/${id}`, payload);
    return data;
  },
  async deleteAssistant(id: number) {
    const { data } = await api.delete(`/assistants/${id}`);
    return data;
  },

  // Documents
  async getAssistantDocuments(id: number) {
    const { data } = await api.get(`/assistants/${id}/documents`);
    return data;
  },
  async uploadDocument(id: number, file: File) {
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await api.post(`/assistants/${id}/documents`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },

  // Chat
  async query(assistant_id: number, query: string) {
    const { data } = await api.post("/query", { assistant_id, query });
    return data;
  },
};
