// src/sections/Contact.tsx

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Phone, Mail, Linkedin, Send, Loader2, CheckCircle, AlertTriangle, ArrowUp, ArrowUpRight } from "lucide-react";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Label } from "../../components/ui/label";
import Section, { Reveal } from "../layout/Section";
import SocialLinks from "../layout/SocialLinks";
import { PROFILE } from "../../data/profile";
import profileImage from "../../assets/profile.jpg";

const contactLinks = [
  { icon: Phone, label: PROFILE.phone, href: "tel:+91798041XXXX" },
  { icon: Mail, label: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/devleenadas/", external: true },
];

const Contact = () => {
  const [formData, setFormData] = useState({ from_name: '', from_email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  // IMPORTANT: Make sure your .env file is set up correctly
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setStatusMessage("EmailJS is not configured. Check environment variables.");
      return;
    }

    setStatus('loading');
    emailjs.send(serviceId, templateId, formData, publicKey)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatus('success');
        setStatusMessage("Your message has been sent successfully!");
        setFormData({ from_name: '', from_email: '', message: '' });
      }, (error) => {
        console.error('FAILED...', error);
        setStatus('error');
        setStatusMessage("Failed to send message. Please try again later.");
      });
  };

  return (
    <Section id="contact" title="Contact" night>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* Left Side: Contact Card */}
        <Reveal>
          <div className="flex items-center gap-4">
            <img
              src={profileImage}
              alt="Devleena"
              width={80}
              height={80}
              loading="lazy"
              className="size-20 rounded-full border-2 border-lime object-cover object-[50%_25%]"
            />
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Devleena Das</h3>
              <p className="text-subtle">Software Engineer</p>
            </div>
          </div>

          <ul className="mt-10 border-t border-line">
            {contactLinks.map(({ icon: Icon, label, href, external }) => (
              <li key={href} className="border-b border-line">
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center gap-4 py-5 text-base font-medium break-all transition-colors hover:text-lime sm:text-xl"
                >
                  <Icon className="size-5 shrink-0 text-brand" aria-hidden />
                  {label}
                  <ArrowUpRight
                    className="ml-auto size-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Right Side: Contact Form */}
        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="space-y-5 rounded-md border border-line bg-surface p-5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="from_name" className="eyebrow">Your Name</Label>
                <Input id="from_name" name="from_name" type="text" autoComplete="name" placeholder="John Doe" required value={formData.from_name} onChange={handleInputChange} className="field h-11" />
              </div>
              <div>
                <Label htmlFor="from_email" className="eyebrow">Your Email</Label>
                <Input id="from_email" name="from_email" type="email" autoComplete="email" placeholder="john.doe@example.com" required value={formData.from_email} onChange={handleInputChange} className="field h-11" />
              </div>
            </div>
            <div>
              <Label htmlFor="message" className="eyebrow">Your Message</Label>
              <Textarea id="message" name="message" placeholder="Your feedback or message..." required rows={6} value={formData.message} onChange={handleInputChange} className="field min-h-40" />
            </div>
            <div className="flex flex-col items-start gap-4">
              <button type="submit" disabled={status === 'loading'} className="btn btn-accent w-full sm:w-auto">
                {status === 'loading' ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="size-4" aria-hidden />
                  </>
                )}
              </button>
              <div role="status">
                {status !== 'idle' && status !== 'loading' && (
                  <p className={`flex items-center gap-2 text-sm ${status === 'success' ? 'text-lime' : 'text-[#ff9d8a]'}`}>
                    {status === 'success' && <CheckCircle size={16} />}
                    {status === 'error' && <AlertTriangle size={16} />}
                    <span>{statusMessage}</span>
                  </p>
                )}
              </div>
            </div>
          </form>
        </Reveal>
      </div>

      <footer className="mt-20 pb-16 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <SocialLinks />
        <a href="#home" aria-label="Back to top" className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-line transition-colors hover:border-lime hover:text-lime">
          <ArrowUp className="size-4" aria-hidden />
        </a>
      </footer>
    </Section>
  );
};

export default Contact;
