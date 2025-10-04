import api from "../Axios/axios";

export interface RegisterDTO {
  FirstName: string;
  LastName: string;
  Email: string;
  Password: string;
  ConfirmPassword: string;
}

export interface LoginDTO {
  Email: string;
  Password: string;
}

// Register
export const register = async (data: RegisterDTO) => {
  const res = await api.post("/Auth/register", {
    FirstName: data.FirstName,
    LastName: data.LastName,
    Email: data.Email,
    Password: data.Password,
    ConfirmPassword: data.ConfirmPassword,
  });

  const token = res.data.Token || res.data.token;
  const userId = res.data.UserId || res.data.userId;

  if (!token || !userId) throw new Error("Registration failed");

  localStorage.setItem("token", token);
  localStorage.setItem("userId", userId);

  return res.data;
};

// Login
export const login = async (data: LoginDTO) => {
  const res = await api.post("/Auth/login", {
    Email: data.Email,
    Password: data.Password,
  });

  const token = res.data.Token || res.data.token;
  const userId = res.data.UserId || res.data.userId;

  if (!token || !userId) throw new Error("Login failed");

  localStorage.setItem("token", token);
  localStorage.setItem("userId", userId);

  return res.data;
};

// Logout
export const logout = async (userId: string) => {
  await api.post(`/Auth/logout/${userId}`);
  localStorage.removeItem("token");
  localStorage.removeItem("userId");
};
