import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Mail, Info, Home as HomeIcon, Briefcase, AlertTriangle } from 'lucide-react';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchUserDetail = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        const roles = ["Frontend Developer", "UI/UX Designer", "Full Stack Engineer", "Project Manager", "DevOps Engineer"];
        const enrichedUser = {
          ...response.data,
          role: roles[(response.data.id - 1) % roles.length],
          avatar: `https://i.pravatar.cc/150?img=${response.data.id + 10}`,
          bio: response.data.company.catchPhrase,
          website: response.data.website
        };
        
        setUser(enrichedUser);
        setError(false);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="text-center py-20">
        <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900">User Not Found</h2>
        <button onClick={() => navigate('/users')} className="mt-6 bg-blue-600 text-white font-medium py-2 px-6 rounded-lg hover:bg-blue-700">
          Back to Users Directory
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-600 hover:text-blue-600 font-medium mb-6">
        <ArrowLeft className="w-5 h-5 mr-2" /> Back to Users
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-600"></div>
        <div className="px-8 pb-8 relative">
          <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full border-4 border-white shadow-md absolute -top-16 bg-white"/>
          <div className="mt-20">
            <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-xl text-blue-600 font-medium mt-1 mb-6 flex items-center gap-2"><Briefcase className="w-5 h-5" /> {user.role}</p>
            <div className="bg-gray-50 rounded-xl p-6 mb-8 border border-gray-100">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Biography</h3>
              <p className="text-gray-700 italic">"{user.bio}"</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Contact Info</h3>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700"><Mail className="w-5 h-5 text-gray-400 mr-3" />{user.email}</li>
                  <li className="flex items-center text-gray-700"><Info className="w-5 h-5 text-gray-400 mr-3" />{user.website}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
