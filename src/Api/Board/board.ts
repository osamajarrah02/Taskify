import api from "../Axios/axios";

export const getBoardsByProject = async (
  projectId: number,
  currentUserId: string
) => {
  const res = await api.get(
    `/Board/project/${projectId}?currentUserId=${currentUserId}`
  );
  return res.data;
};

export const createBoard = async (
  data: { title: string; description?: string; projectId: number },
  currentUserId: string
) => {
  const res = await api.post(`/Board?currentUserId=${currentUserId}`, data);
  return res.data;
};
