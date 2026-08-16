import axios from "axios";

const BASE_URL = "http://localhost:8081/api";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const getAllStudents = () => api.get("/students");
export const getStudentById = (id) => api.get(`/students/${id}`);
export const createStudent = (student) => api.post("/students", student);
export const updateStudent = (id, student) => api.put(`/students/${id}`, student);
export const deleteStudent = (id) => api.delete(`/students/${id}`);

export const registerUser = (credentials) => api.post("/auth/register", credentials);
export const loginUser = (credentials) => api.post("/auth/login", credentials);

// Subjects
export const getAllSubjects = () => api.get("/subjects");
export const getSubjectById = (id) => api.get(`/subjects/${id}`);
export const createSubject = (subject) => api.post("/subjects", subject);
export const updateSubject = (id, subject) => api.put(`/subjects/${id}`, subject);
export const deleteSubject = (id) => api.delete(`/subjects/${id}`);

export default api;