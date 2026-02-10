import React, { useState } from 'react';
import { MessageCircle, Send, Minimize2 } from 'lucide-react';

const ChatBot = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'Bonjour! Je suis l\'assistant virtuel de HCY. Comment puis-je vous aider?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const getBotResponse = (input) => {
    const lower = input.toLowerCase();
    if (lower.includes('rendez-vous') || lower.includes('rdv')) {
      return 'Pour prendre un rendez-vous, cliquez sur "Rendez-vous" dans le menu ou appelez le +237 222 XX XX XX.';
    } else if (lower.includes('urgence')) {
      return 'Nos urgences sont ouvertes 24/7. Appelez immédiatement le +237 222 XX XX XX ou venez directement.';
    } else if (lower.includes('horaire')) {
      return 'Nous sommes ouverts du Lundi au Vendredi de 8h à 20h, Samedi de 9h à 18h. Urgences 24/7.';
    } else if (lower.includes('service')) {
      return 'Nous offrons : Cardiologie, Pédiatrie, Médecine Générale, Urgences, Ophtalmologie, Orthopédie, Neurologie et Laboratoire.';
    } else if (lower.includes('prix') || lower.includes('tarif')) {
      return 'Pour connaître nos tarifs, veuillez nous contacter au +237 222 XX XX XX ou créer un compte pour voir les détails.';
    } else {
      return 'Je peux vous aider avec les rendez-vous, les horaires, les services et les urgences. Comment puis-je vous aider?';
    }
  };

  const handleChatSubmit = () => {
    if (!chatInput.trim()) return;
    
    const userMessage = { type: 'user', text: chatInput };
    setChatMessages([...chatMessages, userMessage]);
    
    setTimeout(() => {
      const botResponse = getBotResponse(chatInput);
      setChatMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
    }, 1000);
    
    setChatInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {chatOpen ? (
        <div className="bg-white rounded-2xl shadow-2xl w-96 max-w-[calc(100vw-3rem)]">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white bg-opacity-20 p-2 rounded-full">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">Assistant HCY</h3>
                <p className="text-xs text-hcy-blue-100">En ligne</p>
              </div>
            </div>
            <button 
              onClick={() => setChatOpen(false)} 
              className="hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition"
            >
              <Minimize2 className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {chatMessages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-3 rounded-2xl ${
                  msg.type === 'user' 
                    ? 'bg-hcy-blue-500 text-white rounded-br-none' 
                    : 'bg-white text-gray-800 rounded-bl-none shadow'
                }`}>
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
                placeholder="Posez votre question..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-hcy-blue-500"
              />
              <button
                onClick={handleChatSubmit}
                className="bg-hcy-blue-500 text-white p-2 rounded-full hover:bg-hcy-blue-600 transition"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setChatOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all transform hover:scale-110 animate-bounce"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      )}
    </div>
  );
};

export default ChatBot;
