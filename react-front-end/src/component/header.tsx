import { useEffect, useState } from "react";
import { getProfile } from "../api/profile.api";

type ProfileData = {
  role: string;
};

const Header = () => {
  const [profile, setProfile] = useState<ProfileData | null>(null);

  useEffect(() => {
    getProfile().then((user) => {
      setProfile({ role: user.role });
    });
  }, []);

  return (
    <header className="header">
      <h2>Admin Panel</h2>

      <div className="header-right">
        <span>{profile?.role}</span>
      </div>
    </header>
  );
};

export default Header;
