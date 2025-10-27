import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import "../styles/UserList.css";

interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  avatar: string;
}

interface UserModalProps {
  isOpen: boolean;
  onRequestClose: () => void;
  user: User | null;
  onSubmit: (updatedUser: User) => void;
}

const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  onRequestClose,
  user,
  onSubmit,
}) => {
  const [formData, setFormData] = useState<User>(
    user || { id: 0, first_name: "", last_name: "", email: "", avatar: "" }
  );

  useEffect(() => {
    if (user) setFormData(user);
    else
      setFormData({
        id: 0,
        first_name: "",
        last_name: "",
        email: "",
        avatar: "",
      });
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onRequestClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="Edit User"
      className="user-modal"
      overlayClassName="user-modal-overlay"
    >
      <h2>{user ? "Edit User" : "Add User"}</h2>
      <form onSubmit={handleSubmit} className="column">
        <label className="column">
          <span>
            <span style={{ color: "red" }}>*</span> First Name
          </span>
          <input
            type="text"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            className="form-input"
          />
        </label>

        <label className="column">
          <span>
            <span style={{ color: "red" }}>*</span> Last Name
          </span>
          <input
            type="text"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            required
            className="form-input"
          />
        </label>

        <label className="column">
          <span>
            <span style={{ color: "red" }}>*</span> Email
          </span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
          />
        </label>

        <label className="column">
          <span>
            <span style={{ color: "red" }}>*</span> Profile Image Link
          </span>
          <input
            type="text"
            name="avatar"
            value={formData.avatar}
            onChange={handleChange}
            required
            className="form-input"
          />
        </label>

        <div className="actions">
          <button type="button" onClick={onRequestClose}>
            Cancel
          </button>
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default UserModal;
