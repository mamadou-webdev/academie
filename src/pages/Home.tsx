import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Users, Trophy, Star, Award, Heart, Zap } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Target className="h-8 w-8 text-green-600" />,
      title: "Formation d'Excellence",
      description: "Programmes d'entraînement adaptés à chaque niveau avec des méthodes modernes et innovantes"
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Entraîneurs Qualifiés",
      description: "Équipe d'entraîneurs diplômés avec une expérience professionnelle reconnue"
    },
    {
      icon: <Trophy className="h-8 w-8 text-green-600" />,
      title: "Compétitions",
      description: "Participation aux championnats régionaux et nationaux pour révéler votre potentiel"
    },
    {
      icon: <Star className="h-8 w-8 text-green-600" />,
      title: "Développement Individuel",
      description: "Suivi personnalisé pour optimiser le potentiel unique de chaque joueur"
    }
  ];

  const testimonials = [
    {
      name: "Ibrahim Camara",
      age: "16 ans",
      quote: "Grâce à l'Académie Mamadou Bobo Bah, j'ai développé ma technique et ma confiance. Les entraîneurs sont exceptionnels !",
      image: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Fatoumata Diallo",
      age: "14 ans", 
      quote: "Cette académie m'a appris la discipline et le travail d'équipe. Je recommande à tous les jeunes passionnés !",
      image: "https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Mamadou Sow",
      age: "17 ans",
      quote: "L'encadrement professionnel et les installations de qualité font toute la différence. Merci Coach Bobo !",
      image: "https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  const stats = [
    { number: "150+", label: "Jeunes formés", icon: <Users className="h-6 w-6" /> },
    { number: "8", label: "Années d'expérience", icon: <Award className="h-6 w-6" /> },
    { number: "25+", label: "Trophées remportés", icon: <Trophy className="h-6 w-6" /> },
    { number: "100%", label: "Passion garantie", icon: <Heart className="h-6 w-6" /> }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-blue-600 to-green-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Académie
                <span className="block text-yellow-300">Mamadou Bobo Bah</span>
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-green-100 leading-relaxed">
                🏆 <strong>Révélez votre potentiel footballistique !</strong> Formation d'excellence 
                pour U12, U15 et U18 en Guinée. Rejoignez la famille des champions !
              </p>
              <div className="bg-yellow-400 text-gray-900 p-4 rounded-lg mb-8 font-semibold">
                ⚡ <strong>OFFRE SPÉCIALE :</strong> Premier mois d'essai GRATUIT pour tous les nouveaux inscrits !
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/registration"
                  className="inline-flex items-center px-8 py-4 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-300 transform hover:scale-105 transition-all shadow-lg"
                >
                  🚀 S'inscrire maintenant
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/teams"
                  className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-green-600 transition-all"
                >
                  ⚽ Découvrir nos équipes
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src="https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Terrain de football professionnel"
                className="rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform">
                <div className="flex justify-center mb-4 text-green-600 group-hover:text-blue-600 transition-colors">
                  {stat.icon}
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              🌟 Pourquoi choisir l'Académie Mamadou Bobo Bah ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Notre approche unique combine technique, tactique et développement personnel 
              pour former les <strong>futurs champions du football guinéen</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100 hover:border-green-200 hover:-translate-y-2"
              >
                <div className="mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Gallery Section - FOOTBALL UNIQUEMENT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              ⚽ Nos Installations et Équipements Football
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos terrains professionnels et équipements de qualité pour votre formation footballistique.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all">
              <img
                src="https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Terrain de football professionnel"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">🏟️ Terrain Principal</h3>
                <p className="text-gray-600">Terrain en gazon naturel aux normes FIFA pour vos matchs officiels</p>
              </div>
            </div>

            <div className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all">
              <img
                src="https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Ballon de football sur terrain"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">⚽ Équipements Pro</h3>
                <p className="text-gray-600">Ballons officiels et matériel d'entraînement de qualité professionnelle</p>
              </div>
            </div>

            <div className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all">
              <img
                src="https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="But de football et terrain"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">🥅 Buts Officiels</h3>
                <p className="text-gray-600">Buts aux dimensions réglementaires pour tous les âges</p>
              </div>
            </div>
          </div>

          {/* Section supplémentaire avec plus d'images football */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all">
              <img
                src="https://images.pexels.com/photos/399187/pexels-photo-399187.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Terrain de football avec lignes"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">📏 Terrain Réglementaire</h3>
                <p className="text-gray-600">Dimensions officielles avec marquage professionnel pour tous les entraînements</p>
              </div>
            </div>

            <div className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all">
              <img
                src="https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Ballons de football d'entraînement"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">🏃‍♂️ Zone d'Entraînement</h3>
                <p className="text-gray-600">Espaces dédiés aux exercices techniques et physiques</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              💬 Ce que disent nos jeunes champions
            </h2>
            <p className="text-xl text-gray-600">
              Découvrez les témoignages de nos joueurs qui ont transformé leur passion en excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:-translate-y-2">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt="Football"
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-green-600 font-medium">{testimonial.age}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex text-yellow-400 mt-4">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                🎯 Entraînements Football de Qualité Professionnelle
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Nos séances d'entraînement football sont conçues pour développer <strong>tous les aspects 
                du jeu</strong> : technique individuelle, tactique collective, condition physique 
                et mental de compétiteur. <em>Chaque joueur progresse à son rythme !</em>
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <Zap className="h-6 w-6 text-green-600" />
                  <span className="text-gray-700 font-medium">⚡ Contrôle de balle et dribbles</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <Target className="h-6 w-6 text-blue-600" />
                  <span className="text-gray-700 font-medium">🎯 Précision des passes et tirs</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <Trophy className="h-6 w-6 text-yellow-600" />
                  <span className="text-gray-700 font-medium">🧠 Tactique et vision de jeu</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
                  <Heart className="h-6 w-6 text-red-600" />
                  <span className="text-gray-700 font-medium">❤️ Fair-play et esprit d'équipe</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/1618200/pexels-photo-1618200.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Terrain de football vue aérienne"
                className="rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              />
              <img
                src="https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Ballon de football en action"
                className="rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105 mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Football Equipment Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              ⚽ Équipements et Installations Football
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              À l'Académie Mamadou Bobo Bah, nous disposons d'équipements professionnels 
              pour offrir la meilleure formation footballistique.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all hover:-translate-y-2">
              <img
                src="https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Terrain de football"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">🏟️ Terrains Pro</h3>
              <p className="text-gray-600">
                Terrains en gazon naturel et synthétique aux normes FIFA pour tous les entraînements.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all hover:-translate-y-2">
              <img
                src="https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="Ballon de football"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">⚽ Ballons Officiels</h3>
              <p className="text-gray-600">
                Ballons de qualité professionnelle adaptés à chaque catégorie d'âge et niveau.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all hover:-translate-y-2">
              <img
                src="https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=300"
                alt="But de football"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">🥅 Buts Réglementaires</h3>
              <p className="text-gray-600">
                Buts aux dimensions officielles avec filets de qualité pour tous les exercices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            🚀 Prêt à devenir le prochain champion ?
          </h2>
          <p className="text-xl mb-8 text-green-100 leading-relaxed">
            <strong>Ne laissez pas passer cette opportunité unique !</strong> Inscrivez-vous dès maintenant 
            et commencez votre parcours vers l'excellence footballistique avec l\'Académie Mamadou Bobo Bah. 
            <em>Votre rêve de devenir footballeur professionnel commence ici !</em>
          </p>
          
          <div className="bg-yellow-400 text-gray-900 p-6 rounded-2xl mb-8 inline-block">
            <p className="text-lg font-bold">🎁 BONUS EXCLUSIF :</p>
            <p className="text-base">Kit d'entraînement OFFERT + Suivi personnalisé gratuit pendant 3 mois !</p>
          </div>

          <Link
            to="/registration"
            className="inline-flex items-center px-10 py-5 bg-yellow-400 text-gray-900 font-bold rounded-lg hover:bg-yellow-300 transform hover:scale-105 transition-all shadow-lg text-xl"
          >
            🏆 Commencer mon inscription MAINTENANT
            <ArrowRight className="ml-3 h-6 w-6" />
          </Link>
          
          <p className="text-green-100 mt-6 text-sm">
            ⏰ <strong>Places limitées !</strong> Seulement 20 nouvelles inscriptions par mois.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;