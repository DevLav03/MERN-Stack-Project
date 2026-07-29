import type { UserRole } from "../api/users.api";

type NavItem = {
  label: string;
  path: string;
  roles: UserRole[];
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    roles: ["admin", "user"],
  },
  {
    label: "Users",
    path: "/users",
    roles: ["admin", "user"],
  },
  {
    label: "Settings",
    path: "/settings",
    roles: ["admin"],
  },
  {
    label: "Profile",
    path: "/profile",
    roles: ["admin", "user"],
  },
];
