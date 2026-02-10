import React from 'react';
import { ChevronRight } from 'lucide-react';

const AccueilPage = ({ navigateTo }) => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[#EAE4DD] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#5A3E2B] mb-6 leading-tight">
                Stratégie d'Optimisation & Conseil en Affaires
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Transformez votre vision en croissance durable | Expertise Europe & Afrique
              </p>
              <button 
                onClick={() => navigateTo('services')}
                className="bg-[#5A3E2B] text-white px-8 py-4 rounded-lg hover:bg-[#4A2E1B] transition text-lg"
              >
                Explorer nos services
              </button>
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop" 
                  alt="Professional consultant"
                  className="rounded-2xl shadow-2xl w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid - 6 cartes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Carte 1 */}
            <div className="p-8 rounded-2xl bg-[#EAE4DD] hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#5A3E2B] rounded-2xl flex items-center justify-center text-3xl mb-6">
                💰
              </div>
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">
                Optimisation Fiscale & Stratégie Financière
              </h3>
              <p className="text-gray-700 mb-6">
                Maximisez votre rentabilité grâce à des stratégies fiscales innovantes adaptées à votre structure.
              </p>
              <button 
                onClick={() => navigateTo('services')}
                className="text-[#00BCD4] font-semibold flex items-center hover:underline"
              >
                En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Carte 2 */}
            <div className="p-8 rounded-2xl bg-[#EAE4DD] hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#5A3E2B] rounded-2xl flex items-center justify-center text-3xl mb-6">
                🌍
              </div>
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">
                Développement Durable & Investissement en Afrique
              </h3>
              <p className="text-gray-700 mb-6">
                Investissements rentables et responsables sur le continent africain avec impact social.
              </p>
              <button 
                onClick={() => navigateTo('services')}
                className="text-[#00BCD4] font-semibold flex items-center hover:underline"
              >
                En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Carte 3 */}
            <div className="p-8 rounded-2xl bg-[#EAE4DD] hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#5A3E2B] rounded-2xl flex items-center justify-center text-3xl mb-6">
                🚀
              </div>
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">
                Acquisition & Création d'Entreprise
              </h3>
              <p className="text-gray-700 mb-6">
                Du concept à la consolidation, nous guidons chaque étape de votre aventure entrepreneuriale.
              </p>
              <button 
                onClick={() => navigateTo('services')}
                className="text-[#00BCD4] font-semibold flex items-center hover:underline"
              >
                En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Carte 4 */}
            <div className="p-8 rounded-2xl bg-[#EAE4DD] hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#5A3E2B] rounded-2xl flex items-center justify-center text-3xl mb-6">
                🏢
              </div>
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">
                PropTech & Solutions Immobilières
              </h3>
              <p className="text-gray-700 mb-6">
                Modernisez votre portefeuille immobilier avec les technologies les plus innovantes du marché.
              </p>
              <button 
                onClick={() => navigateTo('services')}
                className="text-[#00BCD4] font-semibold flex items-center hover:underline"
              >
                En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Carte 5 - HIGHLIGHTED */}
            <div className="p-8 rounded-2xl border-2 border-[#00BCD4] bg-[#EAE4DD] hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#5A3E2B] rounded-2xl flex items-center justify-center text-3xl mb-6">
                ✈️
              </div>
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">
                Stratégie d'Expansion Internationale
              </h3>
              <p className="text-gray-700 mb-6">
                Déployez vos activités à l'échelle mondiale avec expertise locale et vision stratégique.
              </p>
              <button 
                onClick={() => navigateTo('services')}
                className="text-[#00BCD4] font-semibold flex items-center hover:underline"
              >
                En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Carte 6 */}
            <div className="p-8 rounded-2xl bg-[#EAE4DD] hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#5A3E2B] rounded-2xl flex items-center justify-center text-3xl mb-6">
                ⚙️
              </div>
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">
                Implémentation IA & Automatisation
              </h3>
              <p className="text-gray-700 mb-6">
                Intégrez l'intelligence artificielle pour optimiser vos processus et réduire les coûts opérationnels.
              </p>
              <button 
                onClick={() => navigateTo('services')}
                className="text-[#00BCD4] font-semibold flex items-center hover:underline"
              >
                En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories - 3 grandes cartes */}
      <section className="py-20 bg-[#EAE4DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Catégorie 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-5xl mb-6">💰</div>
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">
                Optimisation Financière & Patrimoniale
              </h3>
              <p className="text-gray-700 mb-6">
                Stratégies fiscales optimales, structuration juridico-financière et gestion patrimoniale pour maximiser votre richesse en France et à l'international.
              </p>
              <button 
                onClick={() => navigateTo('services')}
                className="text-[#00BCD4] font-semibold flex items-center hover:underline"
              >
                En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Catégorie 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-5xl mb-6">🏢</div>
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">
                Gestion & Développement d'Entreprises
              </h3>
              <p className="text-gray-700 mb-6">
                Création, reprise, développement et transmission d'entreprises. Structuration opérationnelle, gouvernance et pilotage financier pour une croissance durable.
              </p>
              <button 
                onClick={() => navigateTo('services')}
                className="text-[#00BCD4] font-semibold flex items-center hover:underline"
              >
                En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>

            {/* Catégorie 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-5xl mb-6">🌍</div>
              <h3 className="text-2xl font-bold text-[#5A3E2B] mb-4">
                Investissement Durable International
              </h3>
              <p className="text-gray-700 mb-6">
                Immobilier, énergies renouvelables, agriculture durable et innovation. Projets à fort impact social en Afrique avec partenariats locaux authentiques.
              </p>
              <button 
                onClick={() => navigateTo('services')}
                className="text-[#00BCD4] font-semibold flex items-center hover:underline"
              >
                En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#5A3E2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-white mb-2">15+</div>
              <div className="text-xl text-gray-300">Ans d'expertise</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">50+</div>
              <div className="text-xl text-gray-300">Projets réalisés</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">8</div>
              <div className="text-xl text-gray-300">Pays couverts</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">$100M+</div>
              <div className="text-xl text-gray-300">Patrimoine géré</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tagline Section */}
      <section className="py-20 bg-[#EAE4DD]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-600 mb-4 uppercase tracking-wider">
            FROM AMBITION TO ACTION, WE CONNECT YOU TO AFRICA
          </p>
          <h2 className="text-5xl font-bold text-[#5A3E2B] mb-8">
            Transformez votre ambition en stratégie gagnante
          </h2>
          <p className="text-xl text-gray-700">
            Du conseil stratégique à l'expansion africaine, nous accompagnons entreprises et entrepreneurs vers la croissance durable.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AccueilPage;