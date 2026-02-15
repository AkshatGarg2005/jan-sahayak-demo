import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Volume2, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
// Placeholder avatar (inline SVG data URI)
const avatarImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='100' fill='%23f97316'/%3E%3Ccircle cx='100' cy='75' r='35' fill='white'/%3E%3Cellipse cx='100' cy='155' rx='55' ry='40' fill='white'/%3E%3Ctext x='100' y='195' text-anchor='middle' font-size='14' fill='%23f97316' font-family='sans-serif'%3EJan Sahayak%3C/text%3E%3C/svg%3E";
import { translations } from '../utils/translations';
import type { Language } from '../App';
import { toast } from 'sonner';

interface ConversationalInterfaceProps {
  language: Language;
}

type ConversationStep =
  | 'greeting'
  | 'problem'
  | 'schemes'
  | 'selectScheme'
  | 'form_name'
  | 'form_aadhaar'
  | 'form_mobile'
  | 'form_dob'
  | 'form_gender'
  | 'form_address'
  | 'form_state'
  | 'form_income'
  | 'form_bank'
  | 'review'
  | 'success';

// Mock schemes data
const schemes = [
  {
    id: 1,
    icon: '📚',
    nameEn: "Education Scholarship",
    nameHi: "शिक्षा छात्रवृत्ति",
    benefit: "₹25,000 - ₹75,000",
    helpline: "1800-118-004"
  },
  {
    id: 2,
    icon: '🏠',
    nameEn: "Housing Scheme",
    nameHi: "आवास योजना",
    benefit: "₹2.67 Lakhs Subsidy",
    helpline: "1800-116-163"
  },
  {
    id: 3,
    icon: '🏥',
    nameEn: "Health Insurance",
    nameHi: "स्वास्थ्य बीमा",
    benefit: "₹5 Lakhs Cover",
    helpline: "14555"
  },
  {
    id: 4,
    icon: '🌾',
    nameEn: "Farmer Support",
    nameHi: "किसान सहायता",
    benefit: "₹6,000/Year",
    helpline: "155261"
  }
];

// Nearby helpers
const nearbyHelpers = [
  { name: "CSC Center, Sector 15", distance: "1.2 km", phone: "9876543210" },
  { name: "Jan Seva Kendra", distance: "2.5 km", phone: "9876543211" },
];

export function ConversationalInterface({ language }: ConversationalInterfaceProps) {
  const [step, setStep] = useState<ConversationStep>('greeting');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [avatarMessage, setAvatarMessage] = useState('');
  const [userInput, setUserInput] = useState('');
  const [selectedScheme, setSelectedScheme] = useState<any>(null);

  const [formData, setFormData] = useState({
    problem: '',
    name: '',
    aadhaar: '',
    mobile: '',
    dob: '',
    gender: '',
    address: '',
    state: '',
    income: '',
    bank: ''
  });

  const t = translations[language];

  // Avatar speaks when step changes
  useEffect(() => {
    setIsSpeaking(true);

    const messages: Record<ConversationStep, string> = {
      greeting: t.greeting,
      problem: t.askProblem,
      schemes: "मैंने आपके लिए कुछ योजनाएं ढूंढी हैं। कृपया एक चुनें।",
      selectScheme: "कृपया अपनी पसंद की योजना चुनें।",
      form_name: t.askName,
      form_aadhaar: t.askAadhaar,
      form_mobile: t.askMobile,
      form_dob: t.askDOB,
      form_gender: t.askGender,
      form_address: t.askAddress,
      form_state: t.askState,
      form_income: t.askIncome,
      form_bank: t.askBank,
      review: "कृपया अपनी जानकारी की जांच करें और जमा करें।",
      success: t.success
    };

    setAvatarMessage(messages[step] || t.greeting);

    setTimeout(() => setIsSpeaking(false), 3000);
  }, [step, language]);

  // Auto-advance from greeting
  useEffect(() => {
    if (step === 'greeting') {
      const timer = setTimeout(() => setStep('problem'), 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate voice input
      setTimeout(() => {
        if (step === 'problem') {
          setUserInput("I need help with education scholarship for my daughter");
        }
      }, 2000);
    }
  };

  const handleNext = () => {
    const stepFlow: Record<string, ConversationStep> = {
      problem: 'schemes',
      schemes: 'selectScheme',
      selectScheme: 'form_name',
      form_name: 'form_aadhaar',
      form_aadhaar: 'form_mobile',
      form_mobile: 'form_dob',
      form_dob: 'form_gender',
      form_gender: 'form_address',
      form_address: 'form_state',
      form_state: 'form_income',
      form_income: 'form_bank',
      form_bank: 'review',
      review: 'success'
    };

    // Save current input to form data
    if (step === 'problem') formData.problem = userInput;
    else if (step.startsWith('form_')) {
      const field = step.replace('form_', '');
      formData[field as keyof typeof formData] = userInput;
    }

    toast.success(t.excellent);
    setUserInput('');
    setStep(stepFlow[step] || step);
  };

  const handleBack = () => {
    const reverseFlow: Record<string, ConversationStep> = {
      schemes: 'problem',
      form_name: 'selectScheme',
      form_aadhaar: 'form_name',
      form_mobile: 'form_aadhaar',
      form_dob: 'form_mobile',
      form_gender: 'form_dob',
      form_address: 'form_gender',
      form_state: 'form_address',
      form_income: 'form_state',
      form_bank: 'form_income',
      review: 'form_bank'
    };

    setStep(reverseFlow[step] || 'problem');
  };

  const handleSchemeSelect = (scheme: any) => {
    setSelectedScheme(scheme);
    toast.success(t.excellent);
    setStep('form_name');
  };

  const renderStepContent = () => {
    // Greeting - just avatar speaking
    if (step === 'greeting') {
      return null;
    }

    // Problem input
    if (step === 'problem') {
      return (
        <div className="space-y-6">
          {/* Large Microphone Button */}
          <div className="flex justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={toggleListening}
                className={`w-40 h-40 rounded-full ${isListening
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                    : 'bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
                  } shadow-2xl`}
              >
                {isListening ? (
                  <MicOff className="h-20 w-20 text-white" />
                ) : (
                  <Mic className="h-20 w-20 text-white" />
                )}
              </Button>
            </motion.div>
          </div>

          <p className="text-center text-xl font-semibold text-gray-700">
            {isListening ? t.listening : t.clickMic}
          </p>

          {/* Text Input Alternative */}
          <div className="space-y-3">
            <Textarea
              placeholder={t.typeHere}
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="min-h-32 text-2xl border-4 border-orange-200 focus:border-orange-400 p-6"
            />

            {/* Quick Example Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {['📚 Education', '🏠 Housing', '🏥 Healthcare', '🌾 Farming'].map((option) => (
                <Button
                  key={option}
                  variant="outline"
                  size="lg"
                  onClick={() => setUserInput(`I need help with ${option.split(' ')[1].toLowerCase()}`)}
                  className="text-xl py-8 border-2 hover:bg-orange-50"
                >
                  {option}
                </Button>
              ))}
            </div>

            <Button
              onClick={handleNext}
              disabled={!userInput.trim()}
              size="lg"
              className="w-full text-2xl py-8 bg-green-600 hover:bg-green-700"
            >
              {t.findSchemes} →
            </Button>
          </div>
        </div>
      );
    }

    // Show schemes
    if (step === 'schemes' || step === 'selectScheme') {
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {schemes.map((scheme) => (
              <motion.div
                key={scheme.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Card
                  className="p-6 cursor-pointer hover:shadow-2xl border-4 border-orange-200 hover:border-orange-400 transition-all"
                  onClick={() => handleSchemeSelect(scheme)}
                >
                  <div className="text-center space-y-3">
                    <div className="text-6xl">{scheme.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900">{scheme.nameHi}</h3>
                    <p className="text-lg text-gray-600">{scheme.nameEn}</p>
                    <Badge className="text-lg px-4 py-2 bg-green-500">{scheme.benefit}</Badge>
                    <div className="flex items-center justify-center gap-2 text-orange-600 pt-2">
                      <Phone className="h-5 w-5" />
                      <span className="font-semibold">{scheme.helpline}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Nearby Help */}
          <Card className="p-4 bg-blue-50 border-2 border-blue-300">
            <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center gap-2">
              <MapPin className="h-6 w-6" />
              {t.nearbyHelp}
            </h3>
            <div className="space-y-2">
              {nearbyHelpers.map((helper, idx) => (
                <div key={idx} className="flex items-center justify-between bg-white p-4 rounded-lg">
                  <div>
                    <p className="font-semibold text-lg">{helper.name}</p>
                    <p className="text-sm text-gray-600">{helper.distance}</p>
                  </div>
                  <Button size="lg" variant="outline" onClick={() => window.open(`tel:${helper.phone}`)}>
                    <Phone className="mr-2 h-5 w-5" />
                    {helper.phone}
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      );
    }

    // Form fields
    if (step.startsWith('form_')) {
      const field = step.replace('form_', '');

      // Special handling for gender
      if (field === 'gender') {
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { value: 'male', label: t.male, icon: '👨' },
                { value: 'female', label: t.female, icon: '👩' },
                { value: 'other', label: t.other, icon: '🧑' }
              ].map((option) => (
                <motion.div key={option.value} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={() => {
                      setUserInput(option.value);
                      setTimeout(handleNext, 500);
                    }}
                    variant="outline"
                    className="w-full h-40 flex flex-col items-center justify-center gap-4 text-2xl border-4 hover:bg-orange-50 hover:border-orange-400"
                  >
                    <span className="text-6xl">{option.icon}</span>
                    <span>{option.label}</span>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        );
      }

      // Special handling for state
      if (field === 'state') {
        const states = [
          { value: 'delhi', label: 'Delhi / दिल्ली', icon: '🏛️' },
          { value: 'maharashtra', label: 'Maharashtra / महाराष्ट्र', icon: '🏙️' },
          { value: 'uttar-pradesh', label: 'Uttar Pradesh / उत्तर प्रदेश', icon: '🕌' },
          { value: 'karnataka', label: 'Karnataka / कर्नाटक', icon: '🏰' },
          { value: 'tamil-nadu', label: 'Tamil Nadu / तमिलनाडु', icon: '🛕' },
          { value: 'rajasthan', label: 'Rajasthan / राजस्थान', icon: '🏜️' }
        ];

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {states.map((state) => (
                <motion.div key={state.value} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    onClick={() => {
                      setUserInput(state.value);
                      setTimeout(handleNext, 500);
                    }}
                    variant="outline"
                    className="w-full h-24 flex items-center gap-4 text-xl border-4 hover:bg-orange-50 hover:border-orange-400 justify-start px-6"
                  >
                    <span className="text-4xl">{state.icon}</span>
                    <span>{state.label}</span>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        );
      }

      // Special handling for income
      if (field === 'income') {
        const incomeRanges = [
          { value: 'below-1', label: '₹1 लाख से कम / Below ₹1 Lakh', icon: '💰' },
          { value: '1-3', label: '₹1-3 लाख / ₹1-3 Lakhs', icon: '💵' },
          { value: '3-5', label: '₹3-5 लाख / ₹3-5 Lakhs', icon: '💴' },
          { value: '5-8', label: '₹5-8 लाख / ₹5-8 Lakhs', icon: '💶' },
          { value: 'above-8', label: '₹8 लाख से अधिक / Above ₹8 Lakhs', icon: '💷' }
        ];

        return (
          <div className="space-y-4">
            {incomeRanges.map((range) => (
              <motion.div key={range.value} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={() => {
                    setUserInput(range.value);
                    setTimeout(handleNext, 500);
                  }}
                  variant="outline"
                  className="w-full h-20 flex items-center gap-4 text-xl border-4 hover:bg-orange-50 hover:border-orange-400 justify-start px-6"
                >
                  <span className="text-4xl">{range.icon}</span>
                  <span>{range.label}</span>
                </Button>
              </motion.div>
            ))}
          </div>
        );
      }

      // Regular text input fields
      const inputType = field === 'dob' ? 'date' : field === 'mobile' || field === 'aadhaar' || field === 'bank' ? 'tel' : 'text';
      const maxLength = field === 'mobile' ? 10 : field === 'aadhaar' ? 12 : undefined;

      return (
        <div className="space-y-6">
          <Input
            type={inputType}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            maxLength={maxLength}
            placeholder={field === 'address' ? "House No., Street, City..." : ""}
            className="text-3xl p-8 border-4 border-orange-200 focus:border-orange-400"
            autoFocus
          />

          <div className="flex gap-4">
            <Button
              onClick={handleBack}
              variant="outline"
              size="lg"
              className="flex-1 text-2xl py-8 border-2"
            >
              ← {t.back}
            </Button>
            <Button
              onClick={handleNext}
              disabled={!userInput.trim()}
              size="lg"
              className="flex-1 text-2xl py-8 bg-green-600 hover:bg-green-700"
            >
              {t.next} →
            </Button>
          </div>
        </div>
      );
    }

    // Review
    if (step === 'review') {
      return (
        <div className="space-y-6">
          <Card className="p-6 bg-green-50 border-4 border-green-300">
            <h3 className="text-2xl font-bold text-green-900 mb-4">आपकी जानकारी / Your Information</h3>
            <div className="space-y-3 text-xl">
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">नाम / Name:</span>
                <span className="font-semibold">{formData.name}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">आधार / Aadhaar:</span>
                <span className="font-semibold">{formData.aadhaar}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">मोबाइल / Mobile:</span>
                <span className="font-semibold">{formData.mobile}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">रा् / State:</span>
                <span className="font-semibold">{formData.state}</span>
              </div>
            </div>
          </Card>

          <div className="flex gap-4">
            <Button
              onClick={handleBack}
              variant="outline"
              size="lg"
              className="flex-1 text-2xl py-8 border-2"
            >
              ← {t.back}
            </Button>
            <Button
              onClick={handleNext}
              size="lg"
              className="flex-1 text-2xl py-8 bg-green-600 hover:bg-green-700"
            >
              {t.submit} ✓
            </Button>
          </div>
        </div>
      );
    }

    // Success
    if (step === 'success') {
      return (
        <div className="text-center space-y-6 py-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="text-9xl"
          >
            ✅
          </motion.div>
          <h2 className="text-3xl font-bold text-green-600">{t.success}</h2>
          <p className="text-xl text-gray-700">
            आपको SMS और Email से पुष्टि मिलेगी।<br />
            You will receive confirmation via SMS and Email.
          </p>
          <Card className="p-6 bg-blue-50 inline-block">
            <p className="text-lg font-semibold text-blue-900">
              {t.helpline}: {selectedScheme?.helpline || '1800-111-555'}
            </p>
          </Card>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6">
      {/* Avatar - Always visible at top */}
      <Card className="p-8 bg-gradient-to-br from-orange-100 via-white to-green-100 border-4 border-orange-300 shadow-2xl">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Avatar Image */}
          <motion.div
            animate={{
              scale: isSpeaking ? [1, 1.05, 1] : 1,
            }}
            transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
            className="relative flex-shrink-0"
          >
            <div className="w-64 h-64 relative">
              <img
                src={avatarImage}
                alt="Jan Sahayak Assistant"
                className="w-full h-full object-contain"
              />
              {isSpeaking && (
                <motion.div
                  className="absolute bottom-2 right-2 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                >
                  <Volume2 className="h-8 w-8 text-white" />
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Avatar Message */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={avatarMessage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-3xl px-8 py-6 shadow-xl border-4 border-orange-200"
              >
                <p className="text-3xl text-gray-800 leading-relaxed">{avatarMessage}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Card>

      {/* Main Content Area */}
      <Card className="p-8 bg-white/90 backdrop-blur-sm shadow-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {renderStepContent()}
          </motion.div>
        </AnimatePresence>
      </Card>
    </div>
  );
}