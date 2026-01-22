import React from 'react';

const PersonalInfoStep = ({ studentData, setStudentData }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Informations personnelles</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nom</label>
          <input
            type="text"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={studentData.nom}
            onChange={(e) => setStudentData({...studentData, nom: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Prénoms</label>
          <input
            type="text"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={studentData.prenom}
            onChange={(e) => setStudentData({...studentData, prenom: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Date de naissance</label>
          <input
            type="date"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={studentData.dateNaissance}
            onChange={(e) => setStudentData({...studentData, dateNaissance: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Lieu de naissance</label>
          <input
            type="text"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={studentData.lieuNaissance}
            onChange={(e) => setStudentData({...studentData, lieuNaissance: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Sexe</label>
          <select
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={studentData.sexe}
            onChange={(e) => setStudentData({...studentData, sexe: e.target.value})}
          >
            <option value="">Sélectionner</option>
            <option value="M">Masculin</option>
            <option value="F">Féminin</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoStep;