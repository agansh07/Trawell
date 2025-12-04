// apps/web/src/components/Profile.jsx
import React from "react";
import EditProfile from "./EditProfile";
import { useSelector } from "react-redux";

const Profile = () => {
  const user = useSelector((store) => store.user);
  
  // FIXED: Handle both nested and flat user structures
  const userData = user?.user || user;
  
  console.log("Profile component - User data:", userData);
  
  if (!userData) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">Loading user profile...</div>
      </div>
    );
  }

  // Check if user has required fields
  if (!userData.firstName || !userData.lastName) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg text-red-500">
          User data incomplete. Please refresh the page.
        </div>
      </div>
    );
  }

  return (
    <>
      <div>
        {/* Pass the standardized userData object */}
        <EditProfile user={userData} />
      </div>
    </>
  );
};

export default Profile;