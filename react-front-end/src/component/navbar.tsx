import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <ul>
        <li>
          <NavLink to="/dashboard" end>
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/users">
            Users
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings">
            Settings
          </NavLink>
        </li>

        <li>
          <NavLink to="/profile">
            Profile
          </NavLink>
        </li>
        
      </ul>
    </aside>
  );
};

export default Sidebar;
