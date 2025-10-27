import React, { useEffect, useState } from "react";
import "../styles/UserList.css";
import DashboardHeader from "../components/DashboardHeader";
import TableComponent from "../components/TableComponent";
import CardComponent from "../components/CardComponent";
import UserModal from "../components/UserModal";
import { userList } from "../constants";

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<string>("table");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch(`https://reqres.in/api/users?page=${page}`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.data) {
          setUsers(data?.data);
          setTotalPages(data?.total_pages);
        } else { 
          setUsers(userList.data);
          setTotalPages(userList?.total_pages);
        }
      });
  }, [page]);

  const filteredUsers = users?.filter((u) =>
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`https://reqres.in/api/users/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setUsers((prev) => prev.filter((u) => u.id !== id));
        alert(`User deleted successfully`);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    }
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const handleUpdate = async (user: User) => {
    const updatedUser = { ...user, first_name: user?.first_name };

    try {
      const res = await fetch(`https://reqres.in/api/users/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedUser),
      });

      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) => (u.id === user.id ? updatedUser : u))
        );
        alert(`User updated successfully`);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    }
  };

  const handleAddUser = async (user: User) => {
    const updatedUser = { ...user, first_name: user?.first_name };

    try {
      const res = await fetch(`https://reqres.in/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedUser),
      });

      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) => (u.id === user.id ? updatedUser : u))
        );
        alert(`User updated successfully`);
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch("https://reqres.in/api/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (res.ok) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        alert("logged out successfully!");

        window.location.href = "/login";
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Logout error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="dashboard">
      <DashboardHeader handleLogout={handleLogout} />

      <div className="content">
        <div className="top-bar">
          <div className="view-toggle">
            <button
              className={viewMode === "table" ? "active" : ""}
              onClick={() => setViewMode("table")}
            >
              Table
            </button>
            <button
              className={viewMode === "card" ? "active" : ""}
              onClick={() => setViewMode("card")}
            >
              Card
            </button>
          </div>
          <div className="actions">
            <input
              type="text"
              placeholder="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="create-btn" onClick={handleCreate}>
              Create User
            </button>
          </div>
        </div>

        {viewMode === "table" ? (
          <TableComponent
            handleDelete={handleDelete}
            handleEdit={handleEdit}
            filteredUsers={filteredUsers}
          />
        ) : (
          <CardComponent
            handleDelete={handleDelete}
            handleEdit={handleEdit}
            filteredUsers={filteredUsers}
          />
        )}

        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            {"<"}
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={page === i + 1 ? "active" : ""}
              onClick={() => setPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            {">"}
          </button>
        </div>
      </div>

      <UserModal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        user={selectedUser}
        onSubmit={selectedUser ? handleUpdate : handleAddUser}
      />
    </div>
  );
};

export default UserList;
