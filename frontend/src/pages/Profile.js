import React from 'react';
import UserProfile from '../components/UserProfile';

const Profile = () => {
  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      <div>
        <h1 className="text-3xl font-bold">Your Profile</h1>
        <p className="text-muted-foreground mt-1">Manage your account and view your productivity stats</p>
      </div>
      <UserProfile />
    </div>
  );
};

export default Profile;