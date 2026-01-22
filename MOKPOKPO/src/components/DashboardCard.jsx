import React from 'react';

const DashboardCard = ({ icon: Icon, title, description, onClick, color }) => {
  const colorClasses = {
    indigo: 'text-indigo-600',
    green: 'text-green-600',
    purple: 'text-purple-600'
  };

  return (
    <button onClick={onClick} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition text-left">
      <Icon className={`w-12 h-12 ${colorClasses[color]} mb-4`} />
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </button>
  );
};

export default DashboardCard;