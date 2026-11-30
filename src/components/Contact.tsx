import React, { useState, useEffect } from 'react';
import { Mail, Github, Copy, Check, Send, ExternalLink, Loader2, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO, PORTFOLIO_CONTENT } from '../data/portfolioData';
import { Language } from '../types/portfolio';

interface ContactProps {
  language: Language;
}

export const Contact: React.FC<ContactProps> = ({ language }) => {
  const c = PORTFOLIO_CONTENT[language].contact;
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sendFallbackMode, setSendFallbackMode] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: c.subjects[0],
    message: '',
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      subject: c.subjects[0],
    }));
  }, [language]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const buildMailtoHref = () => {
    return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `${formData.subject} - ${formData.name}`
    )}&body=${encodeURIComponent(
      `${formData.message}\n\nDari / From: ${formData.name} (${formData.email})`
    )}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage(
        language === 'id'
          ? 'Mohon lengkapi nama, email, dan pesan Anda terlebih dahulu.'
          : 'Please complete your name, email, and message first.'
      );
      return;
    }

    setIsSending(true);
    setSendFallbackMode(false);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PERSONAL_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _subject: `[Portofolio] ${formData.subject} — ${trimmedName}`,
          message: trimmedMessage,
          _template: 'table',
        }),
      });

      const result = await response.json().catch(() => null);
      if (response.ok && result && (result.success === 'true' || result.success === true)) {
        setFormSubmitted(true);
        setSendFallbackMode(false);
      } else {
        // Fallback smoothly to direct mailto link confirmation
        setSendFallbackMode(true);
        setFormSubmitted(true);
      }
    } catch {
      // Network or sandbox fallback: provide direct clickable mailto anchor
      setSendFallbackMode(true);
      setFormSubmitted(true);
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setFormSubmitted(false);
    setSendFallbackMode(false);
    setErrorMessage(null);
    setFormData({
      name: '',
      email: '',
      subject: c.subjects[0],
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-white dark:bg-[#080808] border-t border-slate-200/80 dark:border-neutral-900 relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#ff5500]" />
            {c.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {c.heading}
          </h2>
          <p className="mt-4 text-slate-600 dark:text-neutral-300 text-base sm:text-lg">
            {c.subtitle}
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Left Column: Direct Contacts & GitHub Link */}
          <div className="lg:col-span-5 space-y-6">
            {/* Email Card */}
            <div className="bg-[#fafbfc] dark:bg-[#111111] border border-slate-200/90 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 hover:border-orange-300 dark:hover:border-orange-500/50 transition-all shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-[#ff5500] dark:text-orange-400 flex items-center justify-center mb-5">
                <Mail className="w-6 h-6" />
              </div>

              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400 mb-1">
                {c.emailCardTitle}
              </h3>
              <p className="text-lg sm:text-xl font-black text-slate-900 dark:text-white font-mono break-all mb-4">
                {PERSONAL_INFO.email}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="px-5 py-2.5 bg-[#ffa800] hover:bg-[#ff9500] text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  {c.openEmailBtn}
                  <Send className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-4 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 hover:bg-slate-50 dark:hover:bg-neutral-800 text-slate-700 dark:text-neutral-200 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {c.copiedLabel}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{c.copyEmailBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="bg-[#fafbfc] dark:bg-[#111111] border border-slate-200/90 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 hover:border-blue-300 dark:hover:border-blue-500/50 transition-all shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 dark:bg-neutral-800 text-white flex items-center justify-center mb-5">
                <Github className="w-6 h-6" />
              </div>

              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-neutral-400 mb-1">
                {c.githubCardTitle}
              </h3>
              <p className="text-lg sm:text-xl font-black text-slate-900 dark:text-white font-mono mb-4">
                github.com/{PERSONAL_INFO.githubUsername}
              </p>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-neutral-200 text-white dark:text-slate-950 text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs"
              >
                {c.visitGithubBtn}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Status note */}
            <div className="p-6 bg-slate-50 dark:bg-[#111111] border border-slate-200/80 dark:border-neutral-800 rounded-2xl text-xs text-slate-600 dark:text-neutral-400 space-y-2">
              <p className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                {c.statusText}
              </p>
              <p>{c.statusSub}</p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-[#fafbfc] dark:bg-[#111111] border border-slate-200/90 dark:border-neutral-800 rounded-3xl p-8 sm:p-10 shadow-xs">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
              {c.formTitle}
            </h3>
            <p className="text-sm text-slate-500 dark:text-neutral-400 mb-8">{c.formSubtitle}</p>

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  {c.successTitle}
                </h4>
                <p className="text-sm text-slate-600 dark:text-neutral-300 max-w-md mx-auto">
                  {sendFallbackMode
                    ? language === 'id'
                      ? `Pesan Anda siap dikirim ke ${PERSONAL_INFO.email}. Klik tombol di bawah untuk membuka aplikasi email Anda dengan isi pesan terisi otomatis.`
                      : `Your message is ready to send to ${PERSONAL_INFO.email}. Click below to open your email client with the pre-filled message.`
                    : `${c.successDescBefore} ${PERSONAL_INFO.email}.`}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={buildMailtoHref()}
                    className="px-5 py-2.5 bg-[#ffa800] hover:bg-[#ff9500] text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl transition-all inline-flex items-center gap-2 shadow-xs"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {language === 'id' ? 'Kirim via Aplikasi Email' : 'Send via Email App'}
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-200 hover:border-orange-300 rounded-xl cursor-pointer transition-colors"
                  >
                    {c.successAgainBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMessage && (
                  <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-2">
                    {c.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={c.namePlaceholder}
                    className="w-full px-4 py-3 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 text-sm focus:outline-none focus:border-[#ff5500] focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-950 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-2">
                    {c.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={c.emailPlaceholder}
                    className="w-full px-4 py-3 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 text-sm focus:outline-none focus:border-[#ff5500] focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-950 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-2">
                    {c.subjectLabel}
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-900 dark:text-white text-sm focus:outline-none focus:border-[#ff5500] focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-950 transition-all cursor-pointer"
                  >
                    {c.subjects.map((subj) => (
                      <option key={subj} value={subj}>
                        {subj}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-300 mb-2">
                    {c.messageLabel}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={c.messagePlaceholder}
                    className="w-full px-4 py-3 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 text-sm focus:outline-none focus:border-[#ff5500] focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-950 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 bg-[#ffa800] hover:bg-[#ff9500] active:scale-[0.99] disabled:opacity-60 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg shadow-orange-400/20"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {language === 'id' ? 'Mengirim Pesan...' : 'Sending Message...'}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      {c.submitBtn}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
