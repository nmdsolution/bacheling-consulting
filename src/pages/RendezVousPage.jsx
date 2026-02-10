import React, { useState } from 'react';
import { Calendar, CheckCircle } from 'lucide-react';

const RendezVousPage = () => {
  const [formData, setFormData] = useState({
    nom: '',
    telephone: '',
    email: '',
    service: '',
    medecin: '',
    date: '',
    heure: '',
    message: ''
  });

  const services = [
    'Cardiologie',
    'Urgences',
    'Médecine Générale',
    'Pédiatrie',
    'Ophtalmologie',
    'Orthopédie',
    'Neurologie',
    'Laboratoire'
  ];

  const medecins = [
    { nom: 'Dr. Marie NGUYEN', specialite: 'Cardiologie' },
    { nom: 'Dr. Paul FOTSO', specialite: 'Chirurgie' },
    { nom: 'Dr. Grace MBIDA', specialite: 'Pédiatrie' },
    { nom: 'Dr. Jean KAMGA', specialite: 'Urgences' },
    { nom: 'Dr. Sarah TCHOUNKE', specialite: 'Ophtalmologie' },
    { nom: 'Dr. Ibrahim HASSAN', specialite: 'Orthopédie' }
  ];

  const horaires = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30'
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (!formData.nom || !formData.telephone || !formData.email || !formData.service || !formData.date || !formData.heure) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }
    
    alert(`✅ Rendez-vous confirmé!

Nom: ${formData.nom}
Service: ${formData.service}
Date: ${formData.date}
Heure: ${formData.heure}

Un email de confirmation vous a été envoyé.
(Démo - sans backend)`);

    // Reset form
    setFormData({
      nom: '',
      telephone: '',
      email: '',
      service: '',
      medecin: '',
      date: '',
      heure: '',
      message: ''
    });
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-br from-hcy-blue-500 to-hcy-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Prendre Rendez-vous</h1>
          <p className="text-xl text-hcy-blue-100">Réservez votre consultation en quelques clics</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Instructions */}
        <div className="bg-hcy-blue-50 border-l-4 border-blue-600 p-6 mb-8 rounded-r-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Comment prendre rendez-vous ?</h3>
          <ul className="space-y-2 text-blue-800">
            <li>✓ Remplissez le formulaire ci-dessous</li>
            <li>✓ Choisissez votre service et votre médecin</li>
            <li>✓ Sélectionnez une date et un horaire disponible</li>
            <li>✓ Vous recevrez une confirmation par email et SMS</li>
          </ul>
        </div>

        {/* Formulaire */}
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations du patient</h2>
          
          {/* Informations personnelles */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Nom Complet <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleInputChange}
                placeholder="Jean DUPONT"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Téléphone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="telephone"
                value={formData.telephone}
                onChange={handleInputChange}
                placeholder="+237 6XX XX XX XX"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none transition"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="votre@email.com"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none transition"
            />
          </div>

          {/* Service et Médecin */}
          <h3 className="text-xl font-bold text-gray-900 mb-4 mt-8">Consultation souhaitée</h3>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Service <span className="text-red-500">*</span>
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none transition"
              >
                <option value="">Sélectionnez un service</option>
                {services.map((service, index) => (
                  <option key={index} value={service}>{service}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Médecin (optionnel)
              </label>
              <select
                name="medecin"
                value={formData.medecin}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none transition"
              >
                <option value="">Aucune préférence</option>
                {medecins.map((medecin, index) => (
                  <option key={index} value={medecin.nom}>
                    {medecin.nom} - {medecin.specialite}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date et Heure */}
          <h3 className="text-xl font-bold text-gray-900 mb-4 mt-8">Date et horaire</h3>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                min={today}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Heure <span className="text-red-500">*</span>
              </label>
              <select
                name="heure"
                value={formData.heure}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none transition"
              >
                <option value="">Sélectionnez une heure</option>
                {horaires.map((heure, index) => (
                  <option key={index} value={heure}>{heure}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Message */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Motif de consultation (optionnel)
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows="4"
              placeholder="Décrivez brièvement le motif de votre consultation..."
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none transition"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-hcy-blue-500 text-white py-4 rounded-lg font-semibold hover:bg-hcy-blue-600 transition flex items-center justify-center text-lg shadow-lg"
          >
            <Calendar className="w-6 h-6 mr-2" />
            Confirmer le Rendez-vous
          </button>

          {/* Info */}
          <div className="mt-6 text-center text-sm text-gray-600">
            <p>En confirmant, vous acceptez de recevoir une confirmation par email et SMS</p>
          </div>
        </div>

        {/* Urgences */}
        <div className="mt-8 bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
          <h3 className="text-lg font-semibold text-red-900 mb-2">🚨 En cas d'urgence</h3>
          <p className="text-red-800 mb-3">
            Si vous êtes dans une situation d'urgence médicale, ne prenez pas rendez-vous en ligne.
          </p>
          <a 
            href="tel:+237222XXXXXX"
            className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Appelez les urgences: +237 222 XX XX XX
          </a>
        </div>
      </div>
    </div>
  );
};

export default RendezVousPage;
