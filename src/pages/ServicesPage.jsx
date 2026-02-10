import React from 'react';
import { Heart, Activity, Stethoscope, Users, Eye, Bone, Brain, Microscope, Calendar } from 'lucide-react';

const ServicesPage = ({ navigateTo }) => {
  const services = [
    {
      icon: <Heart className="w-8 h-8" />,
      titre: "Cardiologie",
      description: "Soins cardiaques avancés avec équipement de pointe",
      details: "Consultation, ECG, Échographie cardiaque, Holter, Test d'effort",
      image: "from-red-400 to-red-600",
      tarif: "À partir de 25 000 FCFA"
    },
    {
      icon: <Activity className="w-8 h-8" />,
      titre: "Urgences 24/7",
      description: "Service d'urgence disponible jour et nuit",
      details: "Médecins urgentistes, Ambulances équipées, Réanimation",
      image: "from-orange-400 to-orange-600",
      tarif: "Selon intervention"
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      titre: "Médecine Générale",
      description: "Consultations et suivi médical complet",
      details: "Bilans de santé, Suivi chronique, Prévention, Certificats",
      image: "from-blue-400 to-blue-600",
      tarif: "À partir de 15 000 FCFA"
    },
    {
      icon: <Users className="w-8 h-8" />,
      titre: "Pédiatrie",
      description: "Soins spécialisés pour enfants et nourrissons",
      details: "Vaccinations, Suivi croissance, Consultations, Urgences pédiatriques",
      image: "from-pink-400 to-pink-600",
      tarif: "À partir de 20 000 FCFA"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      titre: "Ophtalmologie",
      description: "Soins des yeux et chirurgie oculaire",
      details: "Examens de vue, Chirurgie laser, Lunettes, Cataracte",
      image: "from-teal-400 to-teal-600",
      tarif: "À partir de 30 000 FCFA"
    },
    {
      icon: <Bone className="w-8 h-8" />,
      titre: "Orthopédie",
      description: "Traumatologie et chirurgie osseuse",
      details: "Fractures, Prothèses, Rééducation, Arthroscopie",
      image: "from-gray-400 to-gray-600",
      tarif: "À partir de 35 000 FCFA"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      titre: "Neurologie",
      description: "Troubles neurologiques et cérébraux",
      details: "IRM, Scanner, EEG, Consultations spécialisées, AVC",
      image: "from-indigo-400 to-indigo-600",
      tarif: "À partir de 40 000 FCFA"
    },
    {
      icon: <Microscope className="w-8 h-8" />,
      titre: "Laboratoire",
      description: "Analyses médicales complètes",
      details: "Biologie, Bactériologie, Sérologie, Anatomopathologie",
      image: "from-green-400 to-green-600",
      tarif: "Selon analyses"
    }
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-br from-hcy-blue-500 to-hcy-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Nos Services Médicaux</h1>
          <p className="text-xl text-hcy-blue-100">Excellence et professionnalisme dans chaque département</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Icon */}
              <div className={`bg-gradient-to-br ${service.image} text-white w-20 h-20 rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.titre}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>

              {/* Details */}
              <div className="border-t border-gray-200 pt-4 mb-4">
                <p className="text-sm text-gray-500 font-medium mb-2">Services inclus:</p>
                <p className="text-gray-700 text-sm">{service.details}</p>
              </div>

              {/* Tarif */}
              <div className="bg-hcy-blue-50 p-3 rounded-lg mb-4">
                <p className="text-sm text-gray-600 mb-1">Tarif consultation</p>
                <p className="text-hcy-blue-600 font-bold">{service.tarif}</p>
              </div>

              {/* CTA */}
              <button
                onClick={() => navigateTo('rendez-vous')}
                className="w-full bg-hcy-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-hcy-blue-600 transition flex items-center justify-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Prendre rendez-vous
              </button>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Besoin d'informations ?</h3>
          <p className="text-hcy-blue-100 mb-6 text-lg">
            Notre équipe est disponible pour répondre à toutes vos questions sur nos services
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="tel:+237222XXXXXX" 
              className="bg-white text-hcy-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-hcy-blue-50 transition"
            >
              Appelez-nous: +237 222 XX XX XX
            </a>
            <button
              onClick={() => navigateTo('rendez-vous')}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-hcy-blue-600 transition"
            >
              Prendre rendez-vous
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
