import { useState } from 'react';
import { ConversationalInterface } from './components/ConversationalInterface';
import { Header } from './components/Header';
import { Toaster } from './components/ui/sonner';

export type Language = 'english' | 'hindi' | 'tamil' | 'bengali' | 'telugu' | 'marathi';

export default function App() {
  const [language, setLanguage] = useState<Language>('hindi');

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <Header language={language} onLanguageChange={setLanguage} />
      
      <main className="container mx-auto px-4 py-4 max-w-5xl">
        <ConversationalInterface language={language} />
      </main>
      
      <Toaster />
    </div>
  );
}
