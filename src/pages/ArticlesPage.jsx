import React, { useState } from 'react';
import { Calendar, User, Tag, Clock, Search } from 'lucide-react';

const ArticlesPage = ({ navigateTo }) => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['Tous', 'Cardiologie', 'Pédiatrie', 'Nutrition', 'Prévention', 'Actualités'];

  const articles = [
    {
      id: 1,
      title: "Les 10 conseils pour un cœur en bonne santé",
      excerpt: "Découvrez les habitudes quotidiennes qui protègent votre système cardiovasculaire et réduisent les risques de maladies cardiaques.",
      category: "Cardiologie",
      author: "Dr. Marie NGUYEN",
      date: "15 Janvier 2025",
      readTime: "5 min",
      image: "/images/blog/article1.jpg"
    },
    {
      id: 2,
      title: "L'importance des vaccinations chez l'enfant",
      excerpt: "Guide complet sur le calendrier vaccinal recommandé et les maladies prévenues par la vaccination infantile.",
      category: "Pédiatrie",
      author: "Dr. Grace MBIDA",
      date: "10 Janvier 2025",
      readTime: "7 min",
      image: "/images/blog/article1.jpg"
    },
    {
      id: 3,
      title: "Alimentation équilibrée : les bases essentielles",
      excerpt: "Les principes d'une nutrition saine pour maintenir votre santé et prévenir les maladies chroniques.",
      category: "Nutrition",
      author: "Dr. Paul FOTSO",
      date: "5 Janvier 2025",
      readTime: "6 min",
      image: "/images/blog/article1.jpg"
    },
    {
      id: 4,
      title: "Prévenir le diabète : conseils pratiques",
      excerpt: "Comment adopter un mode de vie sain pour réduire significativement les risques de développer le diabète de type 2.",
      category: "Prévention",
      author: "Dr. Jean KAMGA",
      date: "2 Janvier 2025",
      readTime: "8 min",
      image: "/images/blog/article1.jpg"
    },
    {
      id: 5,
      title: "Nouveau service d'imagerie médicale à HCY",
      excerpt: "L'hôpital s'équipe d'un scanner de dernière génération pour des diagnostics encore plus précis.",
      category: "Actualités",
      author: "Administration HCY",
      date: "28 Décembre 2024",
      readTime: "3 min",
      image: "/images/blog/article1.jpg"
    },
    {
      id: 6,
      title: "Bien dormir pour mieux vivre",
      excerpt: "L'impact crucial du sommeil sur la santé physique et mentale, et comment améliorer la qualité de votre repos.",
      category: "Prévention",
      author: "Dr. Marie NGUYEN",
      date: "20 Décembre 2024",
      readTime: "6 min",
      image: "/images/blog/article1.jpg"
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'Tous' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-br from-hcy-blue-500 to-hcy-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Articles & Conseils Santé</h1>
          <p className="text-xl text-hcy-blue-100">Informations médicales fiables pour prendre soin de votre santé</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Search & Filters */}
        <div className="mb-12">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rechercher un article..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-300 focus:border-hcy-blue-500 focus:ring-2 focus:ring-hcy-blue-200 outline-none transition"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition ${
                  selectedCategory === category
                    ? 'bg-hcy-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
            >
              {/* Image */}
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white text-hcy-blue-600 px-3 py-1 rounded-full text-xs font-semibold">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-hcy-blue-600 transition">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-2" />
                    {article.date}
                  </div>
                  <button className="text-hcy-blue-600 font-semibold hover:text-hcy-blue-700 transition">
                    Lire l'article →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">Aucun article trouvé pour cette recherche.</p>
          </div>
        )}

        {/* Newsletter Subscription */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Abonnez-vous à notre Newsletter</h3>
          <p className="text-hcy-blue-100 mb-6">Recevez nos derniers articles et conseils santé directement dans votre boîte mail</p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 outline-none"
            />
            <button className="bg-white text-hcy-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-hcy-blue-50 transition">
              S'abonner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticlesPage;
