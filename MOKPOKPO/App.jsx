import React, { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ApplicationForm from './pages/ApplicationForm';
import Institutions from './pages/Institutions';
import ApplicationPage from './pages/ApplicationPage';

const App = () => {
  const [currentPage, setCurrentPage] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [studentData, setStudentData] = useState({
    nom: '', prenom: '', dateNaissance: '', lieuNaissance: '', sexe: '',
    anneeObtentionBac2: '', etablissementProvenance: '', serieBac2: '',
    notesBac1: {}, notesBac2: {},
    notesSeconde: { t1: {}, t2: {}, t3: {} },
    notesPremiere: { t1: {}, t2: {}, t3: {} },
    notesTerminale: { t1: {}, t2: {}, t3: {} },
    etablissementChoisi: '', formationChoisie: '', candidatureEnCours: false
  });

  const saveUserData = () => {
    if (currentUser) {
      const updatedUsers = users.map(u =>
        u.id === currentUser.id ? { ...u, data: studentData } : u
      );
      setUsers(updatedUsers);
      setCurrentUser({ ...currentUser, data: studentData });
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('login');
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