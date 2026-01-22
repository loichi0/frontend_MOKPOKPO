import React from 'react';
import { series } from '../data/etablissements';

const SchoolInfoStep = ({ studentData, setStudentData }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Informations scolaires</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Année d'obtention du Bac2</label>
          <input
            type="number"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={studentData.anneeObtentionBac2}
            onChange={(e) => setStudentData({...studentData, anneeObtentionBac2: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Série du Bac2</label>
          <select
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={studentData.serieBac2}
            onChange={(e) => setStudentData({...studentData, serieBac2: e.target.value})}
          >
            <option value="">Sélectionner</option>
            {series.map(s => <option key={s} value={s}>Série {s}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Établissement de provenance</label>
          <input
            type="text"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={studentData.etablissementProvenance}
            onChange={(e) => setStudentData({...studentData, etablissementProvenance: e.target.value})}
          />
        </div>
      </div>
    </div>
  );
};

export default SchoolInfoStep;