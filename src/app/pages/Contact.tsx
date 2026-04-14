import { useState } from 'react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Link } from 'react-router-dom';

export function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#0D6E56]/10 to-white py-16">
        <div className="max-w-[1440px] mx-auto px-6 text-center">
          <h1 className="font-display text-5xl mb-4">We're Here to Help</h1>
          <p className="text-lg text-[var(--neutral-mid)] max-w-2xl mx-auto">
            Our pharmacists are available 7 days a week to answer your questions
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 py-16">
        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card hover className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <p className="text-[var(--neutral-mid)] mb-4">(555) 123-4567</p>
            <a href="tel:+15551234567" className="text-[var(--primary)] font-medium hover:underline">
              Call Now
            </a>
          </Card>

          <Card hover className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-[var(--neutral-mid)] mb-4">support@medicareplus.com</p>
            <a href="mailto:support@medicareplus.com" className="text-[var(--primary)] font-medium hover:underline">
              Send Email
            </a>
          </Card>

          <Card hover className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
            <p className="text-[var(--neutral-mid)] mb-4">(555) 123-4567</p>
            <a href="https://wa.me/15551234567" className="text-[var(--primary)] font-medium hover:underline">
              Chat Now
            </a>
          </Card>
        </div>

        {/* Main Content - Two Columns */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-display mb-6">Send Us a Message</h2>
            {formSubmitted ? (
              <Card className="bg-[var(--success)]/10 border-[var(--success)]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--success)] flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Message Sent Successfully!</h3>
                    <p className="text-[var(--neutral-mid)]">
                      Thank you for contacting us. One of our pharmacists will respond to your inquiry within 24 hours.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-4 text-[var(--primary)] font-medium hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              </Card>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="John Doe"
                  required
                />

                <Input
                  label="Email Address"
                  type="email"
                  placeholder="john@example.com"
                  required
                />

                <Input
                  label="Phone Number (Optional)"
                  type="tel"
                  placeholder="(555) 123-4567"
                />

                <div>
                  <label className="block mb-2 text-sm font-medium text-[var(--foreground)]">
                    Subject
                  </label>
                  <select className="w-full px-4 py-3 bg-[var(--input-background)] border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]">
                    <option>General Inquiry</option>
                    <option>Order Help</option>
                    <option>Prescription Question</option>
                    <option>Medical Question</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium text-[var(--foreground)]">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 bg-[var(--input-background)] border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                    placeholder="How can we help you?"
                    required
                  />
                </div>

                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 rounded border-[var(--border)]"
                    required
                  />
                  <span className="text-sm text-[var(--neutral-mid)]">
                    I agree to the{' '}
                    <a href="#" className="text-[var(--primary)] hover:underline">
                      privacy policy
                    </a>{' '}
                    and consent to being contacted regarding my inquiry.
                  </span>
                </label>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Info Panel */}
          <div className="space-y-8">
            <Card>
              <h3 className="text-2xl font-semibold mb-4">Visit Our Pharmacy</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[var(--primary)] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="font-medium mb-1">Address</p>
                    <p className="text-[var(--neutral-mid)]">
                      123 Healthcare Avenue<br />
                      Medical District, NY 10001
                    </p>
                  </div>
                </div>

                <div className="h-48 bg-[var(--grey-2)] rounded-lg flex items-center justify-center">
                  <p className="text-[var(--neutral-mid)]">Map Placeholder</p>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-2xl font-semibold mb-4">Opening Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-[var(--border)]">
                  <span className="font-medium">Monday - Friday</span>
                  <span className="text-[var(--neutral-mid)]">8:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[var(--border)]">
                  <span className="font-medium">Saturday</span>
                  <span className="text-[var(--neutral-mid)]">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[var(--border)]">
                  <span className="font-medium">Sunday</span>
                  <span className="text-[var(--neutral-mid)]">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium">Holidays</span>
                  <span className="text-[var(--neutral-mid)]">Closed</span>
                </div>
              </div>
              <div className="mt-6 p-4 bg-[var(--accent)]/10 border border-[var(--accent)] rounded-lg">
                <p className="font-medium text-[var(--accent)] mb-1">Emergency After Hours</p>
                <p className="text-sm text-[var(--neutral-mid)]">
                  For urgent pharmaceutical needs outside business hours, call our emergency hotline:{' '}
                  <a href="tel:+15559998888" className="font-medium text-[var(--primary)] hover:underline">
                    (555) 999-8888
                  </a>
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* FAQ Teaser */}
        <div className="mt-16 bg-[var(--grey-1)] rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-display mb-4">Have a quick question?</h3>
          <p className="text-lg text-[var(--neutral-mid)] mb-6">
            Check our FAQ for instant answers to common questions
          </p>
          <Link to="/faq">
            <Button variant="secondary">View FAQ</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
