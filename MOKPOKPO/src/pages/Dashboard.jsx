import React from 'react';
import { User, BookOpen, FileText } from 'lucide-react';
import Navbar from '../components/Navbar';
import DashboardCard from '../components/DashboardCard';

const Dashboard = ({ currentUser, studentData, setCurrentPage, handleLogout }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentUser={currentUser} handleLogout={handleLogout} />

      <div className="container mx-auto p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Tableau de bord</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <DashboardCard icon={User} title="Mes informations" description="Renseigner vos informations personnelles et scolaires" onClick={() => setCurrentPage('form')} color="indigo" />
          <DashboardCard icon={BookOpen} title="Établissements" description="Consulter les établissements et formations disponibles" onClick={() => setCurrentPage('etablissements')} color="green" />
          <DashboardCard icon={FileText} title="Candidature" description="Postuler aux concours et formations" onClick={() => setCurrentPage('candidature')} color="purple" />
        </div>

        {studentData.candidatureEnCours && (
          <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Candidature en cours</h3>
            <p className="text-green-700">Établissement: {studentData.etablissementChoisi}</p>
            <p className="text-green-700">Formation: {studentData.formationChoisie}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;