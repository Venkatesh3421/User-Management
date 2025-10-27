import React from "react";
import "../styles/UserList.css";

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

interface TableComponentProps {
  filteredUsers: User[];
  handleEdit: (user: User) => void;
  handleDelete: (id: number) => void;
}

const TableComponent: React.FC<TableComponentProps> = ({
  filteredUsers = [],
  handleDelete = () => {},
  handleEdit = () => {},
}) => {
  return (
    <table className="user-table">
      <thead>
        <tr>
          <th>Email</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {filteredUsers.map((user: User) => (
          <tr key={user?.id}>
            <td className="email">
              <img src={user?.avatar} alt={user?.first_name} />
              <p style={{color : 'Highlight'}}>{user?.email}</p>
            </td>
            <td>{user?.first_name}</td>
            <td>{user?.last_name}</td>
            <td>
              <button className="edit-btn" onClick={() => handleEdit(user)}>
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(user?.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TableComponent;
