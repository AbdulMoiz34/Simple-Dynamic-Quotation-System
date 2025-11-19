import axiosInstance from "./axiosInstance";

const login = async (data) => await axiosInstance.post("/auth/login", data);
const register = async (data) => await axiosInstance.post("/auth/register", data);

const registerUser = async (data) => await axiosInstance.post("/auth/registerUser", data);

const getProfile = async () => {
    const res = await axiosInstance.get("/auth/me");
    return res.data;
}

export { login, register, getProfile , registerUser };