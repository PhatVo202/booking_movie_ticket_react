import axios from "axios";
import { BASE_URL_API } from "../constants/init.constant";

const axiosConfig = axios.create({
  baseURL: BASE_URL_API,
  headers: {
    "Content-Type": "application/json",
    TokenCybersoft:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJOb2RlanMgNDkiLCJIZXRIYW5TdHJpbmciOiIzMC8xMS8yMDI1IiwiSGV0SGFuVGltZSI6IjE3NjQ0NjA4MDAwMDAiLCJuYmYiOjE3NDUxNzIwMDAsImV4cCI6MTc2NDYxMjAwMH0.m1s_yrYSR2PGJKLGQWI7aZDz7ag5IbHo_pMQd7-9nv8",
  },
});

axiosConfig.interceptors.request.use(
  function (config) {
    if (localStorage.getItem("access_token")) {
      const accessToken = JSON.parse(localStorage.getItem("access_token"));
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
    }
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

axiosConfig.interceptors.response.use(
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },
  function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    return Promise.reject(error);
  }
);

export { axiosConfig };
