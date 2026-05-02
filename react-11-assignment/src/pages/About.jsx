import React from 'react';
import { Info, Mail, Home as HomeIcon } from 'lucide-react';

export const About = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-48 bg-gradient-to-r from-blue-900 to-indigo-800 flex items-center justify-center">
          <h1 className="text-4xl font-bold text-white flex items-center gap-3">
            <Info className="w-10 h-10" /> About Our App
          </h1>
        </div>
        <div className="p-8 md:p-12 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              This application was built as part of Assignment 11 to demonstrate proficiency in 
              React Router DOM v6. It highlights core functionalities such as configuring browsers routers, 
              defining multi-tiered routes, managing state between pages, and applying active navigation styles.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Technical Stack</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> React 18</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> React Router DOM</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Axios HTTP Client</li>
                <li className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Tailwind CSS</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Contact Details</h3>
              <div className="space-y-3 text-gray-600">
                <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-gray-400"/> support@entri.app</p>
                <p className="flex items-center gap-2"><HomeIcon className="w-4 h-4 text-gray-400"/> 123 Dev Street, Tech City</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;

