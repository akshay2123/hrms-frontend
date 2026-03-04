import axios from "axios";
import { toast } from "react-toastify";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data) {
      const errors = error.response.data;

      Object.values(errors).forEach((msg: any) => {
        toast.error(msg[0]);
      });
    } else {
      toast.error("Something went wrong");
    }

    return Promise.reject(error);
  },
);

export default API;
