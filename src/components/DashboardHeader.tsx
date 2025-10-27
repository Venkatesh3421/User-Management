import React from "react";

interface DashboardHeaderProps {
  handleLogout: () => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({handleLogout}) => {
  return (
    <header className="header">
      <div className="profile">
        <span>User name</span>
        <button className="logout" onClick={handleLogout}>
            Logout
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;
