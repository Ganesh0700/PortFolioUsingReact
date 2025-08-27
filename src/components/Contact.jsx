import React, { useRef, useState } from 'react';
import Section from './Section';
import Container from './Container';
import SectionTitle from './SectionTitle';
import emailjs from 'emailjs-com';
import { FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();

    setStatus('sending');

    // Replace with your actual Email.js Service ID, Template ID, and Public Key
    const serviceId = 'service_k5qspxm';
    const templateId = 'template_5n0zzg2';
    const publicKey = 'AKXwEFwJxNexu6lGv';

    emailjs.sendForm(serviceId, templateId, form.current, publicKey)
      .then((result) => {
        console.log('Email sent successfully!', result.text);
        setStatus('success');
        form.current.reset();
      }, (error) => {
        console.error('Failed to send email:', error.text);
        setStatus('error');
      });
  };

  return (
    <Section id="contact">
      <Container>
        <SectionTitle 
          title="Contact" 
          description="Feel free to get in touch with me for collaborations or opportunities." 
        />
        <div className="max-w-xl mx-auto bg-surface-light dark:bg-surface-dark rounded-lg shadow-md p-8">
          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            <div>
              <label htmlFor="user_name" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark mb-1">Name</label>
              <input 
                type="text" 
                id="user_name" 
                name="user_name" 
                required 
                className="w-full px-4 py-2 border rounded-md bg-transparent text-secondary-light dark:text-secondary-dark border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-light focus:dark:ring-primary-dark"
              />
            </div>
            <div>
              <label htmlFor="user_email" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark mb-1">Email</label>
              <input 
                type="email" 
                id="user_email" 
                name="user_email" 
                required 
                className="w-full px-4 py-2 border rounded-md bg-transparent text-secondary-light dark:text-secondary-dark border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-light focus:dark:ring-primary-dark"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-secondary-light dark:text-secondary-dark mb-1">Message</label>
              <textarea 
                id="message" 
                name="message" 
                rows="4" 
                required 
                className="w-full px-4 py-2 border rounded-md bg-transparent text-secondary-light dark:text-secondary-dark border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-light focus:dark:ring-primary-dark"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full flex justify-center items-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary-light dark:bg-primary-dark hover:opacity-90 transition-opacity"
            >
              Send Message <FaPaperPlane />
            </button>
          </form>
          {status === 'sending' && <p className="mt-4 text-center text-primary-light dark:text-primary-dark">Sending...</p>}
          {status === 'success' && <p className="mt-4 text-center text-green-500">Message sent successfully!</p>}
          {status === 'error' && <p className="mt-4 text-center text-red-500">Failed to send message. Please try again.</p>}
        </div>
      </Container>
    </Section>
  );
};

export default Contact;