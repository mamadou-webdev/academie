import React from 'react';
import { Users, Calendar, MapPin, Trophy } from 'lucide-react';

const Teams = () => {
  const teams = [
    {
      id: 1,
      category: 'U12',
      title: 'Équipe U12 - Les Poussinets',
      description: 'Formation de base pour les jeunes footballeurs de 10-12 ans. Focus sur les fondamentaux techniques et le plaisir de jouer.',
      ageRange: '10-12 ans',
      trainingDays: 'Mercredi et Samedi',
      trainingTime: '14h00 - 15h30',
      location: 'Terrain principal',
      achievements: ['Champions départementaux 2023', 'Tournoi de printemps - 2ème place'],
      image: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      category: 'U15',
      title: 'Équipe U15 - Les Espoirs',
      description: 'Développement technique et tactique avancé pour les adolescents. Préparation aux compétitions régionales.',
      ageRange: '13-15 ans',
      trainingDays: 'Mardi et Jeudi',
      trainingTime: '17h00 - 18h30',
      location: 'Terrain synthétique',
      achievements: ['Finalistes régionaux 2023', 'Meilleure attaque du championnat'],
      image: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 3,
      category: 'U18',
      title: 'Équipe U18 - Les Seniors',
      description: 'Formation pré-professionnelle pour les jeunes talents. Préparation à l\'intégration en clubs professionnels.',
      ageRange: '16-18 ans',
      trainingDays: 'Lundi, Mercredi et Vendredi',
      trainingTime: '18h00 - 20h00',
      location: 'Terrain principal',
      achievements: ['Champions régionaux 2023', '3 joueurs sélectionnés en équipe départementale'],
      image: 'https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-red-500 to-red-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            ⚽ Nos Équipes - Académie Mamadou Bobo Bah
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez nos différentes catégories d'âge et trouvez l'équipe qui correspond 
            à votre niveau. Chaque équipe bénéficie d'un encadrement professionnel adapté 
            à l'Académie Mamadou Bobo Bah.
          </p>
        </div>

        {/* Teams Grid */}
        <div className="space-y-12">
          {teams.map((team, index) => (
            <div
              key={team.id}
              className={`bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`flex flex-col lg:flex-row ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Image */}
                <div className="lg:w-1/2 relative overflow-hidden">
                  <img
                    src={team.image}
                    alt={team.title}
                    className="w-full h-64 lg:h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute top-4 left-4 px-4 py-2 bg-gradient-to-r ${team.color} text-white font-bold rounded-full text-lg shadow-lg`}>
                    {team.category}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-1/2 p-8 lg:p-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {team.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {team.description}
                  </p>

                  {/* Details */}
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center space-x-3">
                      <Users className="h-5 w-5 text-green-600" />
                      <span className="text-gray-800 font-medium">Âge: {team.ageRange}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-green-600" />
                      <span className="text-gray-800">{team.trainingDays} - {team.trainingTime}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-green-600" />
                      <span className="text-gray-800">{team.location}</span>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-8">
                    <div className="flex items-center space-x-2 mb-4">
                      <Trophy className="h-5 w-5 text-yellow-500" />
                      <h3 className="text-lg font-semibold text-gray-900">Nos succès</h3>
                    </div>
                    <ul className="space-y-2">
                      {team.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <a
                    href="/registration"
                    className={`inline-flex items-center px-6 py-3 bg-gradient-to-r ${team.color} text-white font-semibold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all`}
                  >
                    Rejoindre cette équipe
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section Football par Catégorie */}
        <div className="mt-20 bg-white rounded-2xl shadow-xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            ⚽ Terrains et Équipements par Catégorie
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* U12 - Terrain adapté */}
            <div className="text-center group">
              <div className="relative overflow-hidden rounded-2xl shadow-lg mb-6">
                <img
                  src="https://images.pexels.com/photos/399187/pexels-photo-399187.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Terrain de football pour U12"
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full font-bold">
                  U12
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                🏟️ Terrain U12 (10-12 ans)
              </h3>
              <p className="text-gray-600 leading-relaxed">
                <strong>Terrain adapté aux plus jeunes !</strong> Dimensions réduites pour favoriser 
                l'apprentissage technique et le plaisir de jouer au football.
              </p>
              <div className="mt-4 text-blue-600 font-semibold">
                📏 Terrain réduit • ⚽ Ballons taille 3 • 🥅 Buts adaptés
              </div>
            </div>

            {/* U15 - Terrain intermédiaire */}
            <div className="text-center group">
              <div className="relative overflow-hidden rounded-2xl shadow-lg mb-6">
                <img
                  src="https://images.pexels.com/photos/1618200/pexels-photo-1618200.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Terrain de football pour U15"
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-green-600 text-white px-4 py-2 rounded-full font-bold">
                  U15
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                🏟️ Terrain U15 (13-15 ans)
              </h3>
              <p className="text-gray-600 leading-relaxed">
                <strong>Terrain semi-professionnel !</strong> Dimensions intermédiaires pour développer 
                la technique et la tactique des adolescents passionnés.
              </p>
              <div className="mt-4 text-green-600 font-semibold">
                📐 Terrain standard • ⚽ Ballons taille 4 • 🎯 Entraînement tactique
              </div>
            </div>

            {/* U18 - Terrain professionnel */}
            <div className="text-center group">
              <div className="relative overflow-hidden rounded-2xl shadow-lg mb-6">
                <img
                  src="https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Terrain de football professionnel pour U18"
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full font-bold">
                  U18
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                🏟️ Terrain U18 (16-18 ans)
              </h3>
              <p className="text-gray-600 leading-relaxed">
                <strong>Terrain professionnel complet !</strong> Dimensions officielles FIFA 
                pour préparer nos talents au football de haut niveau.
              </p>
              <div className="mt-4 text-red-600 font-semibold">
                🏆 Terrain FIFA • ⚽ Ballons taille 5 • 💪 Niveau professionnel
              </div>
            </div>
          </div>
        </div>

        {/* Section équipements football */}
        <div className="mt-16 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            ⚽ Nos Équipements Football Professionnels
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <img
                src="https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Ballons de football"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="font-bold text-blue-600 text-lg mb-2">⚽ Ballons Officiels</h4>
              <p className="text-gray-700">
                Ballons de qualité FIFA adaptés à chaque âge : taille 3 (U12), taille 4 (U15), taille 5 (U18).
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <img
                src="https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Buts de football"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="font-bold text-green-600 text-lg mb-2">🥅 Buts Réglementaires</h4>
              <p className="text-gray-700">
                Buts aux dimensions officielles avec filets de qualité pour tous les exercices et matchs.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <img
                src="https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Terrain de football"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="font-bold text-red-600 text-lg mb-2">🏟️ Terrains Pro</h4>
              <p className="text-gray-700">
                Terrains en gazon naturel et synthétique entretenus selon les standards professionnels.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">
            Intéressé par une de nos équipes ?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Contactez-nous pour plus d'informations ou pour planifier un essai à l'Académie Mamadou Bobo Bah.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/registration"
              className="inline-flex items-center px-8 py-4 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-300 transition-colors"
            >
              S'inscrire maintenant
            </a>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-green-600 transition-colors"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teams;