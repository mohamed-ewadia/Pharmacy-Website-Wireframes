import { useState } from 'react';

export function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      type: 'cover',
      title: 'MediCare+ Pharmacy Website',
      subtitle: 'Complete UI/UX Design System & Website Presentation',
      meta: {
        client: 'MediCare+ Pharmacy',
        designer: 'Design Team',
        date: 'April 2026'
      }
    },
    {
      type: 'content',
      label: 'Overview',
      title: 'Project Overview',
      points: [
        { label: 'Goals', items: ['Create trustworthy pharmacy brand', 'Increase online medication sales', 'Provide health education resources'] },
        { label: 'Scope', items: ['7 core pages', 'Complete design system', 'Responsive mobile/tablet/desktop'] },
        { label: 'Target Audience', items: ['Adults 25-65', 'Health-conscious families', 'Chronic condition patients'] }
      ]
    },
    {
      type: 'process',
      label: 'Process',
      title: 'Design Process',
      steps: ['Discovery', 'Wireframes', 'Design System', 'UI Design', 'Handoff']
    },
    {
      type: 'design-system',
      label: 'Design System',
      title: 'MediCare+ Design System',
      colors: [
        { name: 'Primary', hex: '#0D6E56', desc: 'Trust & health' },
        { name: 'Secondary', hex: '#3B9E6B', desc: 'Vitality & nature' },
        { name: 'Accent', hex: '#F59E0B', desc: 'Highlights & CTAs' }
      ],
      typography: [
        { name: 'Display', font: 'DM Serif Display', use: 'Headings' },
        { name: 'Body', font: 'DM Sans', use: 'UI & Content' }
      ]
    },
    {
      type: 'page',
      label: 'Home Page',
      title: 'Home Page Design',
      image: 'home-preview',
      decisions: [
        'Split-hero layout balances visual impact with immediate call-to-action',
        'Trust indicators positioned early to build confidence',
        'Category cards use icons for quick scanning and visual interest'
      ]
    },
    {
      type: 'page',
      label: 'Products',
      title: 'Products / Shop Page',
      image: 'products-preview',
      decisions: [
        'Comprehensive filter sidebar enables precise product discovery',
        'Stock badges and ratings build purchase confidence',
        'Grid layout optimized for scanning multiple products quickly'
      ]
    },
    {
      type: 'page',
      label: 'Knowledge Hub',
      title: 'Knowledge Hub / Health Articles',
      image: 'knowledge-preview',
      decisions: [
        '"Reviewed by Pharmacist" badges establish content credibility',
        'Category tabs enable quick navigation to relevant health topics',
        'Featured article layout prioritizes high-value content'
      ]
    },
    {
      type: 'page',
      label: 'About Us',
      title: 'About Us Page',
      image: 'about-preview',
      decisions: [
        'Team profiles with credentials humanize the brand',
        'Impact statistics provide social proof and trust signals',
        'Mission/vision cards communicate brand values clearly'
      ]
    },
    {
      type: 'page',
      label: 'Contact',
      title: 'Contact Page',
      image: 'contact-preview',
      decisions: [
        'Multiple contact methods accommodate different user preferences',
        'Success state provides immediate feedback after form submission',
        'Opening hours and emergency info answer common questions'
      ]
    },
    {
      type: 'page',
      label: 'Drug Detail',
      title: 'Medication Detail Page',
      image: 'drug-preview',
      decisions: [
        'Tabbed interface organizes complex medical information clearly',
        'Dosage tables and interaction warnings prioritize safety',
        'Medical disclaimer prominently displayed to set expectations'
      ]
    },
    {
      type: 'page',
      label: 'FAQ',
      title: 'FAQ Page',
      image: 'faq-preview',
      decisions: [
        'Accordion pattern reduces cognitive load and scroll depth',
        'Categorized questions improve findability',
        'Search functionality enables quick answers to specific questions'
      ]
    },
    {
      type: 'responsive',
      label: 'Responsive',
      title: 'Responsive Design',
      devices: ['Desktop (1440px)', 'Tablet (768px)', 'Mobile (375px)']
    },
    {
      type: 'interactions',
      label: 'Interactions',
      title: 'Interaction Design',
      interactions: [
        { name: 'Hover States', desc: 'Product cards lift on hover with smooth elevation transition' },
        { name: 'Scroll Animations', desc: 'Category cards fade in sequentially on scroll' },
        { name: 'Form Validation', desc: 'Real-time validation with clear error messaging' },
        { name: 'Tab Transitions', desc: 'Smooth content fade when switching drug information tabs' }
      ]
    },
    {
      type: 'next-steps',
      label: 'Next Steps',
      title: 'Development Handoff',
      checklist: [
        'Design system tokens exported (colors, typography, spacing)',
        'Component library documented in Figma',
        'All assets optimized and exported',
        'Responsive breakpoints defined',
        'Interaction specifications documented',
        'Accessibility guidelines provided'
      ]
    },
    {
      type: 'thank-you',
      title: 'Thank You',
      subtitle: 'Questions & Feedback',
      contact: {
        email: 'design@medicareplus.com',
        phone: '(555) 123-4567'
      }
    }
  ];

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-[var(--neutral-dark)] flex flex-col">
      {/* Slide Container */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-[1200px] aspect-[16/9] bg-white rounded-2xl shadow-2xl overflow-hidden relative">
          {/* Slide Label */}
          {currentSlideData.label && (
            <div className="absolute top-8 right-8 text-xs font-mono text-[var(--neutral-mid)] uppercase tracking-wider">
              {currentSlideData.label}
            </div>
          )}

          {/* Cover Slide */}
          {currentSlideData.type === 'cover' && (
            <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0D6E56] to-[#3B9E6B] text-white p-16">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center">
                  <span className="text-[var(--primary)] font-bold text-3xl">M+</span>
                </div>
              </div>
              <h1 className="font-display text-6xl mb-4 text-center">{currentSlideData.title}</h1>
              <p className="text-2xl opacity-90 mb-16 text-center">{currentSlideData.subtitle}</p>
              <div className="flex gap-12 text-lg opacity-75">
                <div className="text-center">
                  <div className="mb-2 opacity-75">Client</div>
                  <div>{currentSlideData.meta.client}</div>
                </div>
                <div className="text-center">
                  <div className="mb-2 opacity-75">Designer</div>
                  <div>{currentSlideData.meta.designer}</div>
                </div>
                <div className="text-center">
                  <div className="mb-2 opacity-75">Date</div>
                  <div>{currentSlideData.meta.date}</div>
                </div>
              </div>
            </div>
          )}

          {/* Content Slide */}
          {currentSlideData.type === 'content' && (
            <div className="h-full p-16 flex flex-col">
              <h2 className="font-display text-5xl mb-12">{currentSlideData.title}</h2>
              <div className="grid grid-cols-3 gap-12 flex-1">
                {currentSlideData.points?.map((section, i) => (
                  <div key={i}>
                    <h3 className="text-xl font-semibold mb-4 text-[var(--primary)]">{section.label}</h3>
                    <ul className="space-y-3">
                      {section.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="text-[var(--primary)] mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Process Slide */}
          {currentSlideData.type === 'process' && (
            <div className="h-full p-16 flex flex-col items-center justify-center">
              <h2 className="font-display text-5xl mb-16">{currentSlideData.title}</h2>
              <div className="flex items-center gap-6 w-full max-w-4xl">
                {currentSlideData.steps?.map((step, i) => (
                  <div key={i} className="flex items-center flex-1">
                    <div className="text-center flex-1">
                      <div className="w-16 h-16 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                        {i + 1}
                      </div>
                      <p className="font-semibold">{step}</p>
                    </div>
                    {i < currentSlideData.steps.length - 1 && (
                      <div className="w-8 h-0.5 bg-[var(--border)] flex-shrink-0"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Design System Slide */}
          {currentSlideData.type === 'design-system' && (
            <div className="h-full p-16">
              <h2 className="font-display text-5xl mb-12">{currentSlideData.title}</h2>
              <div className="grid grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-semibold mb-6">Color Palette</h3>
                  <div className="space-y-4">
                    {currentSlideData.colors?.map((color, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-lg shadow-md" style={{ backgroundColor: color.hex }}></div>
                        <div>
                          <p className="font-semibold text-lg">{color.name}</p>
                          <p className="text-sm text-[var(--neutral-mid)] font-mono">{color.hex}</p>
                          <p className="text-sm text-[var(--neutral-mid)]">{color.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-6">Typography</h3>
                  <div className="space-y-8">
                    {currentSlideData.typography?.map((typo, i) => (
                      <div key={i}>
                        <p className="text-sm text-[var(--neutral-mid)] mb-2">{typo.use}</p>
                        <p className="text-4xl mb-2" style={{ fontFamily: typo.name === 'Display' ? 'DM Serif Display' : 'DM Sans' }}>
                          Aa
                        </p>
                        <p className="font-semibold">{typo.font}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                    <h4 className="font-semibold mb-3">Key Components</h4>
                    <div className="flex gap-3 flex-wrap">
                      <button className="bg-[var(--primary)] text-white px-6 py-2 rounded-lg">Primary Button</button>
                      <button className="border-2 border-[var(--primary)] text-[var(--primary)] px-6 py-2 rounded-lg">Secondary</button>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#D1FAE5] text-[#065F46] border border-[#6EE7B7]">Badge</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Page Slide */}
          {currentSlideData.type === 'page' && (
            <div className="h-full p-16">
              <h2 className="font-display text-4xl mb-8">{currentSlideData.title}</h2>
              <div className="bg-[var(--grey-1)] rounded-xl p-8 mb-8 flex-1 flex items-center justify-center">
                <p className="text-[var(--neutral-mid)] text-lg">
                  {currentSlideData.image === 'home-preview' && '🏠 Home Page Layout Preview'}
                  {currentSlideData.image === 'products-preview' && '🛒 Products Page Preview'}
                  {currentSlideData.image === 'knowledge-preview' && '📚 Knowledge Hub Preview'}
                  {currentSlideData.image === 'about-preview' && '👥 About Page Preview'}
                  {currentSlideData.image === 'contact-preview' && '📧 Contact Page Preview'}
                  {currentSlideData.image === 'drug-preview' && '💊 Drug Detail Preview'}
                  {currentSlideData.image === 'faq-preview' && '❓ FAQ Page Preview'}
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4 text-lg">Key Design Decisions:</h3>
                <ul className="space-y-2">
                  {currentSlideData.decisions?.map((decision, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[var(--primary)] mt-1">•</span>
                      <span className="text-[var(--neutral-mid)]">{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Responsive Slide */}
          {currentSlideData.type === 'responsive' && (
            <div className="h-full p-16 flex flex-col items-center justify-center">
              <h2 className="font-display text-5xl mb-12">{currentSlideData.title}</h2>
              <div className="flex items-end justify-center gap-8">
                <div className="text-center">
                  <div className="w-64 h-40 bg-[var(--grey-1)] rounded-lg border-4 border-[var(--neutral-dark)] mb-4 flex items-center justify-center">
                    <span className="text-4xl">🖥️</span>
                  </div>
                  <p className="font-semibold">{currentSlideData.devices?.[0]}</p>
                </div>
                <div className="text-center">
                  <div className="w-40 h-56 bg-[var(--grey-1)] rounded-lg border-4 border-[var(--neutral-dark)] mb-4 flex items-center justify-center">
                    <span className="text-4xl">📱</span>
                  </div>
                  <p className="font-semibold">{currentSlideData.devices?.[1]}</p>
                </div>
                <div className="text-center">
                  <div className="w-24 h-48 bg-[var(--grey-1)] rounded-lg border-4 border-[var(--neutral-dark)] mb-4 flex items-center justify-center">
                    <span className="text-3xl">📱</span>
                  </div>
                  <p className="font-semibold">{currentSlideData.devices?.[2]}</p>
                </div>
              </div>
            </div>
          )}

          {/* Interactions Slide */}
          {currentSlideData.type === 'interactions' && (
            <div className="h-full p-16">
              <h2 className="font-display text-5xl mb-12">{currentSlideData.title}</h2>
              <div className="grid grid-cols-2 gap-8">
                {currentSlideData.interactions?.map((interaction, i) => (
                  <div key={i} className="p-6 bg-[var(--grey-1)] rounded-xl">
                    <h3 className="text-xl font-semibold mb-3 text-[var(--primary)]">{interaction.name}</h3>
                    <p className="text-[var(--neutral-mid)]">{interaction.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Next Steps Slide */}
          {currentSlideData.type === 'next-steps' && (
            <div className="h-full p-16">
              <h2 className="font-display text-5xl mb-12">{currentSlideData.title}</h2>
              <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                {currentSlideData.checklist?.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[var(--success)] flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Thank You Slide */}
          {currentSlideData.type === 'thank-you' && (
            <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0D6E56] to-[#3B9E6B] text-white p-16">
              <h1 className="font-display text-6xl mb-6">{currentSlideData.title}</h1>
              <p className="text-3xl mb-16 opacity-90">{currentSlideData.subtitle}</p>
              <div className="space-y-4 text-xl">
                <p>📧 {currentSlideData.contact?.email}</p>
                <p>📞 {currentSlideData.contact?.phone}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="p-8 flex items-center justify-between bg-[var(--neutral-dark)]">
        <button
          onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
          disabled={currentSlide === 0}
          className="px-6 py-3 bg-white rounded-lg font-medium disabled:opacity-30 hover:bg-[var(--grey-1)] transition-colors"
        >
          ← Previous
        </button>

        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentSlide ? 'w-8 bg-white' : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-white font-mono">
            {currentSlide + 1} / {slides.length}
          </span>
          <button
            onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
            disabled={currentSlide === slides.length - 1}
            className="px-6 py-3 bg-white rounded-lg font-medium disabled:opacity-30 hover:bg-[var(--grey-1)] transition-colors"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
