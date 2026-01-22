import React, { useState } from 'react';
import { FileText, ArrowLeft, Edit, Trash2 } from 'lucide-react';
import { etablissements } from '../data/etablissements';

const ApplicationPage = ({ studentData, setStudentData, setCurrentPage, saveUserData }) => {
  const selectedEtab = etablissements.find(e => e.nom === studentData.etablissementChoisi);

  // Vérifier si une candidature est déjà en cours
  const hasActiveApplication = studentData.candidatureEnCours === true;

  // État local pour gérer le mode édition
  const [isEditing, setIsEditing] = useState(false);

  const submitApplication = () => {
    if (!studentData.etablissementChoisi || !studentData.formationChoisie) {
      alert('Veuillez sélectionner un établissement et une formation');
      return;
    }

    const updatedData = {
      ...studentData,
      candidatureEnCours: true
    };

    setStudentData(updatedData);
    saveUserData(updatedData); // Passer directement les nouvelles données
    setIsEditing(false);
    alert('Votre candidature a été soumise avec succès !');
    setCurrentPage('dashboard');
  };

  const deleteApplication = () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette candidature ?')) {
      const updatedData = {
        ...studentData,
        etablissementChoisi: '',
        formationChoisie: '',
        candidatureEnCours: false
      };
      setStudentData(updatedData);
      saveUserData(updatedData); // Passer directement les nouvelles données
      setIsEditing(false);
      alert('Candidature supprimée avec succès');
    }
  };

  const startEditing = () => {
    setIsEditing(true);
  };

  const saveEdits = () => {
    if (!studentData.etablissementChoisi || !studentData.formationChoisie) {
      alert('Veuillez sélectionner un établissement et une formation');
      return;
    }

    saveUserData(studentData); // Sauvegarder les données actuelles
    setIsEditing(false);
    alert('Candidature modifiée avec succès !');
  };

  const cancelEditing = () => {
    setIsEditing(false);
  };

  // Déterminer si les champs doivent être désactivés
  const fieldsDisabled = hasActiveApplication && !isEditing;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-indigo-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Postuler à une formation</h1>
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="px-4 py-2 bg-indigo-500 rounded hover:bg-indigo-400 transition"
          >
            Retour au tableau de bord
          </button>
        </div>
      </nav>

      <div className="container mx-auto p-6 max-w-2xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Bouton Retour en haut */}
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="mb-4 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Retour au tableau de bord
          </button>

          <h2 className="text-2xl font-bold mb-6">Postuler à une formation</h2>

          {!studentData.nom || !studentData.prenom ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-yellow-800">Veuillez d'abord remplir vos informations personnelles et scolaires dans la section "Mes informations".</p>
              <button
                onClick={() => setCurrentPage('form')}
                className="mt-3 flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium"
              >
                <Edit className="w-4 h-4" />
                Aller à "Mes informations"
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Informations du candidat:</h3>
                    <p className="text-sm">Nom: {studentData.nom} {studentData.prenom}</p>
                    <p className="text-sm">Série: {studentData.serieBac2 || 'Non renseignée'}</p>
                    <p className="text-sm">Année d'obtention: {studentData.anneeObtentionBac2 || 'Non renseignée'}</p>
                  </div>
                  <button
                    onClick={() => setCurrentPage('form')}
                    className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    <Edit className="w-4 h-4" />
                    Modifier
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Établissement</label>
                  <select
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed transition"
                    value={studentData.etablissementChoisi}
                    onChange={(e) => setStudentData({ ...studentData, etablissementChoisi: e.target.value, formationChoisie: '' })}
                    disabled={fieldsDisabled}
                  >
                    <option value="">Sélectionner un établissement</option>
                    {etablissements.map((etab) => (
                      <option key={etab.id} value={etab.nom}>{etab.nom}</option>
                    ))}
                  </select>
                </div>

                {selectedEtab && (
                  <div>
                    <label className="block text-sm font-medium mb-1">Formation</label>
                    <select
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed transition"
                      value={studentData.formationChoisie}
                      onChange={(e) => setStudentData({ ...studentData, formationChoisie: e.target.value })}
                      disabled={fieldsDisabled}
                    >
                      <option value="">Sélectionner une formation</option>
                      {selectedEtab.formations.map((formation, idx) => (
                        <option key={idx} value={formation}>{formation}</option>
                      ))}
                    </select>
                  </div>
                )}

                {selectedEtab && (
                  <div className="p-4 bg-indigo-50 rounded-lg">
                    <h4 className="font-semibold mb-2">Matières requises:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedEtab.matieresRequises.map((matiere, idx) => (
                        <span key={idx} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                          {matiere}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Message pour candidature en cours */}
                {hasActiveApplication && !isEditing && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-800 font-semibold mb-2">
                      ✅ Vous avez une candidature en cours
                    </p>
                    <p className="text-green-700 text-sm mb-1">
                      <strong>Établissement:</strong> {studentData.etablissementChoisi}
                    </p>
                    <p className="text-green-700 text-sm">
                      <strong>Formation:</strong> {studentData.formationChoisie}
                    </p>
                  </div>
                )}

                {/* Message en mode édition */}
                {isEditing && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-blue-800 font-semibold mb-2">
                      ✏️ Mode édition activé
                    </p>
                    <p className="text-blue-700 text-sm">
                      Modifiez votre établissement et/ou formation, puis cliquez sur "Enregistrer les modifications".
                    </p>
                  </div>
                )}

                {/* Boutons d'action */}
                <div className="flex gap-3 pt-4">
                  {!hasActiveApplication ? (
                    // Aucune candidature en cours : bouton Soumettre
                    <>
                      <button
                        onClick={() => setCurrentPage('dashboard')}
                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center justify-center gap-2"
                      >
                        <ArrowLeft className="w-5 h-5" />
                        Retour
                      </button>
                      <button
                        onClick={submitApplication}
                        disabled={!studentData.etablissementChoisi || !studentData.formationChoisie}
                        className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <FileText className="w-5 h-5" />
                        Soumettre
                      </button>
                    </>
                  ) : isEditing ? (
                    // Mode édition : boutons Annuler et Enregistrer
                    <>
                      <button
                        onClick={cancelEditing}
                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center justify-center gap-2"
                      >
                        Annuler
                      </button>
                      <button
                        onClick={saveEdits}
                        disabled={!studentData.etablissementChoisi || !studentData.formationChoisie}
                        className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <FileText className="w-5 h-5" />
                        Enregistrer les modifications
                      </button>
                    </>
                  ) : (
                    // Candidature en cours, non en édition : boutons Modifier et Supprimer
                    <>
                      <button
                        onClick={() => setCurrentPage('dashboard')}
                        className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center justify-center gap-2"
                      >
                        <ArrowLeft className="w-5 h-5" />
                        Retour
                      </button>
                      <button
                        onClick={startEditing}
                        className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                      >
                        <Edit className="w-5 h-5" />
                        Modifier
                      </button>
                      <button
                        onClick={deleteApplication}
                        className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition flex items-center justify-center gap-2"
                      >
                        <Trash2 className="w-5 h-5" />
                        Supprimer
                      </button>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationPage;