import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  MapPin,
  Phone,
  Send,
  UserCheck,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { useAcademy } from '../context/AcademyContext';
import { useInView } from '../hooks/useInView';
import { saveEnquiryLocally } from '../data/academyData';
import {
  buildEnquiryWhatsAppMessage,
  buildWhatsAppUrl,
  type EnquiryPayload,
} from '../utils/whatsapp';

interface ContactBookingProps {
  preselectedLessonType?: string;
  preselectedSubject?: string;
}

type FormErrors = Partial<Record<keyof EnquiryPayload, string>>;

const INITIAL_FORM: EnquiryPayload = {
  studentName: '',
  parentName: '',
  email: '',
  phone: '',
  gradeLevel: '',
  subject: '',
  lessonType: '',
  message: '',
};

export const ContactBooking: React.FC<ContactBookingProps> = ({
  preselectedLessonType,
  preselectedSubject,
}) => {
  const { content } = useAcademy();
  const contactInfo = content?.contactInfo;
  const gradeLevelOptions = content?.gradeLevelOptions ?? [];
  const subjectSelectionOptions = content?.subjectSelectionOptions ?? [];
  const lessonTypeOptions = content?.lessonTypeOptions ?? [];
  const { ref, isVisible } = useInView();
  const [formData, setFormData] = useState<EnquiryPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<EnquiryPayload | null>(null);

  useEffect(() => {
    if (preselectedLessonType) {
      setFormData((prev) => ({ ...prev, lessonType: preselectedLessonType }));
      setSubmittedData(null);
    }
  }, [preselectedLessonType]);

  useEffect(() => {
    if (preselectedSubject) {
      const matched =
        subjectSelectionOptions.find((opt) =>
          opt.toLowerCase().includes(preselectedSubject.toLowerCase())
        ) || preselectedSubject;
      setFormData((prev) => ({ ...prev, subject: matched }));
      setSubmittedData(null);
    }
  }, [preselectedSubject, subjectSelectionOptions]);

  const validate = (data: EnquiryPayload): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.studentName.trim()) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }
    if (!data.parentName.trim()) {
      nextErrors.parentName = 'Please enter the parent or guardian’s name.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.phone.trim()) {
      nextErrors.phone = 'Please enter a contact phone or WhatsApp number.';
    } else if (data.phone.replace(/\D/g, '').length < 9) {
      nextErrors.phone = 'Please enter a valid phone number (at least 9 digits).';
    }
    if (!data.gradeLevel) {
      nextErrors.gradeLevel = 'Please select the student’s grade or level.';
    }
    if (!data.subject) {
      nextErrors.subject = 'Please select a subject.';
    }
    if (!data.lessonType) {
      nextErrors.lessonType = 'Please choose a preferred lesson type.';
    }
    return nextErrors;
  };

  const handleChange = (
    field: keyof EnquiryPayload,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const saved = saveEnquiryLocally(formData);
    setSubmittedData({
      studentName: saved.studentName,
      parentName: saved.parentName,
      email: saved.email,
      phone: saved.phone,
      gradeLevel: saved.gradeLevel,
      subject: saved.subject,
      lessonType: saved.lessonType,
      message: saved.message,
    });
    setSubmitting(false);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmittedData(null);
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <section
      id="contact"
      className="relative min-h-[75vh] bg-slate-50 pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <div
        ref={ref}
        className={`w-full px-4 transition-all duration-700 sm:px-6 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-blue-700 sm:text-4xl">
            Contact &amp; Lesson Booking
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Speak directly with our Contact Administrator or submit a student enquiry form
            below to reserve your spot or arrange a free consultation.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Details Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-navy-900 p-8 text-white shadow-xl shadow-navy-900/15">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                Direct Academy Desk
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-blue-300">
                Get in Touch Today
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Have questions about Cambridge exam codes, AS practical schedules, CAPS
                lessons, or in-person sessions at 30 Bax Street, Ndabeni? Reach out via
                phone, WhatsApp, or Facebook.
              </p>

              {contactInfo && (
                <>
                  <div className="mt-7 space-y-4">
                    <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-navy-950/60 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-400">
                        <UserCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          {contactInfo.adminRole}
                        </p>
                        <p className="mt-0.5 font-display text-lg font-bold text-white">
                          {contactInfo.adminName}
                        </p>
                      </div>
                    </div>

                    <a
                      href={`tel:${contactInfo.phoneTel}`}
                      className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-navy-950/60 p-4 transition hover:border-cyan-400/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Call Directly (Click to Call)
                        </p>
                        <p className="mt-0.5 font-mono text-lg font-bold text-cyan-300">
                          {contactInfo.phoneDisplay}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-navy-950/60 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-300">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Address &amp; Tuition Delivery
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-slate-200">
                          {contactInfo.address || contactInfo.location}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          In-person (upon arrangement) &amp; Online Worldwide
                        </p>
                      </div>
                    </div>

                    {contactInfo.facebookUrl && (
                      <a
                        href={contactInfo.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-navy-950/60 p-4 transition hover:border-[#1877F2]/60"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1877F2]/20 text-[#60a5fa]">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                            className="h-5 w-5"
                          >
                            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Facebook
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-white">
                            {contactInfo.facebookName || 'Science Gallery Hub'}
                          </p>
                        </div>
                      </a>
                    )}
                  </div>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <a
                      href={buildWhatsAppUrl(
                        contactInfo.whatsappNumber,
                        `Hello ${contactInfo.adminName}, I would like to enquire about Science Gallery Hub tutoring.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-navy-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <a
                      href={`tel:${contactInfo.phoneTel}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-400/45 bg-gold-400/10 px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-gold-300 transition hover:bg-gold-400/20"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call {contactInfo.phoneDisplay}</span>
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right: Student Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-navy-900/5 sm:p-10">
              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-4"
                >
                  <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                    <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-600" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-blue-700">
                        Enquiry Received – Thank You!
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        Your enquiry for{' '}
                        <span className="font-semibold text-navy-900">
                          {submittedData.studentName}
                        </span>{' '}
                        ({submittedData.gradeLevel} • {submittedData.subject}) has been
                        saved in your browser. Click{' '}
                        <span className="font-semibold">Fast-Track via WhatsApp Now</span>{' '}
                        below to send it directly to{' '}
                        {contactInfo?.adminName || 'our team'}, or call{' '}
                        <span className="font-semibold">{contactInfo?.phoneDisplay}</span>.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Enquiry Summary
                    </p>
                    <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-slate-500">Parent / Guardian</dt>
                        <dd className="font-semibold text-navy-900">
                          {submittedData.parentName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Lesson Preference</dt>
                        <dd className="font-semibold text-navy-900">
                          {submittedData.lessonType}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(
                        contactInfo?.whatsappNumber,
                        buildEnquiryWhatsAppMessage(submittedData)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 px-5 py-3.5 text-sm font-bold text-navy-950 shadow-md transition hover:brightness-110"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>Fast-Track via WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-xl border border-slate-300 px-5 py-3.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-100 cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-6">
                    <h3 className="font-display text-2xl font-bold text-blue-700">
                      Student Enquiry Form
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Complete the details below to book a free consultation or enroll.
                    </p>
                  </div>

                  {errorCount > 0 && (
                    <div
                      role="alert"
                      className="mb-6 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>
                        Please review the {errorCount} highlighted field
                        {errorCount > 1 ? 's' : ''} below before submitting.
                      </span>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Student Name */}
                    <div>
                      <label
                        htmlFor="studentName"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Student Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="studentName"
                        name="studentName"
                        type="text"
                        value={formData.studentName}
                        onChange={(e) => handleChange('studentName', e.target.value)}
                        placeholder="e.g. Liam Ndlovu"
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:ring-2 ${
                          errors.studentName
                            ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                            : 'border-slate-300 bg-white focus:border-cyan-500 focus:ring-cyan-200'
                        }`}
                      />
                      {errors.studentName && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.studentName}
                        </p>
                      )}
                    </div>

                    {/* Parent / Guardian Name */}
                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Parent / Guardian Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        value={formData.parentName}
                        onChange={(e) => handleChange('parentName', e.target.value)}
                        placeholder="e.g. Grace Ndlovu"
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:ring-2 ${
                          errors.parentName
                            ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                            : 'border-slate-300 bg-white focus:border-cyan-500 focus:ring-cyan-200'
                        }`}
                      />
                      {errors.parentName && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.parentName}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="parent@example.com"
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:ring-2 ${
                          errors.email
                            ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                            : 'border-slate-300 bg-white focus:border-cyan-500 focus:ring-cyan-200'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Phone / WhatsApp Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="e.g. 082 123 4567"
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:ring-2 ${
                          errors.phone
                            ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                            : 'border-slate-300 bg-white focus:border-cyan-500 focus:ring-cyan-200'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Grade / Level */}
                    <div>
                      <label
                        htmlFor="gradeLevel"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Grade / Level <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="gradeLevel"
                        name="gradeLevel"
                        value={formData.gradeLevel}
                        onChange={(e) => handleChange('gradeLevel', e.target.value)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:ring-2 ${
                          errors.gradeLevel
                            ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                            : 'border-slate-300 bg-white focus:border-cyan-500 focus:ring-cyan-200'
                        }`}
                      >
                        <option value="">Select Grade / Level</option>
                        {gradeLevelOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.gradeLevel && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.gradeLevel}
                        </p>
                      )}
                    </div>

                    {/* Subject Selection */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Subject Selection <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:ring-2 ${
                          errors.subject
                            ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                            : 'border-slate-300 bg-white focus:border-cyan-500 focus:ring-cyan-200'
                        }`}
                      >
                        <option value="">Select Subject</option>
                        {subjectSelectionOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.subject && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Preferred Lesson Type */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="lessonType"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Preferred Lesson Type <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="lessonType"
                        name="lessonType"
                        value={formData.lessonType}
                        onChange={(e) => handleChange('lessonType', e.target.value)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:ring-2 ${
                          errors.lessonType
                            ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                            : 'border-slate-300 bg-white focus:border-cyan-500 focus:ring-cyan-200'
                        }`}
                      >
                        <option value="">Select Lesson Format</option>
                        {lessonTypeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.lessonType && (
                        <p className="mt-1 text-xs font-medium text-rose-600">
                          {errors.lessonType}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="message"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Message / Learning Goals
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        placeholder="Share upcoming exam dates, topics needing extra focus, or preferred days/times..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-navy-900/15 transition hover:bg-cyan-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Submitting...' : 'Submit Student Enquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
