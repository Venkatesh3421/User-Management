import React from "react";
import "../styles/UserList.css";

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

interface CardComponentProps {
  filteredUsers: User[];
  handleEdit: (user: User) => void;
  handleDelete: (id: number) => void;
}

const CardComponent: React.FC<CardComponentProps> = ({
  filteredUsers,
  handleDelete = () => {},
  handleEdit = () => {},
}) => {
  return (
    <div className="card-container">
      {filteredUsers.map((user: User) => (
        <div className="user-card" key={user.id}>
          <div className="overlay">
            <button className="edit-icon" onClick={() => handleEdit(user)}>
              Edit
            </button>
            <button
              className="delete-icon"
              onClick={() => handleDelete(user?.id)}
            >
              Delete
            </button>
          </div>
          <img src={user?.avatar} alt={user?.first_name} />
          <h3>
            {user?.first_name} {user?.last_name}
          </h3>
          <p>{user?.email}</p>
        </div>
      ))}
    </div>
  );
};

export default CardComponent;
