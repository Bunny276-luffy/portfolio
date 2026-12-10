import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Mail, MapPin, Send, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { EASE_LUXURY, MagneticButton, Reveal } from './motion';
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const { identity } = PORTFOLIO;

  const handleCopy = () => {
    const markCopied = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    };

    const fallbackCopy = () => {
      const textarea = document.createElement('textarea');
      textarea.value = identity.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) markCopied();
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(identity.email).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Info & Direct Copy */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-[0.16em] text-[#10B981]">
                Contact
              </span>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
                Let&apos;s <span className="font-serif-italic font-normal text-[#A1A1AA]">Connect.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                Open to Full Stack Developer and AI/ML Engineering internships. Reach out directly
                via email or connect on GitHub and LinkedIn.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={`mailto:${identity.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#34D399]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#121215] px-5 py-3 font-mono-code text-xs text-[#F4F4F5] transition-colors hover:border-[#10B981]/45"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="check"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.16, ease: EASE_LUXURY }}
                        className="inline-flex text-[#10B981]"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.16, ease: EASE_LUXURY }}
                        className="inline-flex text-[#A1A1AA]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span>{copied ? 'Copied to Clipboard' : identity.email}</span>
                </button>
              </div>
            </div>

            <div className="mt-10 space-y-3 border-t border-white/[0.08] pt-6">
              <a
                href={identity.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#121215]/70 px-4 py-3 text-xs text-[#A1A1AA] transition-colors hover:border-[#10B981]/35 hover:text-[#F4F4F5]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-[#F4F4F5]" />
                  <span>github.com/Bunny276-luffy</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={identity.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#121215]/70 px-4 py-3 text-xs text-[#A1A1AA] transition-colors hover:border-[#10B981]/35 hover:text-[#F4F4F5]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <LinkedInIcon className="h-4 w-4 text-[#F4F4F5]" />
                  <span>linkedin.com/in/yashasvi-beesam-1a067128a</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <div className="flex items-center gap-2.5 px-1 pt-1 text-xs text-[#A1A1AA]">
                <MapPin className="h-3.5 w-3.5 text-[#10B981]" />
                <span>{identity.location}</span>
              </div>
            </div>
          </Reveal>

          {/* Right Form with Animated Focus Borders */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-[#F4F4F5]">Compose a Direct Message</h3>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Opens a pre-filled draft in your email client addressed to {identity.email}.
                </p>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="relative">
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/[0.08] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#A1A1AA]/45 focus:outline-none"
                    />
                    <motion.span
                      aria-hidden="true"
                      animate={{ scaleX: focusedField === 'name' ? 1 : 0 }}
                      transition={{ duration: 0.25, ease: EASE_LUXURY }}
                      className="pointer-events-none absolute inset-x-3 bottom-0 h-[1.5px] origin-center bg-[#10B981]"
                    />
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/[0.08] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#A1A1AA]/45 focus:outline-none"
                    />
                    <motion.span
                      aria-hidden="true"
                      animate={{ scaleX: focusedField === 'email' ? 1 : 0 }}
                      transition={{ duration: 0.25, ease: EASE_LUXURY }}
                      className="pointer-events-none absolute inset-x-3 bottom-0 h-[1.5px] origin-center bg-[#10B981]"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono-code text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Share role details, project scope, or collaboration notes..."
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-[#09090B] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#A1A1AA]/45 focus:outline-none"
                  />
                  <motion.span
                    aria-hidden="true"
                    animate={{ scaleX: focusedField === 'message' ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: EASE_LUXURY }}
                    className="pointer-events-none absolute inset-x-3 bottom-1 h-[1.5px] origin-center bg-[#10B981]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-[#10B981]">
                    {submitted ? 'Email draft opened in your mail client.' : ''}
                  </span>
                  <MagneticButton
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F4F4F5] px-6 py-2.5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#10B981]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Open Mail Draft</span>
                  </MagneticButton>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
