import axios from "axios";

// change URL if your backend port is different
const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api/todos",
});


export const getTodos = () => API.get("/get");
export const addTodo = (text) => API.post("/add", { text });
export const updateTodo = (id, data) => API.put(`/update/${id}`, data);
export const deleteTodo = (id) => API.delete(`/delete/${id}`);
