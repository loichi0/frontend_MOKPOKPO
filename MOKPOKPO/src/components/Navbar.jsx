import React from 'react';
import { GraduationCap } from 'lucide-react';

const Navbar = ({ currentUser, handleLogout }) => {
  return (
    <nav className="bg-indigo-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-8 h-8" />
          <h1 className="text-xl font-bold">Portail Universitaire MOKPOKPO </h1>
        </div>
        <div className="flex items-center gap-4">
          <span>{currentUser?.email}</span>
          <button onClick={handleLogout} className="px-4 py-2 bg-indigo-500 rounded hover:bg-indigo-400 transition">
            Déconnexion
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;