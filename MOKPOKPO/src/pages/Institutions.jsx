import React from 'react';
import { etablissements } from '../data/etablissements';
import InstitutionCard from '../components/InstitutionCard';

const Institutions = ({ setCurrentPage }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-indigo-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Établissements et Formations</h1>
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="px-4 py-2 bg-indigo-500 rounded hover:bg-indigo-400 transition"
          >
            Retour
          </button>
        </div>
      </nav>
      
      <div className="container mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">Découvrez nos établissements</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {etablissements.map((etab) => (
            <InstitutionCard key={etab.id} etablissement={etab} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Institutions;