import React, { useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import { FaPaperPlane } from 'react-icons/fa';
import Section from './Section';
import Container from './Container';
import SectionTitle from './SectionTitle';
import Reveal from './Reveal';

const Contact = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');

  const sendEmail = (event) => {
    event.preventDefault();

    if (!formRef.current) {
      return;
    }

    setStatus('sending');

    const serviceId = 'service_k5qspxm';
    const templateId = 'template_5n0zzg2';
    const publicKey = 'AKXwEFwJxNexu6lGv';

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey).then(
      () => {
        setStatus('success');
        formRef.current.reset();
      },
      () => {
        setStatus('error');
      }
    );
  };

  return (
    <Section id="contact" className="py-20">
      <Container>
        <SectionTitle
          title="Contact"
          description="Let’s discuss your project, internship role, or collaboration idea."
        />

        <Reveal>
          <div className="mx-auto max-w-2xl glass-card rounded-2xl p-6 sm:p-8">
            <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
              <div>
                <label
                  htmlFor="user_name"
                  className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  Name
                </label>
                <input
                  id="user_name"
                  name="user_name"
                  type="text"
                  required
                  className="w-full rounded-lg border border-slate-300/70 dark:border-cyan-300/20 bg-white/70 dark:bg-slate-900/70 px-4 py-3 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-300/30"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="user_email"
                  className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  Email
                </label>
                <input
                  id="user_email"
                  name="user_email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-slate-300/70 dark:border-cyan-300/20 bg-white/70 dark:bg-slate-900/70 px-4 py-3 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-300/30"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  className="w-full rounded-lg border border-slate-300/70 dark:border-cyan-300/20 bg-white/70 dark:bg-slate-900/70 px-4 py-3 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-300/30"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                data-gsap-glow
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-300/50 bg-cyan-300/90 px-6 py-3 font-semibold text-slate-900 transition-all hover:bg-cyan-200 hover:shadow-[0_0_24px_rgba(0,245,255,0.35)]"
              >
                Send Message
                <FaPaperPlane />
              </button>
            </form>

            {status === 'sending' && (
              <p className="mt-4 text-center text-sm text-cyan-700 dark:text-cyan-300">Sending...</p>
            )}
            {status === 'success' && (
              <p className="mt-4 text-center text-sm text-emerald-600 dark:text-emerald-300">
                Message sent successfully.
              </p>
            )}
            {status === 'error' && (
              <p className="mt-4 text-center text-sm text-rose-600 dark:text-rose-300">
                Failed to send message. Please try again.
              </p>
            )}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
};

export default Contact;
