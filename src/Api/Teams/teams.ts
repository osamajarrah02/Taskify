import api from "../Axios/axios";

// 🧱 Get all members of a project
export const getProjectMembers = async (
  projectId: number,
  currentUserId: string
) => {
  const res = await api.get(
    `/ProjectMember/${projectId}/members?currentUserId=${currentUserId}`
  );
  return res.data;
};

// 🧱 Add user to project (by owner or admin)
export const addUserToProject = async (
  projectId: number,
  userId: string,
  currentUserId: string
) => {
  const res = await api.post(
    `/ProjectMember/${projectId}/add-user?userId=${userId}&currentUserId=${currentUserId}`
  );
  return res.data;
};

// 🧱 Add admin to project (by owner)
export const addAdminToProject = async (
  projectId: number,
  userId: string,
  currentUserId: string
) => {
  const res = await api.post(
    `/ProjectMember/${projectId}/add-admin?userId=${userId}&currentUserId=${currentUserId}`
  );
  return res.data;
};

// 🧱 Remove member from project
export const removeMember = async (
  projectId: number,
  userId: string,
  currentUserId: string
) => {
  const res = await api.delete(
    `/ProjectMember/${projectId}/remove-member?userId=${userId}&currentUserId=${currentUserId}`
  );
  return res.data;
};

// 🧱 Update member role (user/admin)
export const updateMemberRole = async (
  projectId: number,
  userId: string,
  newRole: string,
  currentUserId: string
) => {
  const res = await api.put(
    `/ProjectMember/${projectId}/update-role?userId=${userId}&newRole=${newRole}&currentUserId=${currentUserId}`
  );
  return res.data;
};

// 🧱 Join project (send join request)
export const joinProject = async (projectId: number, userId: string) => {
  const res = await api.post(
    `/ProjectMember/${projectId}/join?userId=${userId}`
  );
  return res.data;
};

// 🧱 Get pending join requests (for owner)
export const getJoinRequests = async (
  projectId: number,
  currentUserId: string
) => {
  const res = await api.get(
    `/ProjectMember/${projectId}/join-requests?currentUserId=${currentUserId}`
  );
  return res.data;
};

// 🧱 Approve a join request
export const approveRequest = async (
  projectId: number,
  personId: string,
  currentUserId: string
) => {
  const res = await api.post(
    `/ProjectMember/${projectId}/approve-request?personId=${personId}&currentUserId=${currentUserId}`
  );
  return res.data;
};
