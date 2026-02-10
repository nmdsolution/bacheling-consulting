import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Tag, ArrowRight, Filter } from 'lucide-react';

import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Tag, ArrowRight, Filter } from 'lucide-react';

const EvenementsPage = ({ navigateTo }) => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const categories = ['Tous', 'Conférences', 'Formations', 'Campagnes', 'Portes Ouvertes', 'Webinaires'];

  const evenements = [
    {
      id: 1,
      titre: "Journée Mondiale du Cœur",
      description: "Dépistage gratuit et consultation cardiologique pour tous. Venez faire vérifier votre tension et votre rythme cardiaque.",
      date: "28 Février 2025",
      heure: "8h00 - 17h00",
      lieu: "Hall Principal HCY",
      categorie: "Campagnes",
      participants: "300+",
      statut: "À venir",
      image: "from-hcy-red-400 to-hcy-red-600"
    },
    {
      id: 2,
      titre: "Formation en Premiers Secours",
      description: "Formation pratique aux gestes qui sauvent. Apprenez à réagir face aux urgences du quotidien.",
      date: "15 Mars 2025",
      heure: "9h00 - 16h00",
      lieu: "Salle de Conférence A",
      categorie: "Formations",
      participants: "50",
      statut: "Inscriptions ouvertes",
      image: "from-hcy-yellow-400 to-hcy-yellow-600"
    },
    {
      id: 3,
      titre: "Conférence: Prévention du Diabète",
      description: "Conférence animée par le Dr. Marie NGUYEN sur la prévention et la gestion du diabète de type 2.",
      date: "22 Mars 2025",
      heure: "14h00 - 16h00",
      lieu: "Amphithéâtre HCY",
      categorie: "Conférences",
      participants: "200",
      statut: "À venir",
      image: "from-hcy-blue-400 to-hcy-blue-600"
    },
    {
      id: 4,
      titre: "Portes Ouvertes HCY",
      description: "Visitez nos installations, rencontrez notre équipe et découvrez nos services. Activités pour toute la famille.",
      date: "5 Avril 2025",
      heure: "10h00 - 18h00",
      lieu: "Ensemble du Campus",
      categorie: "Portes Ouvertes",
      participants: "1000+",
      statut: "À venir",
      image: "from-hcy-green-400 to-hcy-green-600"
    },
    {
      id: 5,
      titre: "Webinaire: Santé Mentale",
      description: "Session en ligne sur l'importance de la santé mentale et les ressources disponibles à HCY.",
      date: "12 Avril 2025",
      heure: "18h00 - 19h30",
      lieu: "En ligne (Zoom)",
      categorie: "Webinaires",
      participants: "Illimité",
      statut: "Inscriptions ouvertes",
      image: "from-hcy-blue-400 to-hcy-blue-600"
    },
    {
      id: 6,
      titre: "Campagne de Vaccination COVID-19",
      description: "Vaccination gratuite contre la COVID-19 pour tous. Amenez votre carnet de vaccination.",
      date: "20 Avril 2025",
      heure: "8h00 - 16h00",
      lieu: "Département Pédiatrie",
      categorie: "Campagnes",
      participants: "500+",
      statut: "À venir",
      image: "from-hcy-red-400 to-hcy-red-600"
    },
    {
      id: 7,
      titre: "Formation Continue: Échographie",
      description: "Formation avancée en échographie destinée aux professionnels de santé.",
      date: "28 Avril 2025",
      heure: "8h00 - 17h00",
      lieu: "Service d'Imagerie",
      categorie: "Formations",
      participants: "30",
      statut: "Places limitées",
      image: "from-hcy-yellow-400 to-hcy-yellow-600"
    },
    {
      id: 8,
      titre: "Conférence: Nutrition et Santé",
      description: "Les secrets d'une alimentation équilibrée pour une santé optimale. Conseils pratiques et démonstrations.",
      date: "10 Mai 2025",
      heure: "15h00 - 17h00",
      lieu: "Amphithéâtre HCY",
      categorie: "Conférences",
      participants: "150",
      statut: "À venir",
      image: "from-hcy-green-400 to-hcy-green-600"
    }
  ];

  const filteredEvenements = evenements.filter(event => 
    selectedCategory === 'Tous' || event.categorie === selectedCategory
  );

  const getStatutColor = (statut) => {
    switch (statut) {
      case 'Inscriptions ouvertes':
        return 'bg-hcy-green-100 text-hcy-green-700';
      case 'Places limitées':
        return 'bg-hcy-yellow-100 text-hcy-yellow-700';
      case 'À venir':
        return 'bg-hcy-blue-100 text-hcy-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-br from-hcy-blue-500 to-hcy-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Événements & Activités</h1>
          <p className="text-xl text-hcy-blue-100">Participez à nos événements de santé publique et de formation</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filters */}
        <div className="mb-12">
          <div className="flex items-center justify-center mb-6">
            <Filter className="w-5 h-5 text-hcy-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-700">Filtrer par catégorie</h3>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition ${
                  selectedCategory === category
                    ? 'bg-hcy-blue-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center border-t-4 border-hcy-blue-500">
            <div className="text-4xl font-bold text-hcy-blue-600 mb-2">{evenements.length}</div>
            <div className="text-gray-600">Événements</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center border-t-4 border-hcy-green-500">
            <div className="text-4xl font-bold text-hcy-green-600 mb-2">3</div>
            <div className="text-gray-600">Ce Mois</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center border-t-4 border-hcy-yellow-500">
            <div className="text-4xl font-bold text-hcy-yellow-600 mb-2">2K+</div>
            <div className="text-gray-600">Participants</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center border-t-4 border-hcy-red-500">
            <div className="text-4xl font-bold text-hcy-red-600 mb-2">12</div>
            <div className="text-gray-600">Formations</div>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvenements.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className={`h-48 bg-gradient-to-br ${event.image} relative`}>
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatutColor(event.statut)}`}>
                    {event.statut}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-700">{event.categorie}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{event.titre}</h3>
                <p className="text-gray-600 mb-4 text-sm">{event.description}</p>

                {/* Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-hcy-blue-500" />
                    {event.date}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="w-4 h-4 mr-2 text-hcy-green-500" />
                    {event.heure}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-hcy-red-500" />
                    {event.lieu}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 mr-2 text-hcy-yellow-500" />
                    {event.participants} participants
                  </div>
                </div>

                {/* CTA */}
                <button
                  onClick={() => navigateTo('rendez-vous')}
                  className="w-full bg-hcy-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-hcy-blue-600 transition flex items-center justify-center"
                >
                  S'inscrire
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredEvenements.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">Aucun événement dans cette catégorie pour le moment.</p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-hcy-blue-500 to-hcy-blue-700 rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Organisez votre Événement à HCY</h3>
          <p className="text-hcy-blue-100 mb-6 text-lg">
            Vous êtes une association, une ONG ou une organisation de santé ? Collaborons ensemble !
          </p>
          <button className="bg-white text-hcy-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-hcy-blue-50 transition">
            Nous Contacter
          </button>
        </div>
      </div>
    </div>
  );
};

export default EvenementsPage;
