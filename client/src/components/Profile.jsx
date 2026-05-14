import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="container py-16 text-center">
        <p className="text-[#505050] mb-4">Please sign in to view your profile.</p>
        <Link to="/login" className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors inline-block">Sign In</Link>
      </div>
    );
  }

  const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="container py-8">
      <div className="bg-white border border-[#DEE2E7] rounded-lg p-8 shadow-sm max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
        <div className="flex items-center gap-6 mb-8 pb-8 border-b border-[#DEE2E7]">
          <div className="w-24 h-24 rounded-full bg-[#E3F0FF] flex items-center justify-center text-primary text-3xl font-bold">
            {initials}
          </div>
          <div>
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-[#505050]">{user.email}</p>
            {user.role === 'admin' && (
              <span className="inline-block mt-1 bg-primary text-white text-xs px-2 py-0.5 rounded-full font-semibold">Admin</span>
            )}
          </div>
        </div>
        <div className="space-y-4">
          <Link to="/orders" className="w-full text-left p-4 border border-[#DEE2E7] rounded-lg hover:bg-shade transition-colors flex justify-between items-center">
            <span>My Orders</span>
            <span className="text-[#8B96A5]">→</span>
          </Link>
          <Link to="/cart" className="w-full text-left p-4 border border-[#DEE2E7] rounded-lg hover:bg-shade transition-colors flex justify-between items-center">
            <span>My Cart</span>
            <span className="text-[#8B96A5]">→</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full text-left p-4 border border-[#DEE2E7] rounded-lg hover:bg-red-50 text-[#FA3434] transition-colors flex justify-between items-center"
          >
            <span>Sign Out</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
