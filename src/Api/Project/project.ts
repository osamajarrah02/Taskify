import api from "../Axios/axios";

// 🧱 Get all projects (for admins or debug view)
export const getProjects = async () => {
  const res = await api.get("/Project");
  return res.data;
};

// 🧱 Create a new project
export const createProject = async (data: {
  name: string;
  description?: string;
  ownerId: string;
}) => {
  if (!data.ownerId) throw new Error("Owner ID is required");

  const res = await api.post("/Project", {
    name: data.name,
    description: data.description || "",
    ownerId: data.ownerId,
  });

  return res.data;
};

// 🧱 Get projects created by current user
export const getMyProjects = async (currentUserId: string) => {
  if (!currentUserId) throw new Error("User ID is required");

  const res = await api.get(`/Project/mine/${currentUserId}`);
  return res.data;
};

// 🧱 Get projects not owned by current user (other projects)
export const getOtherProjects = async (currentUserId: string) => {
  if (!currentUserId) throw new Error("User ID is required");

  const res = await api.get(`/Project/others/${currentUserId}`);
  return res.data;
};
