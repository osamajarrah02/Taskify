// src/Api/Stats/stats.ts
import api from "../Axios/axios";

export interface StatsDTO {
  users: number;
  projects: number;
  tasks: number;
  teams: number;
  rating: number;
}

export const getStats = async (): Promise<StatsDTO> => {
  const res = await api.get("/stats"); // make sure this matches your backend route
  return {
    users: res.data.users ?? 0,
    projects: res.data.projects ?? 0,
    tasks: res.data.tasks ?? 0,
    teams: res.data.teams ?? 0,
    rating: res.data.rating ?? 0,
  };
};
