import { useState, type FormEvent } from 'react';
import { Copy, Check, ExternalLink, Mail, MapPin, Clock, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onCopyEmail: () => void;
  copied: boolean;
}

export function ContactSection({ onCopyEmail, copied }: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Software / Full-Stack Opportunity');
  const [message, setMessage] = useState('');
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }

    const body = encodeURIComponent(
      `From: ${senderName.trim()} (${senderEmail.trim()})\n\n${message.trim()}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim() || 'Portfolio Inquiry'
    )}&body=${body}`;

    setSubmittedMailto(mailtoHref);
  };

  return (
    <>
      <section id="contact" className="border-t border-[#1F1F23] py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#10B981]">Contact & Availability</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl">
                Let&apos;s connect
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                {PROFILE.tagline}
              </p>

              <div className="mt-6 space-y-4 border-t border-[#1F1F23] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F4F4F5]">{PROFILE.location}</p>
                    <p className="text-xs text-[#A1A1AA]">MSc IT Student · L.J. University</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#F4F4F5]">{PROFILE.availability}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                      Available for both in-office / on-site, hybrid, and remote opportunities.
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                      Open to: {PROFILE.openRoles.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-[#F4F4F5] break-all">
                      {PROFILE.email}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={onCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#1F1F23] bg-[#121215] px-3 py-1.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#10B981]/60 whitespace-nowrap shrink-0"
                      >
                        {copied ? (
                          <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                        )}
                        <span>{copied ? 'Copied' : 'Copy Email'}</span>
                      </button>

                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#1F1F23] bg-[#121215] px-3 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#2E2E35] hover:text-white whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>

                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#1F1F23] bg-[#121215] px-3 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#2E2E35] hover:text-white whitespace-nowrap shrink-0"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Message Form Column */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-xl border border-[#1F1F23] bg-[#101013] p-6 sm:p-7"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#A1A1AA]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter or Engineer Name"
                      className="mt-1.5 w-full rounded-lg border border-[#1F1F23] bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#52525B] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#A1A1AA]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[#1F1F23] bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#52525B] focus:border-[#10B981] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Topic / Role
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#1F1F23] bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:border-[#10B981] focus:outline-none"
                  >
                    <option value="Software / Full-Stack Opportunity">
                      Software / Full-Stack Opportunity
                    </option>
                    <option value="Backend / MERN Stack Role">Backend / MERN Stack Role</option>
                    <option value="Python / AI & ML Collaboration">
                      Python / AI &amp; ML Collaboration
                    </option>
                    <option value="Internship / Project Inquiry">
                      Internship / Project Inquiry
                    </option>
                  </select>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#A1A1AA]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, project context, or preferred interview window (9:30 AM – 5:30 PM IST)..."
                    className="mt-1.5 w-full rounded-lg border border-[#1F1F23] bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder-[#52525B] focus:border-[#10B981] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="mt-3 text-xs font-medium text-amber-400" role="alert">
                    {errorMsg}
                  </p>
                )}

                {submittedMailto && (
                  <div className="mt-4 flex flex-col gap-2 rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 p-3.5 text-xs text-[#E4E4E7] sm:flex-row sm:items-center sm:justify-between">
                    <span>Draft prepared for {PROFILE.email}.</span>
                    <a
                      href={submittedMailto}
                      className="inline-flex items-center gap-1.5 font-medium text-[#10B981] underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      Open in Email Client
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#71717A]">
                    Direct email: {PROFILE.email}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-4 py-2 text-xs font-semibold text-[#052E16] transition-colors hover:bg-[#34D399] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981]"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prepare Message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1F1F23] bg-[#0A0A0B] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 text-xs text-[#71717A] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-[#D4D4D8]">{PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.availability}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F4F5]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F4F5]"
            >
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[#F4F4F5]">
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
