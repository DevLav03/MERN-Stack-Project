import { NAV_ITEMS } from "../config/nav.config";
import { NavLink } from "react-router-dom";

type Props = {
  role: "admin" | "user";
};

const Sidebar = ({ role }: Props) => {
  const filteredNav = NAV_ITEMS.filter((item) =>
    item.roles.includes(role)
  );

  return (
    <nav className="sidebar">
      <ul>
        {filteredNav.map((item) => (
          <li key={item.path}>
            <NavLink to={item.path}>{item.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Sidebar;


// import { NavLink } from "react-router-dom";

// const Sidebar = () => {
//   return (
//     <aside className="sidebar">
//       <ul>
//         <li>
//           <NavLink to="/dashboard" end>
//             Dashboard
//           </NavLink>
//         </li>

//         <li>
//           <NavLink to="/users">
//             Users
//           </NavLink>
//         </li>

//         <li>
//           <NavLink to="/settings">
//             Settings
//           </NavLink>
//         </li>

//         <li>
//           <NavLink to="/profile">
//             Profile
//           </NavLink>
//         </li>
        
//       </ul>
//     </aside>
//   );
// };

// export default Sidebar;

