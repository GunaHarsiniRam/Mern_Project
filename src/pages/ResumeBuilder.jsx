import { useState, useEffect } from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { resumeAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'

const ResumeBuilder = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      profileImage: null
    },
    skills: [],
    experience: [],
    education: [],
    accommodations: ''
  })
  const [loading, setLoading] = useState(false)
  const [saveStatus, setSaveStatus] = useState('')
  const { user, isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated && user) {
      loadExistingResume()
      // Pre-fill with user data
      setResumeData(prev => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          name: user.name || '',
          email: user.email || ''
        }
      }))
    }
  }, [isAuthenticated, user])

  const loadExistingResume = async () => {
    try {
      const response = await resumeAPI.getMyResume()
      if (response.data.resume) {
        setResumeData(response.data.resume)
      }
    } catch (error) {
      // No existing resume, that's fine
      console.log('No existing resume found')
    }
  }

  const saveResume = async () => {
    if (!isAuthenticated) {
      setSaveStatus('Please login to save your resume')
      return
    }

    setLoading(true)
    setSaveStatus('Saving...')
    
    try {
      await resumeAPI.createOrUpdateResume(resumeData)
      setSaveStatus('Resume saved successfully!')
      setTimeout(() => setSaveStatus(''), 3000)
    } catch (error) {
      setSaveStatus('Failed to save resume')
      setTimeout(() => setSaveStatus(''), 3000)
    } finally {
      setLoading(false)
    }
  }

  const [newSkill, setNewSkill] = useState('')
  const [newExperience, setNewExperience] = useState({
    title: '',
    company: '',
    duration: '',
    description: ''
  })
  const [newEducation, setNewEducation] = useState({
    degree: '',
    institution: '',
    year: ''
  })

  const steps = [
    'Personal Info',
    'Skills',
    'Experience',
    'Education',
    'Accommodations'
  ]

  const addSkill = () => {
    if (newSkill.trim()) {
      setResumeData({
        ...resumeData,
        skills: [...resumeData.skills, newSkill.trim()]
      })
      setNewSkill('')
    }
  }

  const addExperience = () => {
    if (newExperience.title && newExperience.company) {
      setResumeData({
        ...resumeData,
        experience: [...resumeData.experience, { ...newExperience }]
      })
      setNewExperience({ title: '', company: '', duration: '', description: '' })
    }
  }

  const addEducation = () => {
    if (newEducation.degree && newEducation.institution) {
      setResumeData({
        ...resumeData,
        education: [...resumeData.education, { ...newEducation }]
      })
      setNewEducation({ degree: '', institution: '', year: '' })
    }
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setResumeData({
          ...resumeData,
          personalInfo: {
            ...resumeData.personalInfo,
            profileImage: e.target.result
          }
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const downloadPDF = async () => {
    const element = document.getElementById('resume-preview')
    const canvas = await html2canvas(element)
    const imgData = canvas.toDataURL('image/png')
    
    const pdf = new jsPDF()
    const imgWidth = 210
    const pageHeight = 295
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    let heightLeft = imgHeight
    
    let position = 0
    
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight
    
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
    }
    
    pdf.save('resume.pdf')
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Personal Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={resumeData.personalInfo.name}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, name: e.target.value }
                  })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={resumeData.personalInfo.email}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, email: e.target.value }
                  })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={resumeData.personalInfo.phone}
                  onChange={(e) => setResumeData({
                    ...resumeData,
                    personalInfo: { ...resumeData.personalInfo, phone: e.target.value }
                  })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )
      
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Skills</h2>
            
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add a skill"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button onClick={addSkill} className="btn-primary">
                Add
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {resumeData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {skill}
                  <button
                    onClick={() => setResumeData({
                      ...resumeData,
                      skills: resumeData.skills.filter((_, i) => i !== index)
                    })}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )
      
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Work Experience</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Job Title"
                value={newExperience.title}
                onChange={(e) => setNewExperience({...newExperience, title: e.target.value})}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Company"
                value={newExperience.company}
                onChange={(e) => setNewExperience({...newExperience, company: e.target.value})}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Duration (e.g., 2020-2023)"
                value={newExperience.duration}
                onChange={(e) => setNewExperience({...newExperience, duration: e.target.value})}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <div className="md:col-span-2">
                <textarea
                  placeholder="Job Description"
                  value={newExperience.description}
                  onChange={(e) => setNewExperience({...newExperience, description: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                  rows={3}
                />
              </div>
            </div>
            
            <button onClick={addExperience} className="btn-primary">
              Add Experience
            </button>
            
            <div className="space-y-4">
              {resumeData.experience.map((exp, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{exp.title}</h3>
                      <p className="text-gray-600">{exp.company} • {exp.duration}</p>
                      <p className="text-sm text-gray-700 mt-2">{exp.description}</p>
                    </div>
                    <button
                      onClick={() => setResumeData({
                        ...resumeData,
                        experience: resumeData.experience.filter((_, i) => i !== index)
                      })}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Education</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Degree"
                value={newEducation.degree}
                onChange={(e) => setNewEducation({...newEducation, degree: e.target.value})}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Institution"
                value={newEducation.institution}
                onChange={(e) => setNewEducation({...newEducation, institution: e.target.value})}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Year"
                value={newEducation.year}
                onChange={(e) => setNewEducation({...newEducation, year: e.target.value})}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            <button onClick={addEducation} className="btn-primary">
              Add Education
            </button>
            
            <div className="space-y-4">
              {resumeData.education.map((edu, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{edu.degree}</h3>
                      <p className="text-gray-600">{edu.institution} • {edu.year}</p>
                    </div>
                    <button
                      onClick={() => setResumeData({
                        ...resumeData,
                        education: resumeData.education.filter((_, i) => i !== index)
                      })}
                      className="text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Disability Accommodations</h2>
            <p className="text-gray-600">
              Optional: Describe any workplace accommodations you may need.
            </p>
            
            <textarea
              placeholder="Describe any accommodations you need (optional)"
              value={resumeData.accommodations}
              onChange={(e) => setResumeData({...resumeData, accommodations: e.target.value})}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              rows={4}
            />
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      currentStep > index + 1
                        ? 'bg-green-500 text-white'
                        : currentStep === index + 1
                        ? 'bg-primary text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {currentStep > index + 1 ? '✓' : index + 1}
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-700">
                    {step}
                  </span>
                  {index < steps.length - 1 && (
                    <div className="flex-1 h-0.5 bg-gray-200 mx-4" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form Content */}
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {currentStep < steps.length ? (
              <button
                onClick={() => {
                  setCurrentStep(Math.min(steps.length, currentStep + 1))
                  if (isAuthenticated) saveResume()
                }}
                className="btn-primary"
                disabled={loading}
              >
                {loading ? 'Saving...' : 'Next'}
              </button>
            ) : (
              <div className="flex gap-2">
                {isAuthenticated && (
                  <button 
                    onClick={saveResume} 
                    className="btn-secondary"
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save Resume'}
                  </button>
                )}
                <button onClick={downloadPDF} className="btn-primary">
                  Download PDF
                </button>
              </div>
            )}
          </div>
          
          {saveStatus && (
            <div className={`mt-4 p-3 rounded-lg text-sm ${
              saveStatus.includes('success') ? 'bg-green-50 text-green-700' : 
              saveStatus.includes('Failed') ? 'bg-red-50 text-red-700' : 
              'bg-blue-50 text-blue-700'
            }`}>
              {saveStatus}
            </div>
          )}
          
          {!isAuthenticated && (
            <div className="mt-4 p-3 bg-yellow-50 text-yellow-700 rounded-lg text-sm">
              💡 Login to save your resume and access it from any device!
            </div>
          )}
        </div>

        {/* Preview Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Resume Preview</h2>
          
          <div id="resume-preview" className="bg-white p-8 border border-gray-200 rounded-lg">
            {/* Header */}
            <div className="text-center mb-6">
              {resumeData.personalInfo.profileImage && (
                <img
                  src={resumeData.personalInfo.profileImage}
                  alt="Profile"
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
              )}
              <h1 className="text-2xl font-bold text-gray-900">
                {resumeData.personalInfo.name || 'Your Name'}
              </h1>
              <div className="text-gray-600 space-y-1">
                {resumeData.personalInfo.email && <p>{resumeData.personalInfo.email}</p>}
                {resumeData.personalInfo.phone && <p>{resumeData.personalInfo.phone}</p>}
              </div>
            </div>

            {/* Skills */}
            {resumeData.skills.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-300 pb-1">
                  Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.map((skill, index) => (
                    <span key={index} className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Experience */}
            {resumeData.experience.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-300 pb-1">
                  Experience
                </h2>
                {resumeData.experience.map((exp, index) => (
                  <div key={index} className="mb-4">
                    <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                    <p className="text-gray-600">{exp.company} • {exp.duration}</p>
                    <p className="text-sm text-gray-700 mt-1">{exp.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Education */}
            {resumeData.education.length > 0 && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-300 pb-1">
                  Education
                </h2>
                {resumeData.education.map((edu, index) => (
                  <div key={index} className="mb-2">
                    <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-600">{edu.institution} • {edu.year}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Accommodations */}
            {resumeData.accommodations && (
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-2 border-b border-gray-300 pb-1">
                  Accommodations
                </h2>
                <p className="text-gray-700 text-sm">{resumeData.accommodations}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeBuilder