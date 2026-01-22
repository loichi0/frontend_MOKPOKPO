import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, AlertCircle } from 'lucide-react';
import StepIndicator from '../components/StepIndicator';
import PersonalInfoStep from '../components/PersonalInfoStep';
import SchoolInfoStep from '../components/SchoolInfoStep';
import BulletinNotesStep from '../components/BulletinNotesStep';
import Bac1NotesStep from '../components/Bac1NotesStep';
import Bac2NotesStep from '../components/Bac2NotesStep';

const ApplicationForm = ({ studentData, setStudentData, setCurrentPage, saveUserData }) => {
  const [step, setStep] = useState(1);
  const [showValidationError, setShowValidationError] = useState(false);

  // Fonction de validation pour l'étape 1 : Informations personnelles
  const validateStep1 = () => {
    return (
      studentData.nom &&
      studentData.prenom &&
      studentData.dateNaissance &&
      studentData.lieuNaissance &&
      studentData.sexe
    );
  };

  // Fonction de validation pour l'étape 2 : Informations scolaires
  const validateStep2 = () => {
    return (
      studentData.anneeObtentionBac2 &&
      studentData.etablissementProvenance &&
      studentData.serieBac2
    );
  };

  // Fonction de validation pour l'étape 3 : Notes des bulletins
  const validateStep3 = () => {
    // Cette étape est optionnelle, toujours valide
    return true;
  };

  // Fonction de validation pour l'étape 4 : Notes Bac1
  const validateStep4 = () => {
    // Cette étape est optionnelle, toujours valide
    return true;
  };

  // Fonction de validation pour l'étape 5 : Notes Bac2
  const validateStep5 = () => {
    // Cette étape est optionnelle, toujours valide
    return true;
  };

  // Fonction générique pour obtenir la validation selon l'étape
  const isStepValid = (stepNumber) => {
    switch (stepNumber) {
      case 1: return validateStep1();
      case 2: return validateStep2();
      case 3: return validateStep3();
      case 4: return validateStep4();
      case 5: return validateStep5();
      default: return true;
    }
  };

  // Obtenir les champs manquants pour l'étape actuelle
  const getMissingFields = () => {
    if (step === 1) {
      const fields = [];
      if (!studentData.nom) fields.push('Nom');
      if (!studentData.prenom) fields.push('Prénom');
      if (!studentData.dateNaissance) fields.push('Date de naissance');
      if (!studentData.lieuNaissance) fields.push('Lieu de naissance');
      if (!studentData.sexe) fields.push('Sexe');
      return fields;
    } else if (step === 2) {
      const fields = [];
      if (!studentData.anneeObtentionBac2) fields.push('Année d\'obtention du Bac2');
      if (!studentData.etablissementProvenance) fields.push('Établissement de provenance');
      if (!studentData.serieBac2) fields.push('Série du Bac2');
      return fields;
    }
    return [];
  };

  const handleNext = () => {
    if (isStepValid(step)) {
      setShowValidationError(false);
      setStep(step + 1);
      saveUserData();
    } else {
      setShowValidationError(true);
    }
  };

  const canProceed = isStepValid(step);
  const missingFields = getMissingFields();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-indigo-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Formulaire d'inscription</h1>
          <button
            onClick={() => { setCurrentPage('dashboard'); saveUserData(); }}
            className="px-4 py-2 bg-indigo-500 rounded hover:bg-indigo-400 transition"
          >
            Retour au tableau de bord
          </button>
        </div>
      </nav>

      <div className="container mx-auto p-6 max-w-4xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <StepIndicator currentStep={step} totalSteps={5} />

          {step === 1 && <PersonalInfoStep studentData={studentData} setStudentData={setStudentData} />}
          {step === 2 && <SchoolInfoStep studentData={studentData} setStudentData={setStudentData} />}
          {step === 3 && <BulletinNotesStep studentData={studentData} setStudentData={setStudentData} />}
          {step === 4 && <Bac1NotesStep studentData={studentData} setStudentData={setStudentData} />}
          {step === 5 && <Bac2NotesStep studentData={studentData} setStudentData={setStudentData} />}

          {/* Message d'erreur de validation */}
          {showValidationError && !canProceed && missingFields.length > 0 && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-red-800 font-semibold mb-1">Veuillez remplir tous les champs obligatoires :</p>
                <ul className="text-red-700 text-sm list-disc list-inside">
                  {missingFields.map((field, idx) => (
                    <li key={idx}>{field}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            <button
              onClick={() => { setStep(Math.max(1, step - 1)); setShowValidationError(false); }}
              disabled={step === 1}
              className="flex items-center gap-2 px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="w-5 h-5" /> Précédent
            </button>

            {step < 5 ? (
              <button
                onClick={handleNext}
                disabled={!canProceed}
                className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Suivant <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={() => { saveUserData(); setCurrentPage('dashboard'); alert('Données sauvegardées !'); }}
                className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                <Check className="w-5 h-5" /> Enregistrer
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationForm;