import { useState } from 'react';
import { Search, FileText, Calendar, User, CheckCircle, XCircle, Clock, Download } from 'lucide-react';

interface VisaCheckFormProps {
  language: 'en' | 'ro';
}

const translations = {
  en: {
    title: "Check Your Visa Status",
    subtitle: "Enter your application details below to check the status of your eVisa application",
    applicationNumber: "Application Number",
    applicationPlaceholder: "Enter your application number (e.g., MD2024123456)",
    passportNumber: "Passport Number",
    passportPlaceholder: "Enter your passport number",
    checkStatus: "Check Status",
    statusTitle: "Visa Application Status",
    statuses: {
      approved: "Approved",
      pending: "Under Review", 
      rejected: "Rejected",
      expired: "Expired"
    },
    statusMessages: {
      approved: "Your visa has been approved and is ready for download.",
      pending: "Your application is currently under review. Please check back later.",
      rejected: "Your visa application has been rejected. Please contact support for more information.",
      expired: "Your visa application has expired. Please submit a new application."
    },
    download: "Download eVisa",
    newSearch: "New Search",
    applicationDate: "Application Date",
    validUntil: "Valid Until",
    visaType: "Visa Type",
    nationality: "Nationality"
  },
  ro: {
    title: "Verificați Statusul Vizei",
    subtitle: "Introduceți detaliile aplicației mai jos pentru a verifica statusul cererii dumneavoastră eVisa",
    applicationNumber: "Numărul Aplicației",
    applicationPlaceholder: "Introduceți numărul aplicației (ex: MD2024123456)",
    passportNumber: "Numărul Pașaportului",
    passportPlaceholder: "Introduceți numărul pașaportului",
    checkStatus: "Verifică Statusul",
    statusTitle: "Statusul Aplicației de Viză",
    statuses: {
      approved: "Aprobat",
      pending: "În Examinare",
      rejected: "Respins",
      expired: "Expirat"
    },
    statusMessages: {
      approved: "Viza dumneavoastră a fost aprobată și este gata pentru descărcare.",
      pending: "Aplicația dumneavoastră este în curs de examinare. Vă rugăm să verificați din nou mai târziu.",
      rejected: "Cererea dumneavoastră de viză a fost respinsă. Vă rugăm să contactați suportul pentru mai multe informații.",
      expired: "Cererea dumneavoastră de viză a expirat. Vă rugăm să depuneți o nouă cerere."
    },
    download: "Descarcă eVisa",
    newSearch: "Căutare Nouă",
    applicationDate: "Data Aplicației",
    validUntil: "Valabil Până La",
    visaType: "Tipul Vizei",
    nationality: "Naționalitatea"
  }
};

type VisaStatus = 'approved' | 'pending' | 'rejected' | 'expired';

interface VisaResult {
  status: VisaStatus;
  applicationNumber: string;
  applicationDate: string;
  validUntil?: string;
  visaType: string;
  nationality: string;
}

export default function VisaCheckForm({ language }: VisaCheckFormProps) {
  const [applicationNumber, setApplicationNumber] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [result, setResult] = useState<VisaResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const t = translations[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock results based on application number for demo
    const mockResults: Record<string, VisaResult> = {
      'MD2024123456': {
        status: 'approved',
        applicationNumber: 'MD2024123456',
        applicationDate: '2024-01-15',
        validUntil: '2024-07-15',
        visaType: 'Tourist',
        nationality: 'United States'
      },
      'MD2024789012': {
        status: 'pending',
        applicationNumber: 'MD2024789012',
        applicationDate: '2024-01-20',
        visaType: 'Business',
        nationality: 'Germany'
      },
      'MD2024345678': {
        status: 'rejected',
        applicationNumber: 'MD2024345678',
        applicationDate: '2024-01-10',
        visaType: 'Tourist',
        nationality: 'France'
      }
    };

    const result = mockResults[applicationNumber] || {
      status: 'pending' as VisaStatus,
      applicationNumber,
      applicationDate: '2024-01-25',
      visaType: 'Tourist',
      nationality: 'Unknown'
    };

    setResult(result);
    setIsLoading(false);
  };

  const getStatusIcon = (status: VisaStatus) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-8 h-8 text-red-500" />;
      case 'pending':
        return <Clock className="w-8 h-8 text-yellow-500" />;
      case 'expired':
        return <XCircle className="w-8 h-8 text-gray-500" />;
    }
  };

  const getStatusColor = (status: VisaStatus) => {
    switch (status) {
      case 'approved':
        return 'bg-green-50 border-green-200';
      case 'rejected':
        return 'bg-red-50 border-red-200';
      case 'pending':
        return 'bg-yellow-50 border-yellow-200';
      case 'expired':
        return 'bg-gray-50 border-gray-200';
    }
  };

  const resetSearch = () => {
    setResult(null);
    setApplicationNumber('');
    setPassportNumber('');
  };

  if (result) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className={`border-2 rounded-lg p-8 ${getStatusColor(result.status)}`}>
          <div className="text-center mb-6">
            {getStatusIcon(result.status)}
            <h3 className="text-2xl font-bold text-gray-900 mt-4 mb-2">
              {t.statuses[result.status]}
            </h3>
            <p className="text-gray-600">
              {t.statusMessages[result.status]}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-500">{t.applicationNumber}</p>
                <p className="font-semibold">{result.applicationNumber}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-500">{t.applicationDate}</p>
                <p className="font-semibold">{result.applicationDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-500">{t.nationality}</p>
                <p className="font-semibold">{result.nationality}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-500">{t.visaType}</p>
                <p className="font-semibold">{result.visaType}</p>
              </div>
            </div>

            {result.validUntil && (
              <div className="flex items-center gap-3 md:col-span-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">{t.validUntil}</p>
                  <p className="font-semibold">{result.validUntil}</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {result.status === 'approved' && (
              <button className="flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
                <Download className="w-5 h-5" />
                {t.download}
              </button>
            )}
            <button
              onClick={resetSearch}
              className="flex items-center justify-center gap-2 bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Search className="w-5 h-5" />
              {t.newSearch}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{t.title}</h2>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 space-y-6">
        <div>
          <label htmlFor="applicationNumber" className="block text-sm font-medium text-gray-700 mb-2">
            {t.applicationNumber} *
          </label>
          <input
            type="text"
            id="applicationNumber"
            value={applicationNumber}
            onChange={(e) => setApplicationNumber(e.target.value)}
            placeholder={t.applicationPlaceholder}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label htmlFor="passportNumber" className="block text-sm font-medium text-gray-700 mb-2">
            {t.passportNumber} *
          </label>
          <input
            type="text"
            id="passportNumber"
            value={passportNumber}
            onChange={(e) => setPassportNumber(e.target.value)}
            placeholder={t.passportPlaceholder}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Checking...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              {t.checkStatus}
            </>
          )}
        </button>

        <div className="text-xs text-gray-500 text-center">
          {language === 'en' 
            ? "Try: MD2024123456 (Approved), MD2024789012 (Pending), MD2024345678 (Rejected)" 
            : "Încercați: MD2024123456 (Aprobat), MD2024789012 (În așteptare), MD2024345678 (Respins)"
          }
        </div>
      </form>
    </div>
  );
}