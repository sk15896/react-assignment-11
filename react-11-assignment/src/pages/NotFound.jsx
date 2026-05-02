import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-9xl font-black text-gray-200">404</h1>
        <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-4">Page Not Found</h2>
        <Link to="/" className="inline-flex items-center bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 shadow-sm">
          <HomeIcon className="w-5 h-5 mr-2" /> Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;