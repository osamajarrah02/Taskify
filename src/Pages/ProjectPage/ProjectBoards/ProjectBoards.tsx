import React, { useState, useEffect } from "react";
import { Form, Input, Button, message, Card, List } from "antd";
import { getBoardsByProject, createBoard } from "../../../Api/Board/board";
import { useNavigate, useParams } from "react-router-dom";

interface Board {
  id: number;
  title: string;
  description?: string;
  position: number;
}

export default function ProjectBoards() {
  const { projectId } = useParams<{ projectId: string }>();
  const currentUserId = localStorage.getItem("userId") || "";
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const fetchBoards = async () => {
    try {
      const data = await getBoardsByProject(Number(projectId), currentUserId);
      setBoards(data);
    } catch (err: any) {
      message.error(
        err.response?.data?.error || err.message || "Failed to load boards"
      );
    }
  };

  useEffect(() => {
    fetchBoards();
  }, [projectId]);

  const onFinish = async (values: { title: string; description?: string }) => {
    setLoading(true);
    try {
      const board = await createBoard(
        {
          title: values.title,
          description: values.description,
          projectId: Number(projectId),
        },
        currentUserId
      );
      message.success(`Board "${board.title}" created successfully!`);
      form.resetFields();
      setBoards((prev) => [...prev, board]);
    } catch (err: any) {
      message.error(
        err.response?.data?.error || err.message || "Failed to create board"
      );
    } finally {
      setLoading(false);
    }
  };

  const openBoardTasks = (boardId: number) => {
    navigate(`/project/${projectId}/board/${boardId}/tasks`);
  };

  return (
    <div className="flex flex-col items-center p-4">
      <Card className="w-full max-w-md shadow-lg rounded-xl mb-6">
        <h2 className="text-xl font-bold mb-4 text-center">Create New Board</h2>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Board Title"
            name="title"
            rules={[{ required: true, message: "Please enter board title" }]}
          >
            <Input placeholder="Enter board title" />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <Input.TextArea rows={3} placeholder="Optional description" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Create Board
            </Button>
          </Form.Item>
        </Form>
      </Card>

      <Card className="w-full max-w-md shadow-lg rounded-xl">
        <h2 className="text-xl font-bold mb-4 text-center">Boards</h2>
        <List
          dataSource={boards}
          renderItem={(board) => (
            <List.Item
              key={board.id}
              className="cursor-pointer hover:bg-gray-100"
              onClick={() => openBoardTasks(board.id)}
            >
              <List.Item.Meta
                title={board.title}
                description={board.description || "No description"}
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
}
