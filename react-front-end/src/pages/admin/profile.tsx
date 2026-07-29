import { useEffect, useState } from "react";

import { getProfile, logout } from "../../api/profile.api";

type ProfileData = {
  id: number;
  name: string;
  email: string;
  role: string;
};

const Profile = () => {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then((data) => setProfile(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!profile) return <p>No profile data</p>;

  return (
    <div>
      <h2>Profile</h2>

      <div>
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Role:</strong> {profile.role}</p>

        <button onClick={logout} className="errorButton">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;