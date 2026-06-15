import axios from "axios";

const API = axios.create({ baseURL: "/api" });

export const getPortfolio = () => API.get("/portfolio");
export const getCourses   = () => API.get("/courses");
export const sendContact  = (data) => API.post("/contact", data);
export default API;
