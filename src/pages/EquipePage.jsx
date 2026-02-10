import React from 'react';
import { Star, Building, Clock, Calendar, Award } from 'lucide-react';

const EquipePage = ({ navigateTo }) => {
  const doctors = [
    {
      nom: "Dr. Marie NGUYEN",
      specialite: "Cardiologue",
      experience: "15 ans d'expérience",
      formation: "CHU Paris, Spécialisation Yale University",
      horaires: "Lun-Ven 9h-17h",
      photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
      photoFallback: "from-hcy-blue-400 to-hcy-blue-600",
      competences: ["Échographie cardiaque", "ECG", "Holter", "Test d'effort"]
    },
    {
      nom: "Dr. Paul FOTSO",
      specialite: "Chirurgien",
      experience: "20 ans d'expérience",
      formation: "Université de Yaoundé, CHU Lyon",
      horaires: "Mar-Sam 8h-18h",
      photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
      photoFallback: "from-hcy-green-400 to-hcy-green-600",
      competences: ["Chirurgie générale", "Laparoscopie", "Urgences chirurgicales"]
    },
    {
      nom: "Dr. Grace MBIDA",
      specialite: "Pédiatre",
      experience: "12 ans d'expérience",
      formation: "Université de Douala, CHU Montpellier",
      horaires: "Lun-Ven 8h-16h",
      photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
      photoFallback: "from-pink-400 to-pink-600",
      competences: ["Néonatologie", "Vaccinations", "Pédiatrie générale"]
    },
    {
      nom: "Dr. Jean KAMGA",
      specialite: "Urgentiste",
      experience: "18 ans d'expérience",
      formation: "Faculté de Médecine Yaoundé, SAMU France",
      horaires: "24/7 (Garde)",
      photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
      photoFallback: "from-hcy-red-400 to-hcy-red-600",
      competences: ["Réanimation", "Traumatologie", "Médecine d'urgence"]
    },
    {
      nom: "Dr. Sarah TCHOUNKE",
      specialite: "Ophtalmologue",
      experience: "10 ans d'expérience",
      formation: "CHU Toulouse, Spécialisation USA",
      horaires: "Lun-Jeu 9h-17h",
      photo: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop",
      photoFallback: "from-teal-400 to-teal-600",
      competences: ["Chirurgie laser", "Cataracte", "Glaucome"]
    },
    {
      nom: "Dr. Ibrahim HASSAN",
      specialite: "Orthopédiste",
      experience: "16 ans d'expérience",
      formation: "Université de Yaoundé, CHU Bordeaux",
      horaires: "Mar-Sam 10h-18h",
      photo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop",
      photoFallback: "from-gray-400 to-gray-600",
      competences: ["Traumatologie", "Prothèses", "Arthroscopie"]
    },
    {
      nom: "Dr. Amina BAKARY",
      specialite: "Neurologue",
      experience: "14 ans d'expérience",
      formation: "CHU Genève, Spécialisation Boston",
      horaires: "Lun-Ven 10h-18h",
      photo: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=400&h=400&fit=crop",
      photoFallback: "from-indigo-400 to-indigo-600",
      competences: ["AVC", "Épilepsie", "Maladies neurodégénératives"]
    },
    {
      nom: "Dr. Thomas EYOUM",
      specialite: "Radiologue",
      experience: "13 ans d'expérience",
      formation: "Université de Douala, CHU Paris",
      horaires: "Lun-Sam 8h-19h",
      photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop",
      photoFallback: "from-purple-400 to-purple-600",
      competences: ["IRM", "Scanner", "Échographie", "Radiologie"]
    },
    {
      nom: "Dr. Olivia NKOA",
      specialite: "Dermatologue",
      experience: "11 ans d'expérience",
      formation: "CHU Marseille, Spécialisation Londres",
      horaires: "Mar-Ven 9h-17h",
      photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
      photoFallback: "from-hcy-yellow-400 to-hcy-yellow-600",
      competences: ["Dermatologie esthétique", "Laser", "Acné"]
    }
  ];

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-br from-hcy-blue-500 to-hcy-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Notre Équipe Médicale</h1>
          <p className="text-xl text-hcy-blue-100">Des médecins expérimentés et dévoués à votre service</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl font-bold text-hcy-blue-600 mb-2">50+</div>
            <div className="text-gray-600">Médecins</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl font-bold text-hcy-blue-600 mb-2">15+</div>
            <div className="text-gray-600">Spécialités</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl font-bold text-hcy-blue-600 mb-2">24/7</div>
            <div className="text-gray-600">Disponibilité</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-4xl font-bold text-hcy-blue-600 mb-2">30K+</div>
            <div className="text-gray-600">Patients/an</div>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Photo */}
              <div className="w-32 h-32 rounded-full mx-auto mb-6 overflow-hidden shadow-xl relative">
                <img
                  src={doctor.photo}
                  alt={doctor.nom}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${doctor.photoFallback} hidden items-center justify-center text-white text-4xl font-bold`}
                >
                  {doctor.nom.split(' ')[1][0]}
                </div>
              </div>

              {/* Info */}
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">{doctor.nom}</h3>
              <p className="text-hcy-blue-600 text-center font-semibold mb-4 text-lg">{doctor.specialite}</p>

              {/* Details */}
              <div className="space-y-3 text-sm mb-6">
                <div className="flex items-start">
                  <Star className="w-5 h-5 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{doctor.experience}</span>
                </div>
                <div className="flex items-start">
                  <Building className="w-5 h-5 text-hcy-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{doctor.formation}</span>
                </div>
                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{doctor.horaires}</span>
                </div>
              </div>

              {/* Competences */}
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <p className="text-xs font-semibold text-gray-600 mb-2 flex items-center">
                  <Award className="w-4 h-4 mr-1" />
                  Compétences
                </p>
                <div className="flex flex-wrap gap-2">
                  {doctor.competences.map((comp, idx) => (
                    <span 
                      key={idx} 
                      className="text-xs bg-hcy-blue-100 text-hcy-blue-700 px-2 py-1 rounded-full"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => navigateTo('rendez-vous')}
                className="w-full bg-hcy-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-hcy-blue-600 transition flex items-center justify-center"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Consulter
              </button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Rejoignez Notre Équipe</h3>
          <p className="text-hcy-blue-100 mb-6 text-lg">
            Nous recherchons des professionnels passionnés pour rejoindre l'Hôpital Central de Yaoundé
          </p>
          <button className="bg-white text-hcy-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-hcy-blue-50 transition">
            Postuler maintenant
          </button>
        </div>
      </div>
    </div>
  );
};

export default EquipePage;
