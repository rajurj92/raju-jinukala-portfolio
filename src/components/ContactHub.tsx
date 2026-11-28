import React, { useState } from 'react';
import { CheckCircle2, Copy, ExternalLink, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactHubProps {
  onCopy: (text: string, message: string) => void;
  onNotify: (message: string) => void;
}

export const ContactHub: React.FC<ContactHubProps> = ({ onCopy, onNotify }) => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageBody.trim()) {
      return;
    }
    setSubmittedData({
      name: senderName.trim(),
      email: senderEmail.trim(),
      message: messageBody.trim(),
    });
    onNotify('Inquiry prepared! You can also send directly via email.');
  };

  const handleReset = () => {
    setSubmittedData(null);
    setSenderName('');
    setSenderEmail('');
    setMessageBody('');
  };

  const mailtoLink = submittedData
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        `UI Role Inquiry from ${submittedData.name}`
      )}&body=${encodeURIComponent(
        `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`
      )}`
    : `mailto:${PROFILE.email}`;

  return (
    <section
      id="contact"
      className="w-full py-16 border-t-2 border-black dark:border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col gap-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-2.5 py-1 rounded bg-[#caf300] text-black font-mono text-xs font-black uppercase tracking-wider border border-black brutal-shadow">
            06 · Connect
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f1026] dark:text-white tracking-tight">
            Get In Touch &amp; Hire Raju
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Channels */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-4 rounded-xl bg-white dark:bg-[#141524] border-2 border-black dark:border-white/15 brutal-shadow flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="font-mono text-[11px] uppercase font-bold text-[#4a4768] dark:text-white/55">
                  Direct Email
                </span>
                <p className="font-display font-bold text-[#0f1026] dark:text-white text-base truncate">
                  {PROFILE.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.email, 'Email copied!')}
                aria-label="Copy email address"
                className="p-2.5 rounded-lg bg-[#caf300] text-black border border-black font-bold hover:brightness-95 transition-all cursor-pointer shrink-0"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#141524] border-2 border-black dark:border-white/15 brutal-shadow flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="font-mono text-[11px] uppercase font-bold text-[#4a4768] dark:text-white/55">
                  Phone &amp; WhatsApp
                </span>
                <p className="font-display font-bold text-[#0f1026] dark:text-white text-base tabular-nums">
                  {PROFILE.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCopy(PROFILE.phone, 'Phone number copied!')}
                aria-label="Copy phone number"
                className="p-2.5 rounded-lg bg-[#00f0ff] text-black border border-black font-bold hover:brightness-95 transition-all cursor-pointer shrink-0"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-[#141524] border-2 border-black dark:border-white/15 brutal-shadow flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="font-mono text-[11px] uppercase font-bold text-[#4a4768] dark:text-white/55">
                  LinkedIn Profile
                </span>
                <p className="font-display font-bold text-[#0f1026] dark:text-white text-sm truncate">
                  {PROFILE.linkedinDisplay}
                </p>
              </div>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LinkedIn Profile"
                className="p-2.5 rounded-lg bg-[#ff4a8d] text-white border border-black font-bold hover:brightness-95 transition-all shrink-0"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141524] border-2 border-black dark:border-white/20 brutal-shadow flex flex-col gap-4">
            <h3 className="font-display font-extrabold text-xl text-[#0f1026] dark:text-white">
              Send a Quick Message
            </h3>

            {submittedData ? (
              <div className="p-5 rounded-xl bg-[#f5f2fc] dark:bg-[#0e0f17] border-2 border-black dark:border-[#caf300] space-y-4">
                <div className="flex items-center gap-2 text-[#4d5e00] dark:text-[#caf300] font-mono text-sm font-bold">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Message Draft Ready for {PROFILE.name}</span>
                </div>
                <div className="text-sm font-sans text-[#272842] dark:text-white/85 space-y-1">
                  <p>
                    <strong>From:</strong> {submittedData.name} ({submittedData.email})
                  </p>
                  <p className="whitespace-pre-wrap pt-1">{submittedData.message}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoLink}
                    className="brutal-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#caf300] text-black font-display font-bold text-xs uppercase border-2 border-black brutal-shadow"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#181926] text-[#0f1026] dark:text-white font-mono text-xs font-bold border-2 border-black dark:border-white/20 cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your Name and Company
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your Name & Company"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#faf7ff] dark:bg-black border-2 border-black dark:border-white/20 text-[#0f1026] dark:text-white font-sans text-sm focus:border-[#caf300] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Your Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="Your Email Address"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#faf7ff] dark:bg-black border-2 border-black dark:border-white/20 text-[#0f1026] dark:text-white font-sans text-sm focus:border-[#caf300] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={3}
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Discussing UI roles at..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#faf7ff] dark:bg-black border-2 border-black dark:border-white/20 text-[#0f1026] dark:text-white font-sans text-sm focus:border-[#caf300] focus:outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="brutal-btn self-start inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-[#caf300] text-black font-display font-bold text-sm uppercase border-2 border-black brutal-shadow cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
