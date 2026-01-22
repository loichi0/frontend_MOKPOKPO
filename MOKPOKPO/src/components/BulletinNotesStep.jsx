import React from 'react';
import { etablissements } from '../data/etablissements';

const BulletinNotesStep = ({ studentData, setStudentData }) => {
  const selectedEtab = etablissements.find(e => e.nom === studentData.etablissementChoisie);
  const matieres = selectedEtab ? selectedEtab.matieresRequises : ['Mathématiques', 'Physique', 'Français', 'Anglais'];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Notes des bulletins (Seconde, Première, Terminale)</h2>
      
      {['Seconde', 'Premiere', 'Terminale'].map((classe) => (
        <div key={classe} className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-indigo-600">
            {classe === 'Premiere' ? 'Première' : classe}
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {['t1/S1', 't2/S2', 't3'].map((trimestre, idx) => (
              <div key={trimestre} className="border p-3 rounded">
                <h4 className="font-medium mb-2 text-sm">Trimestre ou Semestre {idx + 1}</h4>
                {matieres.map((matiere) => (
                  <div key={matiere} className="mb-2">
                    <label className="block text-xs mb-1">{matiere}</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max="20"
                      className="w-full px-2 py-1 border rounded text-sm"
                      value={studentData[`notes${classe}`]?.[trimestre]?.[matiere] || ''}
                      onChange={(e) => {
                        const key = `notes${classe}`;
                        setStudentData({
                          ...studentData,
                          [key]: {
                            ...studentData[key],
                            [trimestre]: {
                              ...studentData[key][trimestre],
                              [matiere]: e.target.value
                            }
                          }
                        });
                      }}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default BulletinNotesStep;