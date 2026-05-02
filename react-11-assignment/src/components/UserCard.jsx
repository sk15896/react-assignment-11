import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';

const UserCard = ({ user }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="h-24 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
      <div className="relative px-6 pb-6">
        <div className="flex justify-center -mt-12 mb-4">
          <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full border-4 border-white shadow-sm object-cover bg-white"/>
        </div>
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{user.name}</h3>
          <p className="text-blue-600 text-sm font-medium mb-3 flex items-center justify-center gap-1">
            <Briefcase className="w-4 h-4" /> {user.role}
          </p>
          <p className="text-gray-500 text-sm line-clamp-2 mb-6 h-10">{user.bio}</p>
          <Link to={`/users/${user.id}`} className="inline-block w-full text-center bg-blue-50 text-blue-600 font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200">
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
