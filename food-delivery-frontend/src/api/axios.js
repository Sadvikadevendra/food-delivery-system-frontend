// import API from "../../api/axios";

// const API = axios.create({
//   baseURL: "http://localhost:8080", // ✅ Change when backend ready
// });

// // 🔐 Attach JWT Token Automatically
// API.interceptors.request.use((req) => {// interecptor is middleware which handle the response and request 
//   const token = localStorage.getItem("token");
//   if (token) req.headers.Authorization = `Bearer ${token}`; //req.header is for authentication bearer cam from jwt
//   return req;
// });

// export default API;
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api", // ✅ change to your backend URL
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;
