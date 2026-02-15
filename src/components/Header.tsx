import { ArrowLeft, Languages } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import type { Language } from '../App';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBack?: () => void;
}

const languageNames: Record<Language, { native: string; english: string }> = {
  hindi: { native: 'हिंदी', english: 'Hindi' },
  english: { native: 'English', english: 'English' },
  tamil: { native: 'தமிழ்', english: 'Tamil' },
  bengali: { native: 'বাংলা', english: 'Bengali' },
  telugu: { native: 'తెలుగు', english: 'Telugu' },
  marathi: { native: 'मराठी', english: 'Marathi' }
};

export function Header({ language, onLanguageChange, onBack }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-orange-500 via-white to-green-500 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center gap-4">
        {onBack && (
          <Button 
            onClick={onBack} 
            variant="ghost" 
            size="sm"
            className="hover:bg-white/50"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
        )}
        
        <div className="flex items-center gap-3 flex-1">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
            <span className="text-3xl">🇮🇳</span>
          </div>
          <div>
            <h1 className="font-bold text-lg md:text-xl text-gray-900">जन सहायक</h1>
            <p className="text-xs md:text-sm text-gray-600">Jan Sahayak - Your Helper</p>
          </div>
        </div>
        
        {/* Language Selector */}
        <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-md">
          <Languages className="h-5 w-5 text-orange-600" />
          <Select value={language} onValueChange={(value) => onLanguageChange(value as Language)}>
            <SelectTrigger className="w-32 md:w-40 border-0 focus:ring-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(languageNames).map(([key, value]) => (
                <SelectItem key={key} value={key}>
                  <div className="flex flex-col items-start">
                    <span className="font-semibold">{value.native}</span>
                    <span className="text-xs text-gray-500">{value.english}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </header>
  );
}