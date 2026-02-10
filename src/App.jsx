import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import AccueilPage from './pages/AccueilPage';


const App = () => {
  const [activePage, setActivePage] = useState('accueil');

  const navigateTo = (page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activePage={activePage} navigateTo={navigateTo} />
      
      {activePage === 'accueil' && <AccueilPage navigateTo={navigateTo} />}
      {activePage === 'services' && <ServicesPage navigateTo={navigateTo} />}

      <Footer navigateTo={navigateTo} />
      <ChatBot />
    </div>
  );
};

export default App;