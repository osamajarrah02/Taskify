import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { List, Button, Input, Form, message, Modal } from "antd";
import {
  getTasksByBoard,
  createTask,
  updateTask,
  deleteTask,
} from "../../../Api/Task/task";

interface Task {
  id: number;
  title: string;
  description?: string;
}

export default function TasksPage() {
  const { projectId, boardId } = useParams<{
    projectId: string;
    boardId: string;
  }>();
  const currentUserId = localStorage.getItem("userId") || "";

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [form] = Form.useForm();

  const fetchTasks = async () => {
    try {
      const data = await getTasksByBoard(Number(boardId), currentUserId);
      setTasks(data);
    } catch (err: any) {
      message.error(err.response?.data?.error || "Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [boardId]);

  const openModal = (task?: Task) => {
    if (task) {
      setEditingTask(task);
      form.setFieldsValue(task);
    } else {
      setEditingTask(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleFinish = async (values: any) => {
    setLoading(true);
    try {
      if (editingTask) {
        const updated = await updateTask(editingTask.id, values, currentUserId);
        setTasks((prev) =>
          prev.map((t) => (t.id === updated.id ? updated : t))
        );
        message.success("Task updated!");
      } else {
        const created = await createTask(
          { ...values, boardId: Number(boardId) },
          currentUserId
        );
        setTasks((prev) => [...prev, created]);
        message.success("Task created!");
      }
      setIsModalOpen(false);
    } catch (err: any) {
      message.error(err.response?.data?.error || "Failed to save task");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (taskId: number) => {
    try {
      await deleteTask(taskId, currentUserId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      message.success("Task deleted!");
    } catch (err: any) {
      message.error(err.response?.data?.error || "Failed to delete task");
    }
  };

  return (
    <div className="tasksPage p-4">
      <h2 className="text-xl font-bold mb-4">Tasks for Board #{boardId}</h2>
      <Button type="primary" className="mb-4" onClick={() => openModal()}>
        + Create Task
      </Button>

      <List
        dataSource={tasks}
        renderItem={(task) => (
          <List.Item
            actions={[
              <Button type="link" onClick={() => openModal(task)}>
                Edit
              </Button>,
              <Button type="link" danger onClick={() => handleDelete(task.id)}>
                Delete
              </Button>,
            ]}
          >
            <List.Item.Meta
              title={task.title}
              description={task.description || "No description"}
            />
          </List.Item>
        )}
      />

      <Modal
        title={editingTask ? "Edit Task" : "Create Task"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form layout="vertical" form={form} onFinish={handleFinish}>
          <Form.Item
            label="Title"
            name="title"
            rules={[{ required: true, message: "Please enter task title" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              {editingTask ? "Update Task" : "Create Task"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
