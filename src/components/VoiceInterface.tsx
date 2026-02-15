import { useState, useEffect } from 'react';
import { Mic, MicOff, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface VoiceInterfaceProps {
  onSubmit: (problem: string) => void;
}

export function VoiceInterface({ onSubmit }: VoiceInterfaceProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const avatarMessages = [
    "नमस्ते! मैं आपकी मदद के लिए यहां हूं। (Hello! I'm here to help you.)",
    "कृपया अपनी समस्या बताएं। (Please tell me your problem.)",
    "मैं सरकारी योजनाएं खोजने में आपकी मदद करूंगा। (I'll help you find government schemes.)"
  ];

  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % avatarMessages.length);
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 2000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const toggleListening = () => {
    if (!isListening) {
      // Start listening simulation
      setIsListening(true);
      
      // In a real app, you would use Web Speech API here
      // For demo purposes, we'll show placeholder text
      setTimeout(() => {
        setTranscript("I need help with finding education scholarships for my daughter...");
      }, 2000);
    } else {
      setIsListening(false);
    }
  };

  const handleSubmit = () => {
    if (transcript.trim()) {
      onSubmit(transcript);
    }
  };

  return (
    <div className="space-y-8">
      {/* Avatar Section */}
      <Card className="p-8 bg-white/80 backdrop-blur-sm border-2 border-orange-200">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <motion.div
            animate={{ 
              scale: isSpeaking ? [1, 1.05, 1] : 1,
              rotate: isSpeaking ? [0, 2, -2, 0] : 0
            }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-orange-400 shadow-xl relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1585660565241-eb64ed26299c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBnb3Zlcm5tZW50JTIwaGVscGVyJTIwYXZhdGFyfGVufDF8fHx8MTc3MTE2NTY3Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Assistant Avatar"
                className="w-full h-full object-cover"
              />
              {isSpeaking && (
                <motion.div
                  className="absolute bottom-2 right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                >
                  <span className="text-white text-xs">🔊</span>
                </motion.div>
              )}
            </div>
            
            {isListening && (
              <motion.div
                className="absolute -bottom-2 -right-2 w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                <Mic className="h-6 w-6 text-white" />
              </motion.div>
            )}
          </motion.div>
          
          <div className="flex-1 text-center md:text-left">
            <motion.div
              key={currentMessage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <div className="bg-orange-100 rounded-2xl px-6 py-4 inline-block">
                <p className="text-lg text-gray-800">{avatarMessages[currentMessage]}</p>
              </div>
            </motion.div>
            
            <div className="mt-4 space-y-2">
              <p className="text-sm text-gray-600">
                💡 <strong>Tip:</strong> Speak clearly about your needs - education, healthcare, housing, agriculture, pension, etc.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Voice Input Section */}
      <Card className="p-8 bg-white/90 backdrop-blur-sm">
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              अपनी समस्या बताएं | Tell Us Your Problem
            </h2>
            <p className="text-gray-600">
              Use voice input or type your concern below
            </p>
          </div>

          {/* Large Microphone Button */}
          <div className="flex justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={toggleListening}
                size="lg"
                className={`w-32 h-32 rounded-full ${
                  isListening 
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                    : 'bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
                } shadow-2xl`}
              >
                {isListening ? (
                  <MicOff className="h-16 w-16 text-white" />
                ) : (
                  <Mic className="h-16 w-16 text-white" />
                )}
              </Button>
            </motion.div>
          </div>

          <div className="text-center">
            <p className="text-sm font-medium text-gray-700">
              {isListening ? (
                <span className="text-red-600">🔴 Recording... Click to stop</span>
              ) : (
                <span className="text-orange-600">Click the microphone to start speaking</span>
              )}
            </p>
          </div>

          {/* Text Input */}
          <div className="space-y-4">
            <Textarea
              placeholder="या यहां टाइप करें... (Or type here in Hindi/English...)"
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              className="min-h-32 text-lg border-2 border-orange-200 focus:border-orange-400"
            />

            <Button 
              onClick={handleSubmit}
              disabled={!transcript.trim()}
              size="lg"
              className="w-full bg-green-600 hover:bg-green-700 text-white"
            >
              <Send className="mr-2 h-5 w-5" />
              योजनाएं खोजें | Find Schemes
            </Button>
          </div>

          {/* Quick Examples */}
          <div className="pt-4 border-t">
            <p className="text-sm font-medium text-gray-700 mb-3">Quick Examples:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {[
                "Need scholarship for my daughter's education",
                "Looking for housing loan schemes",
                "Want to apply for farmer subsidy",
                "Need healthcare support for elderly parent"
              ].map((example, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  size="sm"
                  onClick={() => setTranscript(example)}
                  className="text-left justify-start border-orange-200 hover:bg-orange-50"
                >
                  {example}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
