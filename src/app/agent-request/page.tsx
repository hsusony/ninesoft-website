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

// شروط الوكالة
const agentTerms = {
  agentRequirements: [
    'توفير مكتب على الأقل وتضمين اسم وشعار شركة NineSoft في اللوحة الإعلانية لواجهة المكتب وشرط التفرغ للمكتب',
    'الالتزام بخدمات ما بعد البيع مع الزبون والتكفل بالتدريب والدعم الفني والصيانة والتحديثات',
    'التكفل بالدعم الفني لزبائن في منطقته الذين سبق واشتروا البرنامج من الشركة أو وكيل سابق',
    'توفير خط اتصالات مفتوح دائماً لخدمة الزبائن',
    'الترويج في المنطقة المسؤولة عنها عن طريق نشر البروشورات وتوظيف مروج واستخدام منصات التواصل الاجتماعي',
    'تحقيق نسبة المبيعات المطلوبة والمقدرة من الشركة حسب المواسم',
    'الالتزام بالأسعار المقدرة من قبل الشركة لضمان الشفافية مع الزبائن',
    'توقيع العقد مع الوكيل بعد بيع 5 نسخ رئيسية من إحدى برامج الشركة',
    'أن يمتلك الوكيل خبرة في مجال ربط الشبكات الداخلية أو تعيين موظف يمتلك الخبرة',
    'أن يمتلك الوكيل خبرة في الطابعات وتعريف الطابعات الـ IP على الشبكة لمشاركة الطابعة مع عدة حاسبات والطابعات الحرارية التي تثبت في مطابخ المطاعم',
    'أن يمتلك الوكيل خبرة في التعامل مع مشاكل الويندوز لحل المشاكل التي قد تؤدي لفقدان بيانات الزبون',
    'أن يمتلك الوكيل خبرة في التعامل مع برنامج SQL Server وطريقة تنصيبه',
    'أن يبقى مواظباً لتعلم كل ما هو جديد في أنظمة NineSoft المحاسبية',
    'أن يلتزم بشروط العقد الذي سيتم إرساله لاحقاً بعد حصول موافقة الشركة على طلب الوكالة'
  ],
  companyCommitments: [
    'الإعلانات في شبكات التواصل الاجتماعي',
    'توفير الأجهزة المستخدمة مع البرنامج بأرخص الأسعار ومن أفضل المناشئ (الكاشيرات وماسحات الباركود وطابعات الفواتير)',
    'تصاميم البروشورات المطبوعة بيد أمهر المصممين لضمان التميز',
    'تحويل الزبائن الذين ضمن منطقة الوكيل إليه في حال اتصال الزبون مباشرة إلى الشركة',
    'ذكر اسم الوكيل ووسائل الاتصال به في الموقع الرسمي للشركة'
  ]
}

// قائمة المحافظات العراقية
const iraqiGovernorates = [
  'بغداد',
  'البصرة',
  'نينوى',
  'أربيل',
  'النجف',
  'كركوك',
  'السليمانية',
  'ذي قار',
  'بابل',
  'ديالى',
  'الأنبار',
  'كربلاء',
  'واسط',
  'صلاح الدين',
  'القادسية',
  'المثنى',
  'ميسان',
  'دهوك'
]

// قائمة الدول العربية والعالمية
const countries = [
  'السعودية',
  'الإمارات',
  'الكويت',
  'قطر',
  'البحرين',
  'عمان',
  'الأردن',
  'لبنان',
  'سوريا',
  'مصر',
  'ليبيا',
  'تونس',
  'الجزائر',
  'المغرب',
  'السودان',
  'اليمن',
  'تركيا',
  'إيران',
  'باكستان',
  'الهند',
  'ماليزيا',
  'إندونيسيا',
  'المملكة المتحدة',
  'ألمانيا',
  'فرنسا',
  'أمريكا',
  'كندا',
  'أستراليا',
  'أخرى'
]

// بيانات فورم داخل العراق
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

// بيانات فورم خارج العراق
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
  // معلومات شخصية
  fullName: string
  email: string
  phone: string
  whatsapp: string
  
  // معلومات العمل
  companyName: string
  jobTitle: string
  country: string
  city: string
  address: string
  
  // معلومات الوكالة
  businessType: string
  currentBusiness: string
  experienceYears: string
  teamSize: string
  targetMarket: string
  
  // معلومات إضافية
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
      newErrors.email = 'البريد الإلكتروني مطلوب'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'بريد إلكتروني غير صالح'
    }
    
    setErrors(newErrors)
    
    if (agreedToTerms && Object.keys(newErrors).length === 0) {
      setShowRegionSelect(true)
    }
  }

  const handleRegionContinue = () => {
    if (selectedRegion) {
      if (selectedRegion === 'inside') {
        updateFormData('country', 'العراق')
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
      // التحقق من نوع الملف
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, cvFile: 'يجب أن يكون الملف PDF أو Word فقط' }))
        return
      }
      // التحقق من حجم الملف (10MB)
      if (file.size > 10 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, cvFile: 'حجم الملف يجب أن لا يتجاوز 10 ميجابايت' }))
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
    
    if (!insideIraqForm.fullName.trim()) newErrors.fullName = 'الاسم الثلاثي مطلوب'
    if (!insideIraqForm.phone.trim()) newErrors.phone = 'رقم الهاتف مطلوب'
    if (!insideIraqForm.governorate) newErrors.governorate = 'المحافظة مطلوبة'
    if (!insideIraqForm.district.trim()) newErrors.district = 'القضاء مطلوب'
    if (!insideIraqForm.address.trim()) newErrors.address = 'العنوان مطلوب'
    if (!insideIraqForm.cvFile) newErrors.cvFile = 'السيرة الذاتية مطلوبة'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateOutsideIraqForm = (): boolean => {
    const newErrors: Record<string, string> = {}
    
    if (!outsideIraqForm.country) newErrors.country = 'الدولة مطلوبة'
    if (!outsideIraqForm.fullName.trim()) newErrors.fullName = 'الاسم الثلاثي مطلوب'
    if (!outsideIraqForm.companyName.trim()) newErrors.companyName = 'اسم المكتب او الشركة مطلوب'
    if (!outsideIraqForm.phone.trim()) newErrors.phone = 'رقم الهاتف مطلوب'
    if (!outsideIraqForm.address.trim()) newErrors.address = 'العنوان التفصيلي مطلوب'
    if (!outsideIraqForm.cvFile) newErrors.cvFile = 'السيرة الذاتية مطلوبة'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<FormData> = {}

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'الاسم مطلوب'
      if (!formData.email.trim()) newErrors.email = 'البريد الإلكتروني مطلوب'
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'بريد إلكتروني غير صالح'
      if (!formData.phone.trim()) newErrors.phone = 'رقم الهاتف مطلوب'
    }

    if (step === 2) {
      if (!formData.country.trim()) newErrors.country = 'الدولة مطلوبة'
      if (!formData.city.trim()) newErrors.city = 'المدينة مطلوبة'
    }

    if (step === 3) {
      if (!formData.businessType) newErrors.businessType = 'نوع العمل مطلوب'
      if (!formData.experienceYears) newErrors.experienceYears = 'سنوات الخبرة مطلوبة'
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
    // التحقق حسب المنطقة المختارة
    if (selectedRegion === 'inside') {
      if (!validateInsideIraqForm()) return
    } else if (selectedRegion === 'outside') {
      if (!validateOutsideIraqForm()) return
    }

    setIsSubmitting(true)

    try {
      // إعداد البيانات للإرسال إلى API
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

      // إرسال الطلب إلى API
      await AgentRequestsAPI.create(requestData)

      setIsSubmitting(false)
      setIsSubmitted(true)
    } catch (error) {
      console.error('Error submitting agent request:', error)
      setIsSubmitting(false)
      alert('حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.')
    }
  }

  // صفحة الشروط والأحكام
  if (!showRegionSelect && !showForm && !isSubmitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary-500/20 border border-primary-500/30 text-primary-400 rounded-full text-sm font-medium mb-6">
              <FaFileContract className="text-lg" />
              <span>شروط وأحكام الوكالة</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              طلب وكالة <span className="gradient-text">NineSoft</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              يرجى قراءة الشروط والأحكام بعناية قبل تقديم طلب الوكالة
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-secondary-800 rounded-3xl p-8 md:p-10 border border-secondary-700 shadow-2xl">
              
              {/* حقل البريد الإلكتروني أولاً */}
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                    <FaEnvelope className="text-xl text-primary-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">البريد الإلكتروني</h2>
                    <p className="text-gray-500 text-sm">سيتم استخدامه للتواصل معك</p>
                  </div>
                </div>

                <div className="bg-secondary-700/50 rounded-2xl p-6">
                  <label className="block text-gray-400 mb-2">
                    عنوان البريد الإلكتروني <span className="text-red-500">*</span>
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

              {/* الشروط المطلوبة من الوكيل */}
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
                    <FaExclamationTriangle className="text-xl text-red-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">الشروط المطلوبة من الوكيل للحصول على وكالة شركة NineSoft</h2>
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

              {/* تعهدات الشركة */}
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                    <FaHandshake className="text-xl text-green-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">تتكفل الشركة بما يلي:</h2>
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

              {/* سؤال الموافقة */}
              <div className="bg-primary-500/10 border border-primary-500/30 rounded-2xl p-6 mb-8">
                <h3 className="text-lg font-bold text-white mb-4">هل توافق على الشروط أعلاه؟ <span className="text-red-500">*</span></h3>
                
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
                    <span className="text-white font-medium">أوافق على الشروط أعلاه</span>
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
                    <span className="text-gray-400">لا أوافق</span>
                  </label>
                </div>
              </div>

              {/* زر المتابعة */}
              <div className="flex justify-between items-center">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <FaArrowRight />
                  <span>العودة للرئيسية</span>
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
                  <span>التالي</span>
                  <FaArrowLeft />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    )
  }

  // صفحة اختيار المنطقة
  if (showRegionSelect && !showForm && !isSubmitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary-500/20 border border-primary-500/30 text-primary-400 rounded-full text-sm font-medium mb-6">
              <FaMapMarkerAlt className="text-lg" />
              <span>معلومات المتقدم</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              طلب وكالة <span className="gradient-text">NineSoft</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              الرجاء ملئ الاستمارة التالية
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-secondary-800 rounded-3xl p-8 md:p-10 border border-secondary-700 shadow-2xl">
              
              {/* اختيار المنطقة */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                    <FaGlobe className="text-xl text-primary-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">حدد منطقتك <span className="text-red-500">*</span></h2>
                    <p className="text-gray-500 text-sm">اختر موقعك الجغرافي</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {/* داخل العراق */}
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
                        {/* شكل مبسط للعراق */}
                        <path
                          d="M30,20 L70,20 L80,40 L75,60 L60,80 L40,80 L25,60 L20,40 Z"
                          fill={selectedRegion === 'inside' ? '#fff' : '#9ca3af'}
                        />
                      </svg>
                    </div>
                    <h3 className={`text-lg font-bold mb-2 ${
                      selectedRegion === 'inside' ? 'text-primary-400' : 'text-white'
                    }`}>
                      داخل العراق
                    </h3>
                    <p className="text-gray-500 text-sm">للمتقدمين من داخل العراق</p>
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

                  {/* خارج العراق */}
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
                      خارج العراق
                    </h3>
                    <p className="text-gray-500 text-sm">للمتقدمين من خارج العراق</p>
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

              {/* أزرار التنقل */}
              <div className="flex justify-between items-center pt-6 border-t border-secondary-700">
                <button
                  onClick={() => setShowRegionSelect(false)}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <FaArrowRight />
                  <span>السابق</span>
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
                  <span>التالي</span>
                  <FaArrowLeft />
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
                تم إرسال طلبك بنجاح!
              </h1>
              <p className="text-gray-400 text-lg mb-8">
                شكراً لاهتمامك بالانضمام كوكيل لشركة NineSoft. سيقوم فريقنا بمراجعة طلبك والتواصل معك خلال 24-48 ساعة.
              </p>

              <div className="bg-secondary-700/50 rounded-2xl p-6 mb-8">
                <h3 className="text-white font-bold mb-4">ملخص الطلب:</h3>
                <div className="grid grid-cols-2 gap-4 text-right">
                  <div>
                    <span className="text-gray-500 text-sm">الاسم:</span>
                    <p className="text-white">{selectedRegion === 'inside' ? insideIraqForm.fullName : outsideIraqForm.fullName}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">البريد:</span>
                    <p className="text-white">{formData.email}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">المنطقة:</span>
                    <p className="text-white">{selectedRegion === 'inside' ? 'داخل العراق' : 'خارج العراق'}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-sm">{selectedRegion === 'inside' ? 'المحافظة:' : 'الدولة:'}</span>
                    <p className="text-white">{selectedRegion === 'inside' ? insideIraqForm.governorate : outsideIraqForm.country}</p>
                  </div>
                </div>
              </div>

              <Link
                href="/"
                className="inline-flex items-center gap-3 btn-primary text-lg"
              >
                <span>العودة للرئيسية</span>
                <FaArrowLeft />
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary-500/20 border border-primary-500/30 text-primary-400 rounded-full text-sm font-medium mb-6">
            <FaUser className="text-lg" />
            <span>معلومات المتقدم {selectedRegion === 'inside' ? 'داخل العراق' : 'خارج العراق'}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            طلب وكالة <span className="gradient-text">NineSoft</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            يرجى ملئ كافة الحقول
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-secondary-800 rounded-3xl p-8 md:p-10 border border-secondary-700 shadow-2xl">
            
            {/* فورم داخل العراق */}
            {selectedRegion === 'inside' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                    <FaUser className="text-xl text-primary-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">معلومات المتقدم داخل العراق</h2>
                    <p className="text-gray-500 text-sm">يرجى ملئ كافة الحقول</p>
                  </div>
                </div>

                {/* الاسم الثلاثي */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    الاسم الثلاثي <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={insideIraqForm.fullName}
                    onChange={(e) => updateInsideIraqForm('fullName', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.fullName ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="أدخل اسمك الثلاثي"
                  />
                  {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                </div>

                {/* رقم الهاتف */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    رقم الهاتف <span className="text-red-500">*</span>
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

                {/* المحافظة */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    المحافظة <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={insideIraqForm.governorate}
                    onChange={(e) => updateInsideIraqForm('governorate', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.governorate ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                  >
                    <option value="">اختر المحافظة</option>
                    {iraqiGovernorates.map((gov) => (
                      <option key={gov} value={gov}>{gov}</option>
                    ))}
                  </select>
                  {errors.governorate && <p className="text-red-500 text-sm mt-1">{errors.governorate}</p>}
                </div>

                {/* القضاء */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    القضاء <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={insideIraqForm.district}
                    onChange={(e) => updateInsideIraqForm('district', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.district ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="أدخل اسم القضاء"
                  />
                  {errors.district && <p className="text-red-500 text-sm mt-1">{errors.district}</p>}
                </div>

                {/* العنوان */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    العنوان <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={insideIraqForm.address}
                    onChange={(e) => updateInsideIraqForm('address', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.address ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="الحي، الشارع، أقرب نقطة دالة"
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                {/* السيرة الذاتية */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    السيرة الذاتية <span className="text-red-500">*</span>
                  </label>
                  <p className="text-gray-500 text-sm mb-3">
                    يمكنك تحميل ملف واحد متوافق: PDF أو document. الحد الأقصى لحجم الملف: 10 MB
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
                      <span className="text-gray-400 text-center">اضغط لرفع الملف أو اسحب وأفلت هنا</span>
                      <span className="text-gray-500 text-sm mt-1">PDF, DOC, DOCX (حد أقصى 10MB)</span>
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

                {/* الملاحظات */}
                <div>
                  <label className="block text-gray-400 mb-2">الملاحظات</label>
                  <textarea
                    value={insideIraqForm.notes}
                    onChange={(e) => updateInsideIraqForm('notes', e.target.value)}
                    rows={4}
                    className="w-full bg-secondary-700 border border-secondary-600 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                    placeholder="أي ملاحظات إضافية تود مشاركتها..."
                  />
                </div>
              </div>
            )}

            {/* فورم خارج العراق */}
            {selectedRegion === 'outside' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center">
                    <FaGlobe className="text-xl text-primary-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">معلومات المتقدم خارج العراق</h2>
                    <p className="text-gray-500 text-sm">يرجى ملئ كافة الحقول</p>
                  </div>
                </div>

                {/* الدولة */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    يرجى تحديد بلد مقدم الطلب <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={outsideIraqForm.country}
                    onChange={(e) => updateOutsideIraqForm('country', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.country ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                  >
                    <option value="">اختر الدولة</option>
                    {countries.map((country) => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                  {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
                </div>

                {/* الاسم الثلاثي */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    الاسم الثلاثي <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={outsideIraqForm.fullName}
                    onChange={(e) => updateOutsideIraqForm('fullName', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.fullName ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="أدخل اسمك الثلاثي"
                  />
                  {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                </div>

                {/* اسم المكتب او الشركة */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    اسم المكتب او الشركة <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={outsideIraqForm.companyName}
                    onChange={(e) => updateOutsideIraqForm('companyName', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.companyName ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="أدخل اسم المكتب او الشركة"
                  />
                  {errors.companyName && <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>}
                </div>

                {/* رقم الهاتف مسبوقا بمفتاح البلد */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    رقم الهاتف مسبوقاً بمفتاح البلد <span className="text-red-500">*</span>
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

                {/* العنوان التفصيلي */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    العنوان التفصيلي <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={outsideIraqForm.address}
                    onChange={(e) => updateOutsideIraqForm('address', e.target.value)}
                    className={`w-full bg-secondary-700 border ${errors.address ? 'border-red-500' : 'border-secondary-600'} rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all`}
                    placeholder="المدينة، الحي، الشارع، رقم المبنى"
                  />
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                {/* السيرة الذاتية */}
                <div>
                  <label className="block text-gray-400 mb-2">
                    السيرة الذاتية <span className="text-red-500">*</span>
                  </label>
                  <p className="text-gray-500 text-sm mb-3">
                    يمكنك تحميل ملف واحد متوافق: PDF أو document. الحد الأقصى لحجم الملف: 10 MB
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
                      <span className="text-gray-400 text-center">اضغط لرفع الملف أو اسحب وأفلت هنا</span>
                      <span className="text-gray-500 text-sm mt-1">PDF, DOC, DOCX (حد أقصى 10MB)</span>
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

                {/* الملاحظات */}
                <div>
                  <label className="block text-gray-400 mb-2">الملاحظات</label>
                  <textarea
                    value={outsideIraqForm.notes}
                    onChange={(e) => updateOutsideIraqForm('notes', e.target.value)}
                    rows={4}
                    className="w-full bg-secondary-700 border border-secondary-600 rounded-xl px-4 py-3 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                    placeholder="أي ملاحظات إضافية تود مشاركتها..."
                  />
                </div>
              </div>
            )}

            {/* أزرار التنقل */}
            <div className="flex justify-between items-center pt-8 mt-8 border-t border-secondary-700">
              <button
                onClick={() => setShowForm(false)}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                <FaArrowRight />
                <span>السابق</span>
              </button>

              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-3 py-4 px-8 btn-primary disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>جاري الإرسال...</span>
                  </>
                ) : (
                  <>
                    <FaCheckCircle />
                    <span>إرسال الطلب</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Info Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 bg-primary-500/10 border border-primary-500/30 rounded-2xl p-6"
          >
            <h3 className="text-primary-400 font-bold mb-3 flex items-center gap-2">
              <HiSparkles />
              مميزات الانضمام كوكيل
            </h3>
            <ul className="grid md:grid-cols-2 gap-3 text-gray-400">
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>أسعار خاصة للوكلاء</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>دعم فني متخصص</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>تدريب مجاني على المنتجات</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>مواد تسويقية جاهزة</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>عمولات مجزية</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-primary-500" />
                <span>حماية المنطقة الجغرافية</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </main>
  )
}
