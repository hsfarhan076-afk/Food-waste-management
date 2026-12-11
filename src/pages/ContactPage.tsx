import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { validateContactForm } from '../utils/foodLogic';

export function ContactPage() {
  const { submitContactMessage, currentUser } = useApp();

  const [name, setName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm({ name, email, subject, message });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    submitContactMessage({ name, email, subject, message });
    setErrors({});
    setSubmitted(true);
    setSubject('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl pb-8 border-b border-[#E2EBE5]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2E1D] tracking-tight">Contact Us</h1>
        <p className="mt-2 text-sm sm:text-base text-[#445C4E]">
          Have questions about inventory setup, community pantry partnerships, or food donation
          coordination? Send our team a message.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form */}
        <section className="lg:col-span-7 bg-white rounded-xl border border-[#E2EBE5] p-6 sm:p-8">
          {submitted && (
            <div
              role="status"
              className="mb-6 p-4 rounded-xl bg-[#EFF6F1] border border-[#B8D9C3] flex items-start gap-3 text-sm text-[#0F2E1D]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold">Message received</p>
                <p className="mt-0.5 text-xs text-[#445C4E]">
                  Thank you for reaching out. Our sustainability support team will reply to your
                  email within one business day.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                  Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Subject <span className="text-red-600">*</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Community pantry partnership or support request"
                aria-invalid={Boolean(errors.subject)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white"
              />
              {errors.subject && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0F2E1D] mb-1.5">
                Message <span className="text-red-600">*</span>
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share how we can help your household, store, or food charity..."
                aria-invalid={Boolean(errors.message)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7FAF8] border border-[#CFE0D5] rounded-lg focus:outline-none focus:border-[#15803D] focus:bg-white resize-y"
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Submit</span>
            </button>
          </form>
        </section>

        {/* Contact Info */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-xl border border-[#E2EBE5] p-6 space-y-5">
            <h2 className="text-lg font-bold text-[#0F2E1D]">Direct Support</h2>

            <div className="flex items-start gap-3.5">
              <span className="w-9 h-9 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#0F2E1D]">Email</p>
                <p className="text-sm text-[#445C4E]">support@freshguard.org</p>
                <p className="text-xs text-[#6B8275] mt-0.5">
                  General support and pantry onboarding
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="w-9 h-9 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#0F2E1D]">Community Hub Office</p>
                <p className="text-sm text-[#445C4E]">412 Elm Avenue, Suite 200, Portland, OR</p>
                <p className="text-xs text-[#6B8275] mt-0.5">
                  Regional surplus coordination center
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="w-9 h-9 rounded-lg bg-[#EFF6F1] text-[#15803D] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#0F2E1D]">Support Hours</p>
                <p className="text-sm text-[#445C4E]">Monday – Friday, 8:30 AM – 6:00 PM</p>
                <p className="text-xs text-[#6B8275] mt-0.5">
                  Urgent donation logistics monitored daily
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
