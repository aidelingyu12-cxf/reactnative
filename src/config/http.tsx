import axois from "axios";

axois.defaults.baseURL = "https://www.fastmock.site/mock/2b8f3f3f1e2a1e6b1f3e9a4e8e5c6d7e/bookkeeping/api";
axois.defaults.timeout = 10000;
axois.interceptors.request.use((config) => {
  // 在发送请求之前做些什么
  console.log("请求拦截");
  return config;  
});

axois.interceptors.response.use(
  (response) => {
    // 对响应数据做些什么
    console.log("响应拦截");
    return response;
  },
  (error) => {
    // 对响应错误做些什么
    console.log("响应错误");
    return Promise.reject(error);
  }
);
