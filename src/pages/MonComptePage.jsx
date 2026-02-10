import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, FileText, Clock, Settings, LogOut, Eye, EyeOff } from 'lucide-react';

const MonComptePage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    nom: '',
    email: '',
    telephone: '',
    password: '',
    confirmPassword: ''
  });
  const [isRegistering, setIsRegistering] = useState(false);

  // Données utilisateur fictives (après connexion)
  const userData = {
    nom: "Jean DUPONT",
    email: "jean.dupont@email.com",
    telephone: "+237 690 XX XX XX",
    adresse: "Yaoundé, Cameroun",
    dateInscription: "15 Janvier 2024"
  };

  const rendezVous = [
    {
      id: 1,
      service: "Cardiologie",
      medecin: "Dr. Marie NGUYEN",
      date: "25 Février 2025",
      heure: "10:00",
      statut: "Confirmé"
    },
    {
      id: 2,
      service: "Médecine Générale",
      medecin: "Dr. Paul FOTSO",
      date: "18 Février 2025",
      heure: "14:30",
      statut: "En attente"
    }
  ];

  const historique = [
    {
      id: 1,
      service: "Consultation Générale",
      medecin: "Dr. Jean KAMGA",
      date: "10 Janvier 2025",
      diagnostic: "Grippe saisonnière"
    },
    {
      id: 2,
      service: "Analyses Laboratoire",
      medecin: "Laboratoire HCY",
      date: "5 Janvier 2025",
      diagnostic: "Bilan sanguin complet"
    }
  ];

  const handleLogin = () => {
    if (loginData.email && loginData.password) {
      setIsLoggedIn(true);
      alert('Connexion réussie! (Démo)');
    } else {
      alert('Veuillez remplir tous les champs');
    }
  };

  const handleRegister = () => {
    if (registerData.password !== registerData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    if (registerData.nom && registerData.email && registerData.telephone && registerData.password) {
      setIsLoggedIn(true);
      setIsRegistering(false);
      alert('Inscription réussie! (Démo)');
    } else {
      alert('Veuillez remplir tous les champs');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ email: '', password: '' });
  };

  // Page de connexion/inscription
  if (!isLoggedIn) {
    return (
      <div className="pt-24 pb-16 min-h-screen bg-gray-50">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="bg-hcy-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-hcy-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                {isRegistering ? 'Créer un compte' : 'Connexion'}
              </h2>
              <p className="text-gray-600 mt-2">
                {isRegistering ? 'Rejoignez HCY' : 'Accédez à votre espace patient'}
              </p>
            </div>

            {!isRegistering ? (
              // Formulaire de connexion
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none"
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Mot de passe</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <button
                  onClick={handleLogin}
                  className="w-full bg-hcy-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-hcy-blue-600 transition"
                >
                  Se connecter
                </button>
                <div className="text-center">
                  <button
                    onClick={() => setIsRegistering(true)}
                    className="text-hcy-blue-600 hover:text-hcy-blue-700 font-medium"
                  >
                    Pas encore de compte ? S'inscrire
                  </button>
                </div>
              </div>
            ) : (
              // Formulaire d'inscription
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Nom complet</label>
                  <input
                    type="text"
                    value={registerData.nom}
                    onChange={(e) => setRegisterData({ ...registerData, nom: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={registerData.email}
                    onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Téléphone</label>
                  <input
                    type="tel"
                    value={registerData.telephone}
                    onChange={(e) => setRegisterData({ ...registerData, telephone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Mot de passe</label>
                  <input
                    type="password"
                    value={registerData.password}
                    onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Confirmer mot de passe</label>
                  <input
                    type="password"
                    value={registerData.confirmPassword}
                    onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none"
                  />
                </div>
                <button
                  onClick={handleRegister}
                  className="w-full bg-hcy-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-hcy-blue-600 transition"
                >
                  S'inscrire
                </button>
                <div className="text-center">
                  <button
                    onClick={() => setIsRegistering(false)}
                    className="text-hcy-blue-600 hover:text-hcy-blue-700 font-medium"
                  >
                    Déjà un compte ? Se connecter
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Page compte connecté
  return (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white bg-opacity-20 w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold">
                {userData.nom.split(' ')[0][0]}
              </div>
              <div>
                <h1 className="text-3xl font-bold">{userData.nom}</h1>
                <p className="text-hcy-blue-100">Patient depuis {userData.dateInscription}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-4 space-y-2">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  activeTab === 'profile' ? 'bg-hcy-blue-50 text-hcy-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <User className="w-5 h-5" />
                <span className="font-medium">Mon Profil</span>
              </button>
              <button
                onClick={() => setActiveTab('appointments')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  activeTab === 'appointments' ? 'bg-hcy-blue-50 text-hcy-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Mes RDV</span>
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  activeTab === 'history' ? 'bg-hcy-blue-50 text-hcy-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <FileText className="w-5 h-5" />
                <span className="font-medium">Historique</span>
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  activeTab === 'settings' ? 'bg-hcy-blue-50 text-hcy-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Settings className="w-5 h-5" />
                <span className="font-medium">Paramètres</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {/* Mon Profil */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Mon Profil</h2>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <User className="w-6 h-6 text-hcy-blue-600" />
                    <div>
                      <p className="text-sm text-gray-500">Nom</p>
                      <p className="font-semibold text-gray-900">{userData.nom}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Mail className="w-6 h-6 text-hcy-blue-600" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="font-semibold text-gray-900">{userData.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <Phone className="w-6 h-6 text-hcy-blue-600" />
                    <div>
                      <p className="text-sm text-gray-500">Téléphone</p>
                      <p className="font-semibold text-gray-900">{userData.telephone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                    <MapPin className="w-6 h-6 text-hcy-blue-600" />
                    <div>
                      <p className="text-sm text-gray-500">Adresse</p>
                      <p className="font-semibold text-gray-900">{userData.adresse}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Mes Rendez-vous */}
            {activeTab === 'appointments' && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Mes Rendez-vous</h2>
                <div className="space-y-4">
                  {rendezVous.map((rdv) => (
                    <div key={rdv.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{rdv.service}</h3>
                          <p className="text-gray-600">{rdv.medecin}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          rdv.statut === 'Confirmé' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {rdv.statut}
                        </span>
                      </div>
                      <div className="flex items-center space-x-6 text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-5 h-5" />
                          <span>{rdv.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-5 h-5" />
                          <span>{rdv.heure}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Historique */}
            {activeTab === 'history' && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Historique Médical</h2>
                <div className="space-y-4">
                  {historique.map((item) => (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{item.service}</h3>
                        <span className="text-sm text-gray-500">{item.date}</span>
                      </div>
                      <p className="text-gray-600 mb-2">{item.medecin}</p>
                      <p className="text-gray-700"><span className="font-semibold">Diagnostic:</span> {item.diagnostic}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Paramètres */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Paramètres</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" defaultChecked className="w-5 h-5 text-hcy-blue-600" />
                        <span className="text-gray-700">Rappels de rendez-vous</span>
                      </label>
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" defaultChecked className="w-5 h-5 text-hcy-blue-600" />
                        <span className="text-gray-700">Nouveaux articles santé</span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Sécurité</h3>
                    <button className="bg-hcy-blue-500 text-white px-6 py-2 rounded-lg hover:bg-hcy-blue-600 transition">
                      Changer le mot de passe
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonComptePage;
