import { useState } from 'react';
import Header from './components/Header';
import VisaCheckForm from './components/VisaCheckForm';
import Footer from './components/Footer';

function App() {
  const [language, setLanguage] = useState<'en' | 'ro'>('en');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header language={language} onLanguageChange={setLanguage} />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <VisaCheckForm language={language} />
      </main>
      
      <Footer language={language} />
    </div>
  );
}

export default App;