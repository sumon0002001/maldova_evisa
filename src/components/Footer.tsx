interface FooterProps {
  language: 'en' | 'ro';
}

const translations = {
  en: {
    ministry: "Ministry of Foreign Affairs and European Integration",
    address: "Piața Marii Adunări Naționale 1, Chișinău MD-2033, Republic of Moldova",
    copyright: "© 2024 Republic of Moldova. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    help: "Help & Support"
  },
  ro: {
    ministry: "Ministerul Afacerilor Externe și Integrării Europene",
    address: "Piața Marii Adunări Naționale 1, Chișinău MD-2033, Republica Moldova",
    copyright: "© 2024 Republica Moldova. Toate drepturile rezervate.",
    privacy: "Politica de Confidențialitate",
    terms: "Termeni și Condiții",
    help: "Ajutor și Suport"
  }
};

export default function Footer({ language }: FooterProps) {
  const t = translations[language];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-blue-900 font-bold">MD</span>
            </div>
            <div className="text-left">
              <h3 className="font-semibold">{t.ministry}</h3>
              <p className="text-sm text-gray-400">{t.address}</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              {t.help}
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              {t.privacy}
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              {t.terms}
            </a>
          </div>

          <div className="pt-6 border-t border-gray-800">
            <p className="text-sm text-gray-400">{t.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}