'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { 
  FaUser, FaPhone, FaEnvelope, FaMapMarkerAlt, FaBuilding, 
  FaGlobe, FaCheckCircle, FaArrowLeft, FaArrowRight,
  FaBriefcase, FaUsers, FaStore, FaLaptop, FaHandshake,
  FaFileContract, FaExclamationTriangle, FaUpload, FaFilePdf, FaFileWord, FaTimes
} from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import { AgentRequestsAPI } from '@/lib/dbApi'

// Agency terms
const agentTerms = {
  agentRequirements: [
    'Provide at least one office and include NineSoft company name and logo on the office signage, with full dedication to the office',
    'Commit to after-sales services with customers including training, technical support, maintenance, and updates',
    'Provide technical support to customers in your area who previously purchased software from the company or previous agents',
    'Maintain a communication line that is always open for customer service',
    'Promote in your responsible area through distributing brochures, hiring a promoter, and using social media platforms',
    'Achieve the required sales rate estimated by the company according to seasons',
    'Adhere to prices set by the company to ensure transparency with customers',
    'Sign the contract with the agent after selling 5 main copies of one of the company\'s software',
    'The agent must have experience in internal network connectivity or hire an employee with the expertise',
    'The agent must have experience with printers and setting up IP printers on the network for printer sharing with multiple computers and thermal printers installed in restaurant kitchens',
    'The agent must have experience dealing with Windows problems to solve issues that may lead to customer data loss',
    'The agent must have experience with SQL Server program and its installation method',
    'Stay committed to learning everything new in NineSoft accounting systems',
    'Commit to the contract terms that will be sent later after the company approves the agency request'
  ],
  companyCommitments: [
    'Advertising on social media networks',
    'Provide devices used with the software at the best prices from the best manufacturers (cashiers, barcode scanners, and invoice printers)',
    'Printed brochure designs by the most skilled designers to ensure excellence',
    'Transfer customers within the agent\'s area to them if the customer contacts the company directly',
    'Mention the agent\'s name and contact information on the company\'s official website'
  ]
}

// Iraqi governorates list
const iraqiGovernorates = [
  'Baghdad',
  'Basra',
  'Nineveh',
  'Erbil',
  'Najaf',
  'Kirkuk',
  'Sulaymaniyah',
  'Dhi Qar',
  'Babylon',
  'Diyala',
  'Anbar',
  'Karbala',
  'Wasit',
  'Saladin',
  'Al-Qadisiyyah',
  'Al-Muthanna',
  'Maysan',
  'Duhok'
]

// Countries list
const countries = [
  'Saudi Arabia',
  'United Arab Emirates',
  'Kuwait',
  'Qatar',
  'Bahrain',
  'Oman',
  'Jordan',
  'Lebanon',
  'Syria',
  'Egypt',
  'Libya',
  'Tunisia',
  'Algeria',
  'Morocco',
  'Sudan',
  'Yemen',
  'Turkey',
  'Iran',
  'Pakistan',
  'India',
  'Malaysia',
  'Indonesia',
  'United Kingdom',
  'Germany',
  'France',
  'United States',
  'Canada',
  'Australia',
  'Other'
]

// Inside Iraq form data
interface InsideIraqFormData {
  fullName: string
  phone: string
  governorate: string
  district: string
  address: string
  cvFile: File | null
  cvFileName: string
  notes: string
}

// Outside Iraq form data
interface OutsideIraqFormData {
  country: string
  fullName: string
  companyName: string
  phone: string
  address: string
  cvFile: File | null
  cvFileName: string
  notes: string
}

interface FormData {
  fullName: string
  email: string
  phone: string
  whatsapp: string
  companyName: string
  jobTitle: string
  country: string
  city: string
  address: string
  businessType: string
  currentBusiness: string
  experienceYears: string
  teamSize: string
  targetMarket: string
  howDidYouHear: string
  previousExperience: string
  whyPartner: string
  additionalNotes: string
}

const initialFormData: FormData = {
  fullName: '',
  email: '',
  phone: '',
  whatsapp: '',
  companyName: '',
  jobTitle: '',
  country: '',
  city: '',
  address: '',
  businessType: '',
  currentBusiness: '',
  experienceYears: '',
  teamSize: '',
  targetMarket: '',
  howDidYouHear: '',
  previousExperience: '',
  whyPartner: '',
  additionalNotes: ''
}

const initialInsideIraqForm: InsideIraqFormData = {
  fullName: '',
  phone: '',
  governorate: '',
  district: '',
  address: '',
  cvFile: null,
  cvFileName: '',
  notes: ''
}

const initialOutsideIraqForm: OutsideIraqFormData = {
  country: '',
  fullName: '',
  companyName: '',
  phone: '',
  address: '',
  cvFile: null,
  cvFileName: '',
  notes: ''
}

export default function AgentRequestPage() {
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [showRegionSelect, setShowRegionSelect] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState<'inside' | 'outside' | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [insideIraqForm, setInsideIraqForm] = useState<InsideIraqFormData>(initialInsideIraqForm)
  const [outsideIraqForm, setOutsideIraqForm] = useState<OutsideIraqFormData>(initialOutsideIraqForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const totalSteps = 4

  const handleAgreeAndContinue = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address'
    }
    
    setErrors(newErrors)
    
    if (agreedToTerms && Object.keys(newErrors).length === 0) {
      setShowRegionSelect(true)
    }
  }

  const handleRegionContinue = () => {
    if (selectedRegion) {
      if (selectedRegion === 'inside') {
        updateFormData('country', 'Iraq')
      }
      setShowForm(true)
    }
  }

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const updateInsideIraqForm = (field: keyof InsideIraqFormData, value: string | File | null) => {
    setInsideIraqForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const updateOutsideIraqForm = (field: keyof OutsideIraqFormData, value: string | File | null) => {
    setOutsideIraqForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, region: 'inside' | 'outside') => {
    const file = e.target.files?.[0]
    if (file) {
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, cvFile: 'File must be PDF or Word only' }))
        return
      }
      if (file.size > 10 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, cvFile: 'File size must not exceed 10 MB' }))
        return
      }
      
      if (region === 'inside') {
        setInsideIraqForm(prev => ({ ...prev, cvFile: file, cvFileName: file.name }))
      } else {
        setOutsideIraqForm(prev => ({ ...prev, cvFile: file, cvFileName: file.name }))
      }
      setErrors(prev => ({ ...prev, cvFile: '' }))
    }
  }

  const removeFile = (region: 'inside' | 'outside') => {
    if (region === 'inside') {
      setInsideIraqForm(prev => ({ ...prev, cvFile: null, cvFileName: '' }))
    } else {
      setOutsideIraqForm(prev => ({ ...prev, cvFile: null, cvFileName: '' }))
    }
  }

  const validateInsideIraqForm = (): boolean => {
    const newErrors: Record<string, string> = {}
    
    if (!insideIraqForm.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!insideIraqForm.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!insideIraqForm.governorate) newErrors.governorate = 'Governorate is required'
    if (!insideIraqForm.district.trim()) newErrors.district = 'District is required'
    if (!insideIraqForm.address.trim()) newErrors.address = 'Address is required'
    if (!insideIraqForm.cvFile) newErrors.cvFile = 'CV is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateOutsideIraqForm = (): boolean => {
    const newErrors: Record<string, string> = {}
    
    if (!outsideIraqForm.country) newErrors.country = 'Country is required'
    if (!outsideIraqForm.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!outsideIraqForm.companyName.trim()) newErrors.companyName = 'Office or company name is required'
    if (!outsideIraqForm.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!outsideIraqForm.address.trim()) newErrors.address = 'Detailed address is required'
    if (!outsideIraqForm.cvFile) newErrors.cvFile = 'CV is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<FormData> = {}

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Name is required'
      if (!formData.email.trim()) newErrors.email = 'Email is required'
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email address'
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    }

    if (step === 2) {
      if (!formData.country.trim()) newErrors.country = 'Country is required'
      if (!formData.city.trim()) newErrors.city = 'City is required'
    }

    if (step === 3) {
      if (!formData.businessType) newErrors.businessType = 'Business type is required'
      if (!formData.experienceYears) newErrors.experienceYears = 'Years of experience is required'
    }

    setErrors(newErrors as Record<string, string>)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (selectedRegion === 'inside') {
      if (!validateInsideIraqForm()) return
    } else if (selectedRegion === 'outside') {
      if (!validateOutsideIraqForm()) return
    }

    setIsSubmitting(true)

    try {
      const requestData = {
        email: formData.email,
        region: selectedRegion as string,
        fullName: selectedRegion === 'inside' ? insideIraqForm.fullName : outsideIraqForm.fullName,
        phone: selectedRegion === 'inside' ? insideIraqForm.phone : outsideIraqForm.phone,
        governorate: selectedRegion === 'inside' ? insideIraqForm.governorate : undefined,
        district: selectedRegion === 'inside' ? insideIraqForm.district : undefined,
        country: selectedRegion === 'outside' ? outsideIraqForm.country : undefined,
        companyName: selectedRegion === 'outside' ? outsideIraqForm.companyName : undefined,
        address: selectedRegion === 'inside' ? insideIraqForm.address : outsideIraqForm.address,
        cvFileName: selectedRegion === 'inside' ? insideIraqForm.cvFileName : outsideIraqForm.cvFileName,
        notes: selectedRegion === 'inside' ? insideIraqForm.notes : outsideIraqForm.notes,
      }

      await AgentRequestsAPI.create(requestData)

      setIsSubmitting(false)
      setIsSubmitted(true)
    } catch (error) {
      console.error('Error submitting agent request:', error)
      setIsSubmitting(false)
      alert('An error occurred while submitting the request. Please try again.')
    }
  }

  // Terms and conditions page
  if (!showRegionSelect && !showForm && !isSubmitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary-500/20 border border-primary-500/30 text-primary-400 rounded-full text-sm font-medium mb-6">
              <FaFileContract className="text-lg" />
              <span>Agency Terms and Conditions</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="gradient-text">NineSoft</span> Agency Request
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Please read the terms and conditions carefully before submitting your agency request
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-secondary-800 rounded-3xl p-8 md:p-10 border border-secondary-700 shadow-2xl">
              
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                    <FaEnvelope className="text-xl text-primary-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Email Address</h2>
                    <p className="text-gray-500 text-sm">Will be used to contact you</p>
                  </div>
                </div>

                <div className="bg-secondary-700/50 rounded-2xl p-6">
                  <label className="block text-gray-400 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.email ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-4 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all text-lg`}
                    placeholder="example@email.com"
                    dir="ltr"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
                </div>
              </div>

              <div className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
                    <FaExclamationTriangle className="text-xl text-red-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Requirements for NineSoft Agency</h2>
                  </div>
                </div>

                <div className="bg-secondary-700/50 rounded-2xl p-6 space-y-4">
                  {agentTerms.agentRequirements.map((term, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex gap-4"
                    >
                      <span className="flex-shrink-0 w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400 font-bold text-sm">
                        {index + 1}
                      </span>
                      <p className="text-gray-300 leading-relaxed pt-1">{term}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                    <FaHandshake className="text-xl text-green-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">The company commits to:</h2>
                  </div>
                </div>

                <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-6 space-y-4">
                  {agentTerms.companyCommitments.map((commitment, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                      <p className="text-gray-300">{commitment}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-primary-500/10 border border-primary-500/30 rounded-2xl p-6 mb-8">
                <h3 className="text-lg font-bold text-white mb-4">Do you agree to the above terms? <span className="text-red-500">*</span></h3>
                
                <div className="space-y-3">
                  <label className="flex items-center gap-4 p-4 bg-secondary-700/50 rounded-xl cursor-pointer hover:bg-secondary-700 transition-colors group">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      agreedToTerms ? 'border-primary-500 bg-primary-500' : 'border-gray-500 group-hover:border-primary-400'
                    }`}>
                      {agreedToTerms && <FaCheckCircle className="text-white text-sm" />}
                    </div>
                    <input
                      type="radio"
                      name="agreement"
                      checked={agreedToTerms}
                      onChange={() => setAgreedToTerms(true)}
                      className="hidden"
                    />
                    <span className="text-white font-medium">I agree to the above terms</span>
                  </label>

                  <label className="flex items-center gap-4 p-4 bg-secondary-700/50 rounded-xl cursor-pointer hover:bg-secondary-700 transition-colors group">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      agreedToTerms === false ? 'border-red-500 bg-red-500' : 'border-gray-500 group-hover:border-gray-400'
                    }`}>
                      {agreedToTerms === false && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <input
                      type="radio"
                      name="agreement"
                      checked={!agreedToTerms}
                      onChange={() => setAgreedToTerms(false)}
                      className="hidden"
                    />
                    <span className="text-gray-400">I do not agree</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <FaArrowLeft />
                  <span>Back to Home</span>
                </Link>

                <button
                  onClick={handleAgreeAndContinue}
                  disabled={!agreedToTerms || !formData.email.trim()}
                  className={`flex items-center gap-3 py-4 px-8 rounded-xl font-bold transition-all ${
                    agreedToTerms && formData.email.trim()
                      ? 'btn-primary'
                      : 'bg-secondary-700 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <span>Next</span>
                  <FaArrowRight />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    )
  }

  // Region selection page
  if (showRegionSelect && !showForm && !isSubmitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary-500/20 border border-primary-500/30 text-primary-400 rounded-full text-sm font-medium mb-6">
              <FaMapMarkerAlt className="text-lg" />
              <span>Applicant Information</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="gradient-text">NineSoft</span> Agency Request
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Please fill out the following form
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-secondary-800 rounded-3xl p-8 md:p-10 border border-secondary-700 shadow-2xl">
              
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                    <FaGlobe className="text-xl text-primary-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Select your region <span className="text-red-500">*</span></h2>
                    <p className="text-gray-500 text-sm">Choose your geographical location</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedRegion('inside')}
                    className={`p-6 rounded-2xl border-2 transition-all text-center ${
                      selectedRegion === 'inside'
                        ? 'border-primary-500 bg-primary-500/20'
                        : 'border-secondary-600 bg-secondary-700/50 hover:border-secondary-500'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
                      selectedRegion === 'inside' ? 'bg-primary-500' : 'bg-secondary-600'
                    }`}>
                      <svg viewBox="0 0 100 100" className="w-10 h-10">
                        <path
                          d="M30,20 L70,20 L80,40 L75,60 L60,80 L40,80 L25,60 L20,40 Z"
                          fill={selectedRegion === 'inside' ? '#fff' : '#9ca3af'}
                        />
                      </svg>
                    </div>
                    <h3 className={`text-lg font-bold mb-2 ${
                      selectedRegion === 'inside' ? 'text-primary-400' : 'text-white'
                    }`}>
                      Inside Iraq
                    </h3>
                    <p className="text-gray-500 text-sm">For applicants from inside Iraq</p>
                    {selectedRegion === 'inside' && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="mt-4"
                      >
                        <FaCheckCircle className="text-2xl text-primary-500 mx-auto" />
                      </motion.div>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedRegion('outside')}
                    className={`p-6 rounded-2xl border-2 transition-all text-center ${
                      selectedRegion === 'outside'
                        ? 'border-primary-500 bg-primary-500/20'
                        : 'border-secondary-600 bg-secondary-700/50 hover:border-secondary-500'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
                      selectedRegion === 'outside' ? 'bg-primary-500' : 'bg-secondary-600'
                    }`}>
                      <FaGlobe className={`text-3xl ${
                        selectedRegion === 'outside' ? 'text-white' : 'text-gray-400'
                      }`} />
                    </div>
                    <h3 className={`text-lg font-bold mb-2 ${
                      selectedRegion === 'outside' ? 'text-primary-400' : 'text-white'
                    }`}>
                      Outside Iraq
                    </h3>
                    <p className="text-gray-500 text-sm">For applicants from outside Iraq</p>
                    {selectedRegion === 'outside' && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="mt-4"
                      >
                        <FaCheckCircle className="text-2xl text-primary-500 mx-auto" />
                      </motion.div>
                    )}
                  </motion.button>
                </div>
              </div>

              <div className="flex justify-between items-center pt-6 border-t border-secondary-700">
                <button
                  onClick={() => setShowRegionSelect(false)}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <FaArrowLeft />
                  <span>Previous</span>
                </button>

                <button
                  onClick={handleRegionContinue}
                  disabled={!selectedRegion}
                  className={`flex items-center gap-3 py-4 px-8 rounded-xl font-bold transition-all ${
                    selectedRegion
                      ? 'btn-primary'
                      : 'bg-secondary-700 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <span>Next</span>
                  <FaArrowRight />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    )
  }

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="bg-secondary-800 rounded-3xl p-12 border border-secondary-700 shadow-2xl">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8"
              >
                <FaCheckCircle className="text-5xl text-green-500" />
              </motion.div>

              <h1 className="text-3xl font-bold text-white mb-4">
                Your request has been submitted successfully!
              </h1>
              <p className="text-gray-400 text-lg mb-8">
                Thank you for your interest in joining as a NineSoft agent. Our team will review your request and contact you within 24-48 hours.
              </p>

              <div className="bg-secondary-700/50 rounded-2xl p-6 mb-8">
                <h3 className="text-white font-bold mb-4">Request Summary:</h3>
                <div className="grid grid-cols-2 gap-4 text-left">
                  <div>
                    <span className="text-gray-500 text-sm">Name:</span>
                    <p className="text-white">{selectedRegion === 'inside' ? insideIraqForm.fullName : outsideIraqForm.fullName}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">Email:</span>
                    <p className="text-white">{formData.email}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">Region:</span>
                    <p className="text-white">{selectedRegion === 'inside' ? 'Inside Iraq' : 'Outside Iraq'}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">{selectedRegion === 'inside' ? 'Governorate:' : 'Country:'}</span>
                    <p className="text-white">{selectedRegion === 'inside' ? insideIraqForm.governorate : outsideIraqForm.country}</p>
                  </div>
                </div>
              </div>

              <Link
                href="/"
                className="inline-flex items-center gap-3 btn-primary text-lg"
              >
                <span>Back to Home</span>
                <FaArrowRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary-500/20 border border-primary-500/30 text-primary-400 rounded-full text-sm font-medium mb-6">
            <FaUser className="text-lg" />
            <span>Applicant Information - {selectedRegion === 'inside' ? 'Inside Iraq' : 'Outside Iraq'}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="gradient-text">NineSoft</span> Agency Request
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Please fill in all fields
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-secondary-800 rounded-3xl p-8 md:p-10 border border-secondary-700 shadow-2xl">
            
            {selectedRegion === 'inside' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                    <FaUser className="text-xl text-primary-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Applicant Information Inside Iraq</h2>
                    <p className="text-gray-500 text-sm">Please fill in all fields</p>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={insideIraqForm.fullName}
                    onChange={(e) => updateInsideIraqForm('fullName', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.fullName ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={insideIraqForm.phone}
                    onChange={(e) => updateInsideIraqForm('phone', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.phone ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="07xx xxx xxxx"
                    dir="ltr"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Governorate <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={insideIraqForm.governorate}
                    onChange={(e) => updateInsideIraqForm('governorate', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.governorate ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                  >
                    <option value="">Select Governorate</option>
                    {iraqiGovernorates.map((gov) => (
                      <option key={gov} value={gov}>{gov}</option>
                    ))}
                  </select>
                  {errors.governorate && <p className="text-red-500 text-sm mt-1">{errors.governorate}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    District <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={insideIraqForm.district}
                    onChange={(e) => updateInsideIraqForm('district', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.district ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="Enter district name"
                  />
                  {errors.district && <p className="text-red-500 text-sm mt-1">{errors.district}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={insideIraqForm.address}
                    onChange={(e) => updateInsideIraqForm('address', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.address ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="Neighborhood, street, nearest landmark"
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    CV / Resume <span className="text-red-500">*</span>
                  </label>
                  <p className="text-gray-500 text-sm mb-3">
                    You can upload one compatible file: PDF or document. Maximum file size: 10 MB
                  </p>
                  
                  {insideIraqForm.cvFileName ? (
                    <div className="flex items-center gap-3 p-4 bg-secondary-700 rounded-xl border border-secondary-600">
                      {insideIraqForm.cvFileName.endsWith('.pdf') ? (
                        <FaFilePdf className="text-2xl text-red-500" />
                      ) : (
                        <FaFileWord className="text-2xl text-blue-500" />
                      )}
                      <span className="text-white flex-1">{insideIraqForm.cvFileName}</span>
                      <button
                        type="button"
                        onClick={() => removeFile('inside')}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ) : (
                    <label className={`flex flex-col items-center justify-center p-8 border-2 border-dashed ${errors.cvFile ? 'border-red-500' : 'border-secondary-600'} rounded-xl cursor-pointer hover:border-primary-500 hover:bg-secondary-700/50 transition-all`}>
                      <FaUpload className="text-3xl text-gray-500 mb-3" />
                      <span className="text-gray-400 text-center">Click to upload file or drag and drop here</span>
                      <span className="text-gray-500 text-sm mt-1">PDF, DOC, DOCX (max 10MB)</span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={(e) => handleFileChange(e, 'inside')}
                        className="hidden"
                      />
                    </label>
                  )}
                  {errors.cvFile && <p className="text-red-500 text-sm mt-1">{errors.cvFile}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Notes</label>
                  <textarea
                    value={insideIraqForm.notes}
                    onChange={(e) => updateInsideIraqForm('notes', e.target.value)}
                    rows={4}
                    className="w-full bg-secondary-700 border border-secondary-600 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                    placeholder="Any additional notes you would like to share..."
                  />
                </div>
              </div>
            )}

            {selectedRegion === 'outside' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                    <FaGlobe className="text-xl text-primary-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Applicant Information Outside Iraq</h2>
                    <p className="text-gray-500 text-sm">Please fill in all fields</p>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Please select applicant&apos;s country <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={outsideIraqForm.country}
                    onChange={(e) => updateOutsideIraqForm('country', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.country ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                  >
                    <option value="">Select Country</option>
                    {countries.map((country) => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                  {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={outsideIraqForm.fullName}
                    onChange={(e) => updateOutsideIraqForm('fullName', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.fullName ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Office or Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={outsideIraqForm.companyName}
                    onChange={(e) => updateOutsideIraqForm('companyName', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.companyName ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="Enter office or company name"
                  />
                  {errors.companyName && <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Phone Number with Country Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={outsideIraqForm.phone}
                    onChange={(e) => updateOutsideIraqForm('phone', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.phone ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="+xxx xxx xxx xxxx"
                    dir="ltr"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Detailed Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={outsideIraqForm.address}
                    onChange={(e) => updateOutsideIraqForm('address', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.address ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="City, neighborhood, street, building number"
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    CV / Resume <span className="text-red-500">*</span>
                  </label>
                  <p className="text-gray-500 text-sm mb-3">
                    You can upload one compatible file: PDF or document. Maximum file size: 10 MB
                  </p>
                  
                  {outsideIraqForm.cvFileName ? (
                    <div className="flex items-center gap-3 p-4 bg-secondary-700 rounded-xl border border-secondary-600">
                      {outsideIraqForm.cvFileName.endsWith('.pdf') ? (
                        <FaFilePdf className="text-2xl text-red-500" />
                      ) : (
                        <FaFileWord className="text-2xl text-blue-500" />
                      )}
                      <span className="text-white flex-1">{outsideIraqForm.cvFileName}</span>
                      <button
                        type="button"
                        onClick={() => removeFile('outside')}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ) : (
                    <label className={`flex flex-col items-center justify-center p-8 border-2 border-dashed ${errors.cvFile ? 'border-red-500' : 'border-secondary-600'} rounded-xl cursor-pointer hover:border-primary-500 hover:bg-secondary-700/50 transition-all`}>
                      <FaUpload className="text-3xl text-gray-500 mb-3" />
                      <span className="text-gray-400 text-center">Click to upload file or drag and drop here</span>
                      <span className="text-gray-500 text-sm mt-1">PDF, DOC, DOCX (max 10MB)</span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={(e) => handleFileChange(e, 'outside')}
                        className="hidden"
                      />
                    </label>
                  )}
                  {errors.cvFile && <p className="text-red-500 text-sm mt-1">{errors.cvFile}</p>}
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">Notes</label>
                  <textarea
                    value={outsideIraqForm.notes}
                    onChange={(e) => updateOutsideIraqForm('notes', e.target.value)}
                    rows={4}
                    className="w-full bg-secondary-700 border border-secondary-600 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                    placeholder="Any additional notes you would like to share..."
                  />
                </div>
              </div>
            )}

            <div className="flex justify-between items-center pt-8 mt-8 border-t border-secondary-700">
              <button
                onClick={() => setShowForm(false)}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                <FaArrowLeft />
                <span>Previous</span>
              </button>

              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-3 py-4 px-8 btn-primary disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <FaCheckCircle />
                    <span>Submit Request</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 bg-primary-500/10 border border-primary-500/30 rounded-2xl p-6"
          >
            <h3 className="text-primary-400 font-bold mb-3 flex items-center gap-2">
              <HiSparkles />
              Benefits of Joining as an Agent
            </h3>
            <ul className="grid md:grid-cols-2 gap-3 text-gray-400">
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>Special prices for agents</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>Specialized technical support</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>Free product training</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>Ready marketing materials</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>Generous commissions</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>Geographic area protection</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </main>
  )
}
