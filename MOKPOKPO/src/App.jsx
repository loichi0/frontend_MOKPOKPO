import React, { useState, useEffect } from 'react'; // Ajout de useEffect
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ApplicationForm from './pages/ApplicationForm';
import Institutions from './pages/Institutions';
import ApplicationPage from './pages/ApplicationPage';

const App = () => {
  // 1. Initialisation de la liste des utilisateurs depuis le LocalStorage
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('univ_users');
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  // 2. Initialisation de la session (pour rester connecté au rafraîchissement)
  const [currentUser, setCurrentUser] = useState(() => {
    const savedSession = localStorage.getItem('univ_session');
    return savedSession ? JSON.parse(savedSession) : null;
  });

  // 3. Initialisation de la page actuelle (Dashboard si déjà connecté)
  const [currentPage, setCurrentPage] = useState(() => {
    return localStorage.getItem('univ_session') ? 'dashboard' : 'login';
  });

  const [studentData, setStudentData] = useState({
    nom: '', prenom: '', dateNaissance: '', lieuNaissance: '', sexe: '',
    anneeObtentionBac2: '', etablissementProvenance: '', serieBac2: '',
    notesBac1: {}, notesBac2: {},
    notesSeconde: { t1: {}, t2: {}, t3: {} },
    notesPremiere: { t1: {}, t2: {}, t3: {} },
    notesTerminale: { t1: {}, t2: {}, t3: {} },
    etablissementChoisi: '', formationChoisie: '', candidatureEnCours: false
  });

  // 4. SAUVEGARDE AUTOMATIQUE des utilisateurs
  useEffect(() => {
    localStorage.setItem('univ_users', JSON.stringify(users));
  }, [users]);

  // 5. SAUVEGARDE AUTOMATIQUE de la session
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('univ_session', JSON.stringify(currentUser));
      // Si l'utilisateur a des données sauvegardées, on les charge
      if (currentUser.data) setStudentData(currentUser.data);
    } else {
      localStorage.removeItem('univ_session');
    }
  }, [currentUser]);

  const saveUserData = (dataToSave) => {
    if (currentUser) {
      const dataToStore = dataToSave || studentData;
      const updatedUsers = users.map(u =>
        u.id === currentUser.id ? { ...u, data: dataToStore } : u
      );
      setUsers(updatedUsers);
      setCurrentUser({ ...currentUser, data: dataToStore });
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('login');
    // On vide les données du formulaire pour le prochain utilisateur
    setStudentData({
      nom: '', prenom: '', dateNaissance: '', lieuNaissance: '', sexe: '',
      anneeObtentionBac2: '', etablissementProvenance: '', serieBac2: '',
      notesBac1: {}, notesBac2: {},
      notesSeconde: { t1: {}, t2: {}, t3: {} },
      notesPremiere: { t1: {}, t2: {}, t3: {} },
      notesTerminale: { t1: {}, t2: {}, t3: {} },
      etablissementChoisi: '', formationChoisie: '', candidatureEnCours: false
    });
  };

  return (
    <div>
      {currentPage === 'login' && (
        <Login
          users={users}
          setUsers={setUsers}
          setCurrentUser={setCurrentUser}
          setCurrentPage={setCurrentPage}
          setStudentData={setStudentData}
        />
      )}
      {currentPage === 'dashboard' && (
        <Dashboard
          currentUser={currentUser}
          studentData={studentData}
          setCurrentPage={setCurrentPage}
          handleLogout={handleLogout}
        />
      )}
      {currentPage === 'form' && (
        <ApplicationForm
          studentData={studentData}
          setStudentData={setStudentData}
          setCurrentPage={setCurrentPage}
          saveUserData={saveUserData}
        />
      )}
      {currentPage === 'etablissements' && (
        <Institutions setCurrentPage={setCurrentPage} />
      )}
      {currentPage === 'candidature' && (
        <ApplicationPage
          studentData={studentData}
          setStudentData={setStudentData}
          setCurrentPage={setCurrentPage}
          saveUserData={saveUserData}
        />
      )}
    </div>
  );
};

export default App;