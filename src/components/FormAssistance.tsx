import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { CheckCircle, AlertCircle, Phone, FileText, Download, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface FormAssistanceProps {
  scheme: any;
  onBack: () => void;
}

export function FormAssistance({ scheme }: FormAssistanceProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    nameHindi: '',
    aadhaar: '',
    mobile: '',
    email: '',
    dob: '',
    gender: '',
    address: '',
    pincode: '',
    state: '',
    district: '',
    category: '',
    income: '',
    bankAccount: '',
    ifsc: '',
    agreeTerms: false
  });

  const totalSteps = 4;

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
      toast.success("Section completed! Moving to next step.");
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    toast.success("Application submitted successfully! You will receive a confirmation on your mobile.");
  };

  return (
    <div className="space-y-6">
      {/* Scheme Header */}
      <Card className="p-6 bg-gradient-to-r from-green-100 to-blue-100 border-2 border-green-300">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
            <FileText className="h-6 w-6 text-green-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">{scheme.name}</h2>
            <p className="text-gray-700">{scheme.nameHindi}</p>
            <Badge className="mt-2 bg-green-600">Application Form | आवेदन पत्र</Badge>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress */}
          <Card className="p-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Progress: Step {step} of {totalSteps}</span>
                <span>{Math.round((step / totalSteps) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-green-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${(step / totalSteps) * 100}%` }}
                />
              </div>
            </div>
          </Card>

          {/* Form Steps */}
          <Card className="p-6">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 border-b pb-2">
                    व्यक्तिगत विवरण | Personal Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name (English) *</Label>
                      <Input
                        id="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nameHindi">पूरा नाम (हिंदी में)</Label>
                      <Input
                        id="nameHindi"
                        placeholder="अपना पूरा नाम दर्ज करें"
                        value={formData.nameHindi}
                        onChange={(e) => handleInputChange('nameHindi', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="aadhaar">Aadhaar Number *</Label>
                      <Input
                        id="aadhaar"
                        placeholder="XXXX-XXXX-XXXX"
                        maxLength={12}
                        value={formData.aadhaar}
                        onChange={(e) => handleInputChange('aadhaar', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mobile">Mobile Number *</Label>
                      <Input
                        id="mobile"
                        placeholder="+91 XXXXX XXXXX"
                        maxLength={10}
                        value={formData.mobile}
                        onChange={(e) => handleInputChange('mobile', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dob">Date of Birth *</Label>
                      <Input
                        id="dob"
                        type="date"
                        value={formData.dob}
                        onChange={(e) => handleInputChange('dob', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender *</Label>
                      <Select 
                        value={formData.gender} 
                        onValueChange={(value) => handleInputChange('gender', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male / पुरुष</SelectItem>
                          <SelectItem value="female">Female / महिला</SelectItem>
                          <SelectItem value="other">Other / अन्य</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select 
                        value={formData.category} 
                        onValueChange={(value) => handleInputChange('category', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General</SelectItem>
                          <SelectItem value="obc">OBC</SelectItem>
                          <SelectItem value="sc">SC</SelectItem>
                          <SelectItem value="st">ST</SelectItem>
                          <SelectItem value="ews">EWS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 border-b pb-2">
                    पता विवरण | Address Details
                  </h3>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="address">Complete Address *</Label>
                      <Textarea
                        id="address"
                        placeholder="House No., Street, Locality"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="min-h-24"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Select 
                          value={formData.state} 
                          onValueChange={(value) => handleInputChange('state', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="delhi">Delhi</SelectItem>
                            <SelectItem value="maharashtra">Maharashtra</SelectItem>
                            <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                            <SelectItem value="karnataka">Karnataka</SelectItem>
                            <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                            <SelectItem value="rajasthan">Rajasthan</SelectItem>
                            <SelectItem value="gujarat">Gujarat</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="district">District *</Label>
                        <Input
                          id="district"
                          placeholder="Enter district"
                          value={formData.district}
                          onChange={(e) => handleInputChange('district', e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="pincode">PIN Code *</Label>
                        <Input
                          id="pincode"
                          placeholder="XXXXXX"
                          maxLength={6}
                          value={formData.pincode}
                          onChange={(e) => handleInputChange('pincode', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 border-b pb-2">
                    बैंक विवरण | Bank Details
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="bankAccount">Bank Account Number *</Label>
                      <Input
                        id="bankAccount"
                        placeholder="Enter account number"
                        value={formData.bankAccount}
                        onChange={(e) => handleInputChange('bankAccount', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="ifsc">IFSC Code *</Label>
                      <Input
                        id="ifsc"
                        placeholder="XXXX0000000"
                        value={formData.ifsc}
                        onChange={(e) => handleInputChange('ifsc', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="income">Annual Family Income *</Label>
                      <Select 
                        value={formData.income} 
                        onValueChange={(value) => handleInputChange('income', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select income range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="below-1">Below ₹1 lakh</SelectItem>
                          <SelectItem value="1-3">₹1 - 3 lakhs</SelectItem>
                          <SelectItem value="3-5">₹3 - 5 lakhs</SelectItem>
                          <SelectItem value="5-8">₹5 - 8 lakhs</SelectItem>
                          <SelectItem value="above-8">Above ₹8 lakhs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Card className="p-4 bg-yellow-50 border-2 border-yellow-300">
                    <div className="flex gap-3">
                      <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-yellow-900">
                        <p className="font-semibold mb-1">Important Note:</p>
                        <p>Benefits will be directly transferred to this bank account. Please ensure the account is linked with your Aadhaar.</p>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 border-b pb-2">
                    समीक्षा और जमा करें | Review & Submit
                  </h3>

                  <Card className="p-4 bg-green-50">
                    <h4 className="font-semibold text-green-900 mb-3">Application Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="grid grid-cols-2 gap-2">
                        <span className="text-gray-600">Name:</span>
                        <span className="font-medium">{formData.fullName || 'Not provided'}</span>
                        
                        <span className="text-gray-600">Aadhaar:</span>
                        <span className="font-medium">{formData.aadhaar || 'Not provided'}</span>
                        
                        <span className="text-gray-600">Mobile:</span>
                        <span className="font-medium">{formData.mobile || 'Not provided'}</span>
                        
                        <span className="text-gray-600">State:</span>
                        <span className="font-medium">{formData.state || 'Not provided'}</span>
                      </div>
                    </div>
                  </Card>

                  <div className="flex items-start gap-3 p-4 border rounded-lg">
                    <Checkbox 
                      id="terms"
                      checked={formData.agreeTerms}
                      onCheckedChange={(checked) => handleInputChange('agreeTerms', checked as boolean)}
                    />
                    <div className="flex-1">
                      <Label htmlFor="terms" className="text-sm cursor-pointer">
                        I hereby declare that all the information provided by me is true and correct to the best of my knowledge.
                        मैं घोषणा करता/करती हूं कि मेरे द्वारा दी गई सभी जानकारी सत्य है।
                      </Label>
                    </div>
                  </div>

                  <Button 
                    onClick={handleSubmit}
                    disabled={!formData.agreeTerms}
                    className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Submit Application | आवेदन जमा करें
                  </Button>
                </div>
              )}
            </motion.div>

            {/* Navigation Buttons */}
            {step < 4 && (
              <div className="flex gap-3 mt-6 pt-6 border-t">
                {step > 1 && (
                  <Button 
                    onClick={handlePrevious}
                    variant="outline"
                    className="flex-1"
                  >
                    Previous
                  </Button>
                )}
                <Button 
                  onClick={handleNext}
                  className="flex-1 bg-orange-500 hover:bg-orange-600"
                >
                  Next
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Required Documents */}
          <Card className="p-4 sticky top-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <FileText className="h-5 w-5 text-orange-500" />
              Required Documents
            </h3>
            <ul className="space-y-2">
              {scheme.documents.map((doc: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{doc}</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" size="sm" className="w-full mt-4">
              <Download className="mr-2 h-4 w-4" />
              Download Checklist
            </Button>
          </Card>

          {/* Help Card */}
          <Card className="p-4 bg-blue-50 border-2 border-blue-200">
            <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Need Help?
            </h3>
            <p className="text-sm text-blue-800 mb-3">
              Our support team is available to assist you.
            </p>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full border-blue-300"
              onClick={() => window.open(`tel:${scheme.helpline}`)}
            >
              Call Helpline: {scheme.helpline}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
