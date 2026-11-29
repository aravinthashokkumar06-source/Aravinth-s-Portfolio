import { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Copy, 
  Check, 
  Sparkles, 
  Terminal, 
  MessageSquare, 
  AlertCircle 
} from 'lucide-react';
import { LinkedinIcon } from './Icons';
import confetti from 'canvas-confetti';
import { soundFX } from '../utils/sound';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const contactInfo = {
    email: 'aravinthashokkumar06@gmail.com',
    phone: '+91 9361274408',
    linkedin: 'https://linkedin.com/in/a-aravinth-76b9172a4',
    linkedinDisplay: 'linkedin.com/in/a-aravinth-76b9172a4',
    location: 'Madurai, Tamil Nadu, India',
  };

  const quickTemplates = [
    {
      label: '💼 Full-Time Role',
      subject: 'Associate Software Developer Opportunity',
      message: 'Hi Aravinth, we reviewed your portfolio and would like to discuss an opportunity at our organization for an Associate Software Developer / Full Stack role.',
    },
    {
      label: '👋 Interview Invitation',
      subject: 'Interview Invitation // Engineering Team',
      message: 'Hello Aravinth, your MERN stack and engineering credentials look great. We would like to schedule an introductory technical discussion.',
    },
    {
      label: '🚀 Project Collaboration',
      subject: 'Web Application Project Inquiry',
      message: 'Hi Aravinth, I have an upcoming full-stack application and would like to collaborate with you.',
    },
  ];

  const handleApplyTemplate = (tmpl) => {
    soundFX.playClick();
    setFormData((prev) => ({
      ...prev,
      subject: tmpl.subject,
      message: tmpl.message,
    }));
  };

  const handleCopy = (text, field) => {
    soundFX.playClick();
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email';
    }
    if (!formData.message.trim()) errs.message = 'Please provide a message';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    soundFX.playClick();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate sending dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      soundFX.playSuccess();

      // Launch celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#06b6d4', '#3b82f6', '#8b5cf6', '#10b981'],
        });
      } catch {
        // Fallback
      }
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-400 uppercase tracking-widest">
            <Mail className="w-3.5 h-3.5" />
            <span>06 // TRANSMISSION CHANNEL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Let's Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">Something Exceptional</span>
          </h2>
          <p className="max-w-2xl text-slate-400 text-sm sm:text-base">
            Actively open to full-time Associate Software Developer roles, MERN stack positions, and high-impact technology initiatives.
          </p>
        </div>

        {/* Contact Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <div 
              onMouseEnter={() => soundFX.playHover()}
              className="glass-panel-card p-5 rounded-3xl border border-white/10 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Direct Email</div>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors break-all"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(contactInfo.email, 'email')}
                title="Copy Email Address"
                className="clean-btn p-2.5 rounded-xl glass-panel text-slate-400 hover:text-cyan-300 border border-white/10 hover:border-cyan-400 transition-colors cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div 
              onMouseEnter={() => soundFX.playHover()}
              className="glass-panel-card p-5 rounded-3xl border border-white/10 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-400/30 flex items-center justify-center text-blue-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Phone / WhatsApp</div>
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors"
                  >
                    {contactInfo.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(contactInfo.phone, 'phone')}
                title="Copy Phone Number"
                className="clean-btn p-2.5 rounded-xl glass-panel text-slate-400 hover:text-blue-300 border border-white/10 hover:border-blue-400 transition-colors cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundFX.playHover()}
              className="glass-panel-card p-5 rounded-3xl border border-white/10 flex items-center justify-between group block transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-400/30 flex items-center justify-center text-violet-400">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">LinkedIn Profile</div>
                  <div className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                    {contactInfo.linkedinDisplay}
                  </div>
                </div>
              </div>
              <span className="text-xs font-mono text-violet-400 group-hover:translate-x-1 transition-transform">
                Connect →
              </span>
            </a>

            {/* Location Card */}
            <div className="glass-panel-card p-5 rounded-3xl border border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Base Location</div>
                <div className="text-sm font-semibold text-white">
                  {contactInfo.location}
                </div>
                <div className="text-[11px] font-mono text-emerald-400 mt-0.5">
                  ● Open for Relocation & Remote Roles
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Message Form with Quick Templates (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden">
              
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>TRANSMISSION_TERMINAL // DISPATCH</span>
                </div>
                <span className="text-emerald-400">● 100% DIRECT ROUTE</span>
              </div>

              {/* Quick Template Buttons */}
              <div className="mb-5 space-y-2 text-left">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  Quick Message Starters:
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickTemplates.map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => handleApplyTemplate(t)}
                      className="clean-btn px-3 py-1.5 rounded-xl text-xs font-mono bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-300 transition-all cursor-pointer"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.4)]">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Transmission Dispatched Successfully!
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md">
                    Thank you, <span className="text-cyan-300 font-semibold">{formData.name}</span>. Your message has been prepared for dispatch to <span className="text-white font-medium">{contactInfo.email}</span>. Aravinth will respond promptly.
                  </p>
                  <div className="pt-4 flex gap-3">
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="clean-btn px-5 py-2.5 rounded-xl text-xs font-mono font-semibold glass-panel border border-white/20 text-slate-200 hover:text-white cursor-pointer"
                    >
                      [ Send Another Message ]
                    </button>
                    <a
                      href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(formData.subject || 'Opportunity Inquiry')}&body=${encodeURIComponent(formData.message)}`}
                      className="clean-btn px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-md cursor-pointer"
                    >
                      Open in Mail Client
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Recruiter / Hiring Lead"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border text-white text-sm focus:outline-none transition-all placeholder:text-slate-600 ${
                          errors.name ? 'border-rose-500 focus:border-rose-400' : 'border-white/10 focus:border-cyan-400 focus:bg-slate-900'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. recruiter@company.com"
                        className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border text-white text-sm focus:outline-none transition-all placeholder:text-slate-600 ${
                          errors.email ? 'border-rose-500 focus:border-rose-400' : 'border-white/10 focus:border-cyan-400 focus:bg-slate-900'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                      Subject / Role Title
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Associate Software Developer Role / Technical Interview"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400 focus:bg-slate-900 transition-all placeholder:text-slate-600"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your opportunity details, inquiry, or interview schedule..."
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/80 border text-white text-sm focus:outline-none transition-all placeholder:text-slate-600 ${
                        errors.message ? 'border-rose-500 focus:border-rose-400' : 'border-white/10 focus:border-cyan-400 focus:bg-slate-900'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    onMouseEnter={() => soundFX.playHover()}
                    className="clean-btn w-full py-3.5 px-6 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:shadow-lg hover:shadow-cyan-500/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>DISPATCHING TRANSMISSION...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                        <span>DISPATCH MESSAGE TO ARAVINTH</span>
                      </>
                    )}
                  </button>

                  <div className="text-[11px] font-mono text-slate-400 text-center pt-1">
                    Direct Gateway: <span className="text-cyan-400">{contactInfo.email}</span>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
