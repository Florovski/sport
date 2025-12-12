import axios from "axios";
const API_URL = "https://jsonplaceholder.typicode.com/posts";

export const getPosts = (page, limit = 5) => axios.get(`${API_URL}?_limit=${limit}&_page=${page}`);
export const createPost = (post) => axios.post(API_URL, post);
export const updatePost = (id, post) => axios.put(`${API_URL}/${id}`, post);
export const deletePost = (id) => axios.delete(`${API_URL}/${id}`);