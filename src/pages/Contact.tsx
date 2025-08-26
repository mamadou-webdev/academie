import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This is a static form for demonstration
    alert('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
    setContactForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6 text-green-600" />,
      title: 'Adresse',
      details: ['Conakry, Guinée'],
      extra: 'Académie Mamadou Bobo Bah'
    },
    {
      icon: <Phone className="h-6 w-6 text-green-600" />,
      title: 'Téléphone',
      details: ['+224 629 580 296'],
      extra: 'Disponible 7j/7'
    },
    {
      icon: <Mail className="h-6 w-6 text-green-600" />,
      title: 'Email',
      details: ['mamadoubobob457@gmail.com'],
      extra: 'Réponse sous 24h'
    },
    {
      icon: <Clock className="h-6 w-6 text-green-600" />,
      title: 'Horaires d\'entraînement',
      details: ['Lundi - Vendredi: 16h - 19h', 'Samedi: 9h - 17h', 'Dimanche: 9h - 12h'],
      extra: 'Entraînements adaptés par âge'
    }
  ];

  const subjects = [
    'Inscription équipe',
    'Informations générales',
    'Tarifs et abonnements',
    'Emploi du temps',
    'Événements spéciaux',
    'Autre'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Contactez-nous
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Une question ? Un renseignement ? L'équipe de l'Académie Mamadou Bobo Bah est à votre disposition 
            pour vous accompagner dans votre parcours footballistique.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-2 bg-green-50 rounded-lg">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {info.title}
                    </h3>
                    <div className="space-y-1">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-700">
                          {detail}
                        </p>
                      ))}
                    </div>
                    <p className="text-sm text-green-600 mt-2 font-medium">
                      {info.extra}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Quick Tips */}
            <div className="bg-gradient-to-br from-green-600 to-blue-600 text-white rounded-2xl p-6">
              <MessageCircle className="h-8 w-8 mb-4" />
              <h3 className="text-lg font-bold mb-3">
                Conseil rapide
              </h3>
              <p className="text-green-100 text-sm leading-relaxed">
                Pour une réponse plus rapide, précisez dans votre message l'âge du joueur 
                et l'équipe qui vous intéresse (U12, U15, U18).
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Envoyez-nous un message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={contactForm.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      placeholder="Votre nom complet"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={contactForm.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      placeholder="votre.email@exemple.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Sujet *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={contactForm.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    {subjects.map(subject => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={contactForm.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Décrivez votre demande en détail..."
                  />
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="privacy"
                    required
                    className="mt-1 h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                  />
                  <label htmlFor="privacy" className="text-sm text-gray-600">
                    J'accepte que mes données personnelles soient utilisées pour traiter ma demande 
                    conformément à notre politique de confidentialité. *
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-lg hover:from-green-700 hover:to-blue-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all transform hover:scale-105"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Section avec image de terrain */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nous trouver
            </h2>
            <p className="text-gray-600 mb-6">
              L'Académie Mamadou Bobo Bah est située à Conakry, Guinée. 
              Contactez-nous pour connaître l'adresse exacte de nos installations.
            </p>
          </div>
          
          {/* Image de terrain au lieu de carte */}
          <div className="h-96 relative overflow-hidden">
            <img
              src="https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Terrain de football - Académie Mamadou Bobo Bah"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <div className="text-center text-white">
                <MapPin className="h-16 w-16 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">
                  Académie Mamadou Bobo Bah
                </h3>
                <p className="text-lg mb-2">
                  Conakry, Guinée
                </p>
                <p className="text-sm text-green-200">
                  Contactez-nous pour l'adresse exacte
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Quick Links */}
        <div className="mt-16 text-center bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-4">
            Questions fréquentes
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Consultez notre FAQ ou contactez-nous directement pour plus d'informations sur l'Académie Mamadou Bobo Bah.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+224629580296"
              className="inline-flex items-center px-8 py-4 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-300 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Appeler maintenant
            </a>
            <a
              href="mailto:mamadoubobob457@gmail.com"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-green-600 transition-colors"
            >
              <Mail className="h-5 w-5 mr-2" />
              Envoyer un email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;