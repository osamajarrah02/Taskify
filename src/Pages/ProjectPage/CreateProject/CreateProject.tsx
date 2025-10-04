import React, { useState } from "react";
import { Form, Input, Button, message, Card } from "antd";
import { createProject } from "../../../Api/Project/project";
import { useNavigate } from "react-router-dom";

export default function CreateProject() {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (values: { name: string; description?: string }) => {
    setLoading(true);
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) throw new Error("User not logged in");

      console.log("Submitting project:", values, "OwnerId:", userId);

      const res = await createProject({
        name: values.name,
        description: values.description || "",
        ownerId: userId,
      });

      console.log("✅ Project created:", res);

      message.success(`Project "${res.name}" created successfully 🎉`);

      form.resetFields(); // Clear the form
      navigate("/project"); // Go to projects page
    } catch (err: any) {
      console.error("❌ Create project error:", err);

      // Show error message from server or fallback
      const errMsg =
        err.response?.data?.error ||
        err.response?.data?.Error ||
        err.message ||
        "Failed to create project";

      message.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md shadow-lg rounded-xl">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Create New Project
        </h1>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          name="create_project_form"
        >
          <Form.Item
            label="Project Name"
            name="name"
            rules={[{ required: true, message: "Please enter project name" }]}
          >
            <Input placeholder="Enter project name" />
          </Form.Item>

          <Form.Item label="Description" name="description">
            <Input.TextArea rows={4} placeholder="Optional description" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Create Project
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
