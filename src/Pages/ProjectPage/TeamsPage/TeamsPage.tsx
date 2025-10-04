import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Select, message, Popconfirm } from "antd";
import {
  addUserToProject,
  addAdminToProject,
  removeMember,
  updateMemberRole,
  getProjectMembers,
} from "../../../Api/Teams/teams";
import type { ProjectRole } from "../../../Types/ProjectRole/ProjectRole";
import { useParams } from "react-router-dom";

const { Option } = Select;

interface Member {
  personId: string;
  person: {
    firstName: string;
    lastName: string;
    email: string;
  };
  role: ProjectRole;
}

const TeamsPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const currentUserId = localStorage.getItem("userId") ?? "";
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRole, setSelectedRole] = useState<ProjectRole>("User");
  const [newUserId, setNewUserId] = useState<string>("");

  const loadMembers = async () => {
    setLoading(true);
    try {
      const data = await getProjectMembers(Number(projectId), currentUserId);
      setMembers(data);
    } catch (err: any) {
      message.error(err.response?.data?.error || "Failed to load members");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (projectId) loadMembers();
  }, [projectId]);

  const handleAddMember = async () => {
    try {
      if (selectedRole === "User") {
        await addUserToProject(Number(projectId), newUserId, currentUserId);
      } else if (selectedRole === "Admin") {
        await addAdminToProject(Number(projectId), newUserId, currentUserId);
      }
      message.success("Member added successfully");
      setIsModalVisible(false);
      setNewUserId("");
      setSelectedRole("User");
      loadMembers();
    } catch (err: any) {
      message.error(err.response?.data?.error || "Failed to add member");
    }
  };

  const handleRemove = async (userId: string) => {
    try {
      await removeMember(Number(projectId), userId, currentUserId);
      message.success("Member removed");
      loadMembers();
    } catch (err: any) {
      message.error(err.response?.data?.error || "Failed to remove member");
    }
  };

  const handleRoleChange = async (userId: string, role: ProjectRole) => {
    try {
      await updateMemberRole(Number(projectId), userId, role, currentUserId);
      message.success("Role updated");
      loadMembers();
    } catch (err: any) {
      message.error(err.response?.data?.error || "Failed to update role");
    }
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "person",
      render: (p: any) => `${p.firstName} ${p.lastName}`,
    },
    {
      title: "Email",
      dataIndex: "person",
      render: (p: any) => p.email,
    },
    {
      title: "Role",
      dataIndex: "role",
      render: (role: ProjectRole, record: Member) => (
        <Select
          defaultValue={role}
          style={{ width: 120 }}
          onChange={(newRole: ProjectRole) =>
            handleRoleChange(record.personId, newRole)
          }
          disabled={role === "Owner"} // prevent changing owner
        >
          <Option value="User">User</Option>
          <Option value="Admin">Admin</Option>
        </Select>
      ),
    },
    {
      title: "Actions",
      render: (_: any, record: Member) => (
        <Popconfirm
          title="Remove this member?"
          onConfirm={() => handleRemove(record.personId)}
        >
          <Button danger size="small">
            Remove
          </Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <div>
      <h2>Project Team</h2>
      <Button type="primary" onClick={() => setIsModalVisible(true)}>
        Add Member
      </Button>
      <Table
        rowKey="personId"
        columns={columns}
        dataSource={members}
        loading={loading}
        style={{ marginTop: "1rem" }}
      />

      <Modal
        title="Add Member"
        open={isModalVisible} // AntD v5 uses "open"
        onOk={handleAddMember}
        onCancel={() => setIsModalVisible(false)}
      >
        <input
          type="text"
          placeholder="Enter UserId (GUID)"
          value={newUserId}
          onChange={(e) => setNewUserId(e.target.value)}
          style={{ width: "100%", marginBottom: "1rem" }}
        />

        <Select
          value={selectedRole}
          style={{ width: "100%" }}
          onChange={(val: ProjectRole) => setSelectedRole(val)}
        >
          <Option value="User">User</Option>
          <Option value="Admin">Admin</Option>
        </Select>
      </Modal>
    </div>
  );
};

export default TeamsPage;
