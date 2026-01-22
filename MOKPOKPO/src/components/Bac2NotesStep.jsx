import React from 'react';
import { etablissements } from '../data/etablissements';

const Bac2NotesStep = ({ studentData, setStudentData }) => {
  const selectedEtab = etablissements.find(e => e.nom === studentData.etablissementChoisi);
  const matieres = selectedEtab ? selectedEtab.matieresRequises : ['Mathématiques', 'Physique', 'Français', 'Anglais'];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Notes du relevé de Bac2</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {matieres.map((matiere) => (
          <div key={matiere}>
            <label className="block text-sm font-medium mb-1">{matiere}</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="20"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              value={studentData.notesBac2[matiere] || ''}
              onChange={(e) => setStudentData({
                ...studentData,
                notesBac2: { ...studentData.notesBac2, [matiere]: e.target.value }
              })}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bac2NotesStep;