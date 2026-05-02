import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserCard from '../components/UserCard';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)');
        const roles = ["Frontend Developer", "UI/UX Designer", "Full Stack Engineer", "Project Manager", "DevOps Engineer"];
        
        const enrichedUsers = response.data.map((user, index) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          role: roles[index % roles.length],
          avatar: `https://i.pravatar.cc/150?img=${user.id + 10}`,
          bio: user.company.catchPhrase
        }));

        setUsers(enrichedUsers);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching users:", error);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div>
      <div className="mb-8 text-center md:text-left">
        <h1 className="text-3xl font-bold text-gray-900">User Directory</h1>
        <p className="text-gray-500 mt-2">Browse our team members and view their detailed profiles.</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {users.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Users;
