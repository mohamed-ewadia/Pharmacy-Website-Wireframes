import { useState } from 'react';
import { Card } from '../components/Card';

export function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(0);

  const categories = [
    {
      name: 'Orders & Delivery',
      faqs: [
        {
          question: 'How long does delivery take?',
          answer: 'Standard delivery takes 2-3 business days. Express delivery (1 business day) is available for an additional fee. Orders placed before 2 PM are typically processed the same day.'
        },
        {
          question: 'Do you offer free shipping?',
          answer: 'Yes! We offer free standard shipping on all orders over $50. Orders under $50 have a flat shipping fee of $5.99.'
        },
        {
          question: 'Can I track my order?',
          answer: 'Absolutely. Once your order ships, you\'ll receive a tracking number via email. You can also log into your account to view real-time tracking information for all your orders.'
        },
        {
          question: 'What if I\'m not home for delivery?',
          answer: 'Our delivery partners will leave a notice if you\'re not home. You can arrange redelivery or pick up your package from the nearest post office or delivery center.'
        }
      ]
    },
    {
      name: 'Prescriptions',
      faqs: [
        {
          question: 'How do I submit a prescription?',
          answer: 'You can upload your prescription during checkout, email it to prescriptions@medicareplus.com, or have your doctor send it directly to us. We accept both physical and electronic prescriptions.'
        },
        {
          question: 'Can I transfer my prescription from another pharmacy?',
          answer: 'Yes! We can handle prescription transfers. Just provide us with your current pharmacy\'s name and phone number, and we\'ll take care of the rest. The process usually takes 24-48 hours.'
        },
        {
          question: 'How do I know if I need a prescription?',
          answer: 'Products requiring a prescription are clearly marked with an "Rx Required" badge. If you\'re unsure, you can always contact our pharmacists for guidance.'
        },
        {
          question: 'Can I get automatic refills?',
          answer: 'Yes, we offer an auto-refill service for recurring prescriptions. Sign up during checkout or contact us to enroll. You\'ll receive reminders before each shipment.'
        }
      ]
    },
    {
      name: 'Payments & Returns',
      faqs: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards (Visa, Mastercard, American Express), debit cards, PayPal, and insurance payments. We also offer payment plans for eligible prescriptions.'
        },
        {
          question: 'Is my payment information secure?',
          answer: 'Absolutely. We use bank-level encryption and are PCI-DSS compliant. Your payment information is never stored on our servers and all transactions are processed through secure payment gateways.'
        },
        {
          question: 'What is your return policy?',
          answer: 'Unopened, unused products can be returned within 30 days for a full refund. Due to safety regulations, we cannot accept returns of opened medications. Contact us within 24 hours if you receive a damaged or incorrect item.'
        },
        {
          question: 'Do you accept insurance?',
          answer: 'Yes, we work with most major insurance providers. Enter your insurance information at checkout to see your coverage and copay amount. Our team can also help you understand your benefits.'
        }
      ]
    },
    {
      name: 'Medications & Safety',
      faqs: [
        {
          question: 'How do I know if medications will interact?',
          answer: 'Our system automatically checks for drug interactions when you order. Additionally, our pharmacists review all prescriptions before dispensing. You can also contact us anytime with questions about potential interactions.'
        },
        {
          question: 'Can I speak with a pharmacist?',
          answer: 'Yes! Our licensed pharmacists are available 7 days a week via phone, email, or live chat. We offer free medication counseling and can answer any questions about your prescriptions or over-the-counter medications.'
        },
        {
          question: 'What if I have an allergic reaction?',
          answer: 'Stop taking the medication immediately and seek medical attention. For severe reactions (difficulty breathing, swelling), call emergency services. Contact us to report the reaction so we can update your allergy profile.'
        },
        {
          question: 'How should I store my medications?',
          answer: 'Most medications should be stored at room temperature (68-77°F) away from moisture and direct sunlight. Some require refrigeration. Storage instructions are included with every order and on our product pages.'
        }
      ]
    },
    {
      name: 'Account & Privacy',
      faqs: [
        {
          question: 'Is my health information private?',
          answer: 'Yes, we are HIPAA compliant and take your privacy seriously. Your personal health information is encrypted and never shared with third parties without your explicit consent.'
        },
        {
          question: 'Do I need an account to order?',
          answer: 'You can check out as a guest, but creating an account lets you track orders, save payment methods, set up auto-refills, and access your order history. It also makes reordering faster and easier.'
        },
        {
          question: 'How do I update my account information?',
          answer: 'Log into your account and visit the "Account Settings" page. You can update your address, phone number, email, payment methods, and communication preferences at any time.'
        },
        {
          question: 'Can I delete my account?',
          answer: 'Yes, you can request account deletion by contacting our support team. We\'re required to retain certain prescription records per legal requirements, but all other personal information will be permanently deleted within 30 days.'
        }
      ]
    }
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#0D6E56]/10 to-white py-16">
        <div className="max-w-[1440px] mx-auto px-6 text-center">
          <h1 className="font-display text-5xl mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-[var(--neutral-mid)] max-w-2xl mx-auto">
            Find answers to common questions about our pharmacy services
          </p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 py-16">
        {/* Search */}
        <div className="mb-12">
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              className="w-full px-6 py-4 pr-12 border-2 border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-[var(--grey-1)] rounded-lg transition-colors">
              <svg className="w-6 h-6 text-[var(--neutral-mid)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-12">
          {categories.map((category, categoryIndex) => (
            <div key={category.name}>
              <h2 className="text-3xl font-display mb-6">{category.name}</h2>
              <div className="space-y-4">
                {category.faqs.map((faq, faqIndex) => {
                  const itemIndex = categoryIndex * 10 + faqIndex;
                  const isOpen = openItem === itemIndex;

                  return (
                    <Card key={faqIndex} className="overflow-hidden">
                      <button
                        onClick={() => setOpenItem(isOpen ? null : itemIndex)}
                        className="w-full flex items-start justify-between gap-4 text-left"
                      >
                        <h3 className="font-semibold text-lg flex-1">{faq.question}</h3>
                        <svg
                          className={`w-6 h-6 text-[var(--primary)] flex-shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {isOpen && (
                        <div className="mt-4 pt-4 border-t border-[var(--border)]">
                          <p className="text-[var(--neutral-mid)] leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <Card className="mt-16 bg-gradient-to-br from-[#0D6E56]/5 to-white border-2 border-[var(--primary)]">
          <div className="text-center py-8">
            <h2 className="text-3xl font-display mb-4">Still Have Questions?</h2>
            <p className="text-lg text-[var(--neutral-mid)] mb-8 max-w-2xl mx-auto">
              Our licensed pharmacists are here to help. Get in touch with us and we'll respond within 24 hours.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact">
                <button className="bg-[var(--primary)] text-white px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-all">
                  Contact Us
                </button>
              </a>
              <a href="tel:+15551234567">
                <button className="border-2 border-[var(--primary)] text-[var(--primary)] px-8 py-3 rounded-lg font-medium hover:bg-[var(--primary)] hover:text-white transition-all">
                  Call (555) 123-4567
                </button>
              </a>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
