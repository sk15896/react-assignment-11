import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-12">
      <section className="text-center py-16 px-4 sm:px-6 lg:px-8 bg-white rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Welcome to the <span className="text-blue-600">React Router</span> App
        </h1>
        <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto mb-8">
          This application demonstrates powerful navigation capabilities, dynamic routing, programmatic navigation, and API integration using Axios.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button onClick={() => navigate('/users')} className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 shadow-sm hover:shadow">
            Browse Users
          </button>
          <button onClick={() => navigate('/about')} className="bg-white text-gray-700 font-bold py-3 px-8 rounded-lg border border-gray-200 hover:bg-gray-50 hover:text-blue-600 shadow-sm">
            Learn More
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: 'Dynamic Routing', desc: 'Seamlessly render components based on URL parameters.' },
          { title: 'Nested Layouts', desc: 'Maintain consistent UI headers and footers across pages.' },
          { title: 'Axios Fetching', desc: 'Real-time simulated data fetching using the Axios library.' }
        ].map((feature, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
              <AlertTriangle className="w-6 h-6 rotate-180" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-gray-500">{feature.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;