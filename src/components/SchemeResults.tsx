import { useState } from 'react';
import { Phone, MapPin, FileText, ExternalLink, CheckCircle } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { motion } from 'motion/react';

interface SchemeResultsProps {
  userProblem: string;
  onSchemeSelect: (scheme: any) => void;
}

// Mock data for Indian government schemes
const schemes = [
  {
    id: 1,
    name: "PM Scholarship Scheme",
    nameHindi: "प्रधानमंत्री छात्रवृत्ति योजना",
    category: "Education",
    description: "Financial assistance for students from economically weaker sections. Covers tuition fees and provides monthly stipend.",
    eligibility: [
      "Annual family income less than ₹8 lakhs",
      "Minimum 60% marks in previous exam",
      "Age between 18-25 years",
      "Indian citizen"
    ],
    benefits: "₹25,000 - ₹75,000 per year",
    helpline: "1800-118-004",
    documents: [
      "Income Certificate",
      "Previous year marksheet",
      "Aadhaar Card",
      "Bank Account details",
      "School/College ID"
    ],
    website: "https://scholarships.gov.in",
    matchScore: 95
  },
  {
    id: 2,
    name: "Pradhan Mantri Awas Yojana",
    nameHindi: "प्रधानमंत्री आवास योजना",
    category: "Housing",
    description: "Housing scheme for economically weaker sections and low-income groups. Provides subsidy on home loans.",
    eligibility: [
      "No pucca house in family name",
      "Annual income less than ₹18 lakhs",
      "First-time home buyer",
      "Adult member of family"
    ],
    benefits: "Interest subsidy up to ₹2.67 lakhs",
    helpline: "1800-116-163",
    documents: [
      "Income proof",
      "Identity proof (Aadhaar)",
      "Address proof",
      "Bank statements",
      "Property documents"
    ],
    website: "https://pmaymis.gov.in",
    matchScore: 75
  },
  {
    id: 3,
    name: "Ayushman Bharat - PMJAY",
    nameHindi: "आयुष्मान भारत योजना",
    category: "Healthcare",
    description: "Free health insurance coverage up to ₹5 lakhs per family per year for secondary and tertiary care hospitalization.",
    eligibility: [
      "Family should be in SECC database",
      "Socio-economic criteria based selection",
      "No upper age limit",
      "Cashless treatment at empanelled hospitals"
    ],
    benefits: "Health cover up to ₹5 lakhs per family per year",
    helpline: "14555",
    documents: [
      "Aadhaar Card",
      "Ration Card",
      "Mobile number",
      "Address proof"
    ],
    website: "https://pmjay.gov.in",
    matchScore: 82
  },
  {
    id: 4,
    name: "PM-KISAN Scheme",
    nameHindi: "पीएम-किसान योजना",
    category: "Agriculture",
    description: "Income support to all farmer families. ₹6000 per year in three equal installments paid directly to bank accounts.",
    eligibility: [
      "All farmer families holding cultivable land",
      "Land ownership records required",
      "Aadhaar linked bank account",
      "Indian citizen"
    ],
    benefits: "₹6,000 per year in 3 installments",
    helpline: "155261 / 1800-115-526",
    documents: [
      "Land ownership documents",
      "Aadhaar Card",
      "Bank account details",
      "Mobile number"
    ],
    website: "https://pmkisan.gov.in",
    matchScore: 68
  }
];

// Mock nearby helpers/online applyers
const nearbyHelpers = [
  {
    id: 1,
    name: "Common Service Centre, Sector 15",
    distance: "1.2 km",
    contact: "9876543210",
    rating: 4.5,
    services: ["Form Filling", "Document Verification", "Online Application"]
  },
  {
    id: 2,
    name: "Jan Seva Kendra, Main Market",
    distance: "2.5 km",
    contact: "9876543211",
    rating: 4.8,
    services: ["Scheme Consultation", "Application Tracking", "Document Help"]
  },
  {
    id: 3,
    name: "E-Mitra Center, City Plaza",
    distance: "3.0 km",
    contact: "9876543212",
    rating: 4.3,
    services: ["All Government Services", "Printing", "Xerox"]
  }
];

export function SchemeResults({ userProblem, onSchemeSelect }: SchemeResultsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredSchemes = selectedCategory === 'all' 
    ? schemes 
    : schemes.filter(s => s.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* User Problem Summary */}
      <Card className="p-6 bg-gradient-to-r from-orange-100 to-green-100 border-2 border-orange-300">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
            <span className="text-xl">💬</span>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">Your Problem:</h3>
            <p className="text-gray-700">{userProblem}</p>
          </div>
        </div>
      </Card>

      {/* Tabs for Schemes and Helpers */}
      <Tabs defaultValue="schemes" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
          <TabsTrigger value="schemes">योजनाएं | Schemes</TabsTrigger>
          <TabsTrigger value="helpers">सहायक | Helpers Nearby</TabsTrigger>
        </TabsList>

        <TabsContent value="schemes" className="space-y-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {['all', 'Education', 'Housing', 'Healthcare', 'Agriculture'].map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className={selectedCategory === cat ? 'bg-orange-500 hover:bg-orange-600' : ''}
              >
                {cat === 'all' ? 'All Schemes' : cat}
              </Button>
            ))}
          </div>

          {/* Schemes List */}
          <div className="space-y-4">
            {filteredSchemes.map((scheme, index) => (
              <motion.div
                key={scheme.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-xl transition-shadow border-2 border-orange-100 hover:border-orange-300">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className="bg-orange-500">{scheme.category}</Badge>
                          <Badge variant="outline" className="border-green-500 text-green-700">
                            {scheme.matchScore}% Match
                          </Badge>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{scheme.name}</h3>
                        <p className="text-sm text-gray-600">{scheme.nameHindi}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-700">{scheme.description}</p>

                    {/* Benefits */}
                    <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                      <p className="font-semibold text-green-900 mb-1">💰 Benefits:</p>
                      <p className="text-green-800">{scheme.benefits}</p>
                    </div>

                    {/* Eligibility */}
                    <div>
                      <p className="font-semibold text-gray-900 mb-2">✓ Eligibility Criteria:</p>
                      <ul className="space-y-1">
                        {scheme.eligibility.map((criterion, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{criterion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                      <div className="flex items-center gap-2">
                        <Phone className="h-5 w-5 text-orange-500" />
                        <div>
                          <p className="text-xs text-gray-600">Helpline</p>
                          <a href={`tel:${scheme.helpline}`} className="font-semibold text-orange-600 hover:underline">
                            {scheme.helpline}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <ExternalLink className="h-5 w-5 text-blue-500" />
                        <div>
                          <p className="text-xs text-gray-600">Official Website</p>
                          <a 
                            href={scheme.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="font-semibold text-blue-600 hover:underline text-sm"
                          >
                            Visit Portal
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                      <Button 
                        onClick={() => onSchemeSelect(scheme)}
                        className="flex-1 bg-green-600 hover:bg-green-700"
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        Apply Now | अभी आवेदन करें
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="helpers" className="space-y-4">
          <Card className="p-4 bg-blue-50 border-2 border-blue-200">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <p className="text-sm text-blue-900">
                <strong>Nearby Service Centers</strong> - Get help with form filling and application submission
              </p>
            </div>
          </Card>

          {nearbyHelpers.map((helper, index) => (
            <motion.div
              key={helper.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">{helper.name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm text-gray-600 flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {helper.distance} away
                        </span>
                        <span className="text-sm text-yellow-600 flex items-center gap-1">
                          ⭐ {helper.rating}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-600 mb-1">Services:</p>
                    <div className="flex flex-wrap gap-2">
                      {helper.services.map((service, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full border-orange-300 hover:bg-orange-50"
                    onClick={() => window.open(`tel:${helper.contact}`)}
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call: {helper.contact}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
