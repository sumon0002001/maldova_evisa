import { Globe, Phone, Mail } from 'lucide-react';
import logo from '../images/eVisa.png'
import logo2 from '../images/download.webp'

interface HeaderProps {
  language: 'en' | 'ro';
  onLanguageChange: (lang: 'en' | 'ro') => void;
}

const translations = {
  en: {
    title: "Republic of Moldova",
    subtitle: "Electronic Visa Portal",
    contact: "Contact",
    phone: "+373 22 000 000",
    email: "support@evisa.gov.md"
  },
  ro: {
    title: "Republica Moldova",
    subtitle: "Portal Electronic pentru Vize",
    contact: "Contact",
    phone: "+373 22 000 000",
    email: "support@evisa.gov.md"
  }
};

export default function Header({ language, onLanguageChange }: HeaderProps) {
  const t = translations[language];

  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
              <img src={logo2} alt="logo" width={200} height={200} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{t.title}</h1>
              <p className="text-blue-200">{t.subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>{t.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{t.email}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <img src={logo} alt="" width={200}  height={200} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}