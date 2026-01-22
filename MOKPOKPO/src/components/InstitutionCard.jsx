import React from 'react';

const InstitutionCard = ({ etablissement }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold text-indigo-600 mb-3">{etablissement.nom}</h3>
      
      <div className="mb-4">
        <h4 className="font-semibold mb-2">Formations disponibles:</h4>
        <ul className="list-disc list-inside space-y-1">
          {etablissement.formations.map((formation, idx) => (
            <li key={idx} className="text-gray-700">{formation}</li>
          ))}
        </ul>
      </div>
      
      <div>
        <h4 className="font-semibold mb-2">Matières requises pour le concours:</h4>
        <div className="flex flex-wrap gap-2">
          {etablissement.matieresRequises.map((matiere, idx) => (
            <span key={idx} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
              {matiere}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InstitutionCard;