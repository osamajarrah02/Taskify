import api from "../Axios/axios";

interface TaskData {
  title: string;
  description?: string;
  dueDate?: string;
  priority?: string;
  assignedToId?: string;
  status?: string;
}

// Get all tasks for a board
export const getTasksByBoard = async (
  boardId: number,
  currentUserId: string
) => {
  const res = await api.get(
    `/boards/${boardId}/tasks?currentUserId=${currentUserId}`
  );
  return res.data;
};

// Create a new task
export const createTask = async (
  data: TaskData & { boardId: number },
  currentUserId: string
) => {
  const res = await api.post(
    `/boards/${data.boardId}/tasks?currentUserId=${currentUserId}`,
    {
      title: data.title,
      description: data.description,
      dueDate: data.dueDate,
      priority: data.priority,
      assignedToId: data.assignedToId,
      status: data.status,
    }
  );
  return res.data;
};

// Update a task
export const updateTask = async (
  taskId: number,
  data: TaskData,
  currentUserId: string
) => {
  const res = await api.put(
    `/tasks/${taskId}?currentUserId=${currentUserId}`,
    data
  );
  return res.data;
};

// Delete a task
export const deleteTask = async (taskId: number, currentUserId: string) => {
  const res = await api.delete(
    `/tasks/${taskId}?currentUserId=${currentUserId}`
  );
  return res.data;
};
