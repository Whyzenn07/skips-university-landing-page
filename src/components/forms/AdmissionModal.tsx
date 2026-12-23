'use client'

import { useState, useEffect } from 'react'
import { courseOptions } from '@/lib/constants'

interface AdmissionModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AdmissionModal({ isOpen, onClose }: AdmissionModalProps) {
  const [selectedCourse, setSelectedCourse] = useState('5') // B. Tech (CS) default
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    city: '',
    authorize: true,
  })

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      onClose()
      setFormData({ name: '', mobile: '', email: '', city: '', authorize: true })
    }, 2500)
  }

  if (!isOpen) return null

  return (
    <div
      id="contact-modal"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="relative bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden z-10 my-8 animate-fade-in-up border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-[#f8fafc]">
          <h3 id="modal-title" className="text-lg font-bold text-[#004d6d]">
            Please Enter Your Details Below
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Form Body */}
        {isSubmitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
              ✓
            </div>
            <h4 className="text-xl font-bold text-gray-900">Application Submitted!</h4>
            <p className="text-sm text-gray-600">
              Thank you for showing interest in SKIPS University. Our admissions counselor will connect with you shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  name="landing_name"
                  placeholder="Full Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full h-12 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-[#004d6d] focus:ring-2 focus:ring-[#004d6d]/10 transition-all placeholder:text-gray-400"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="landing_mobile"
                  placeholder="Mobile (10 digits)"
                  required
                  maxLength={10}
                  pattern="[0-9]{10}"
                  title="Mobile number must be exactly 10 digits."
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full h-12 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-[#004d6d] focus:ring-2 focus:ring-[#004d6d]/10 transition-all placeholder:text-gray-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  type="email"
                  name="landing_email"
                  placeholder="Email Address"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full h-12 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-[#004d6d] focus:ring-2 focus:ring-[#004d6d]/10 transition-all placeholder:text-gray-400"
                />
              </div>
              <div>
                <input
                  type="text"
                  name="landing_city"
                  placeholder="City"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full h-12 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-[#004d6d] focus:ring-2 focus:ring-[#004d6d]/10 transition-all placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Course Selector */}
            <div className="pt-2">
              <p className="text-xs font-bold text-gray-500 mb-2.5 uppercase tracking-wider">
                SELECT COURSE INTEREST:
              </p>
              <div className="flex flex-wrap gap-2">
                {courseOptions.map((course) => {
                  const isSelected = selectedCourse === course.id
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => setSelectedCourse(course.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                        isSelected
                          ? 'bg-[#7faf81] text-white shadow-sm ring-2 ring-[#7faf81]/30'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                      }`}
                    >
                      {course.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* DND Disclaimer */}
            <div className="pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  name="authorize"
                  required
                  checked={formData.authorize}
                  onChange={(e) => setFormData({ ...formData, authorize: e.target.checked })}
                  className="mt-1 h-4 w-4 rounded text-[#004d6d] focus:ring-[#004d6d] accent-[#004d6d]"
                />
                <span className="text-xs text-gray-500 leading-snug">
                  I authorize SKIPS representative to contact me. This will override registry on DND/NDNC*
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-3 text-center">
              <button
                type="submit"
                className="w-full sm:w-auto px-10 py-3.5 bg-[#7faf81] hover:bg-[#6b9970] text-white font-bold text-sm tracking-wide rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
              >
                SEND REQUEST
              </button>
            </div>
          </form>
        )}

        {/* Footer */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 bg-white border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
