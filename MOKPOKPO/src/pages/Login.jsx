import React, { useState } from 'react';
import { GraduationCap, LogIn, UserPlus, Eye, EyeOff } from 'lucide-react';

const Login = ({ users, setUsers, setCurrentUser, setCurrentPage, setStudentData }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [authForm, setAuthForm] = useState({
    email: '', password: '', confirmPassword: ''
  });

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.email === authForm.email && u.password === authForm.password);
    if (user) {
      setCurrentUser(user);
      setStudentData(user.data || {});
      setCurrentPage('dashboard');
    } else {
      alert('Email ou mot de passe incorrect');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (authForm.password !== authForm.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    if (users.find(u => u.email === authForm.email)) {
      alert('Cet email est déjà utilisé');
      return;
    }
    const newUser = {
      id: users.length + 1,
      email: authForm.email,
      password: authForm.password,
      data: {}
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setCurrentPage('dashboard');
    alert('Inscription réussie !');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <GraduationCap className="w-16 h-16 mx-auto text-indigo-600 mb-4" />
          <h1 className="text-3xl font-bold text-gray-800">Portail Universitaire MOKPOKPO</h1>
          <p className="text-gray-600 mt-2">Plateforme de candidature aux concours</p>
        </div>
        
        <div className="flex gap-4 mb-6">
          <button onClick={() => setIsRegistering(false)} className={`flex-1 py-2 rounded-lg font-semibold transition ${!isRegistering ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}>
            Connexion
          </button>
          <button onClick={() => setIsRegistering(true)} className={`flex-1 py-2 rounded-lg font-semibold transition ${isRegistering ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}>
            Inscription
          </button>
        </div>
        
        <form onSubmit={isRegistering ? handleRegister : handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" value={authForm.email} onChange={(e) => setAuthForm({...authForm, email: e.target.value})} />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
            <div className="relative flex">
              <input 
                type={showPassword ? "text" : "password"}
                required 
                className="w-full px-4 py-2 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                value={authForm.password} 
                onChange={(e) => setAuthForm({...authForm, password: e.target.value})} 
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          
          {isRegistering && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirmer le mot de passe</label>
              <div className="relative flex">
                <input 
                  type={showConfirmPassword ? "text" : "password"}
                  required 
                  className="w-full px-4 py-2 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  value={authForm.confirmPassword} 
                  onChange={(e) => setAuthForm({...authForm, confirmPassword: e.target.value})} 
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          )}
          
          <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2">
            {isRegistering ? <><UserPlus className="w-5 h-5" /> S'inscrire</> : <><LogIn className="w-5 h-5" /> Se connecter</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;