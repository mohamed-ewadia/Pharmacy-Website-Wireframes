import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Link } from 'react-router-dom';

export function About() {
  const team = [
    {
      name: 'Dr. Sarah Chen',
      title: 'Chief Pharmacist, PharmD',
      specialization: 'Clinical Pharmacy & Patient Care',
      bio: 'With over 15 years of experience, Dr. Chen leads our team in providing exceptional pharmaceutical care.',
      image: 'https://images.unsplash.com/photo-1580281657529-557a6abb6387?w=400',
      linkedin: '#'
    },
    {
      name: 'Dr. Michael Park',
      title: 'Senior Pharmacist, PharmD',
      specialization: 'Nutrition & Wellness',
      bio: 'Specializes in integrative health approaches and nutritional supplementation for chronic conditions.',
      image: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=400',
      linkedin: '#'
    },
    {
      name: 'Dr. Emily Rodriguez',
      title: 'Clinical Pharmacist, PharmD',
      specialization: 'Pain Management & Palliative Care',
      bio: 'Expert in medication therapy management and patient counseling for complex pain conditions.',
      image: 'https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?w=400',
      linkedin: '#'
    },
    {
      name: 'Dr. James Wilson',
      title: 'Pharmacist, PharmD',
      specialization: 'Mental Health & Psychiatry',
      bio: 'Dedicated to improving mental health outcomes through medication optimization and patient education.',
      image: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=400',
      linkedin: '#'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0D6E56]/10 to-white py-20">
        <div className="max-w-[1440px] mx-auto px-6 text-center">
          <h1 className="font-display text-5xl mb-6">Caring for Your Health Since 2014</h1>
          <p className="text-lg text-[var(--neutral-mid)] max-w-2xl mx-auto">
            A trusted pharmacy committed to providing quality care, expert guidance, and personalized service to our community.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1580281657529-557a6abb6387?w=800"
                alt="Modern pharmacy interior"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="space-y-6">
              <h2 className="font-display text-4xl">Our Story</h2>
              <p className="text-[var(--neutral-mid)] leading-relaxed">
                MediCare+ was founded in 2014 with a simple mission: to make quality healthcare accessible, affordable, and personal. What started as a small community pharmacy has grown into a trusted healthcare partner serving thousands of families.
              </p>
              <p className="text-[var(--neutral-mid)] leading-relaxed">
                Our team of licensed pharmacists brings decades of combined experience and a genuine commitment to patient care. We believe that informed patients make better health decisions, which is why we prioritize education and personalized guidance in everything we do.
              </p>
              <blockquote className="border-l-4 border-[var(--primary)] pl-6 italic text-xl text-[var(--primary)] font-display">
                "Healthcare should be about people, not just prescriptions. Every patient deserves personalized attention and expert guidance."
              </blockquote>
              <p className="text-sm text-[var(--neutral-mid)]">— Dr. Sarah Chen, Chief Pharmacist</p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="py-16 bg-[var(--primary)] text-white">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">50,000+</div>
              <p className="text-lg opacity-90">Customers Served</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">12</div>
              <p className="text-lg opacity-90">Years of Experience</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <p className="text-lg opacity-90">Customer Satisfaction</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <p className="text-lg opacity-90">Products Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 bg-[var(--grey-1)]">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-t-4 border-t-[var(--primary)]">
              <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
              <p className="text-[var(--neutral-mid)] leading-relaxed">
                To provide accessible, affordable, and personalized pharmaceutical care that empowers our community to achieve optimal health and wellness.
              </p>
            </Card>
            <Card className="border-t-4 border-t-[var(--secondary)]">
              <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
              <p className="text-[var(--neutral-mid)] leading-relaxed">
                To be the most trusted pharmacy partner, recognized for clinical excellence, compassionate service, and innovative healthcare solutions.
              </p>
            </Card>
            <Card className="border-t-4 border-t-[var(--accent)]">
              <h3 className="text-2xl font-semibold mb-4">Our Values</h3>
              <ul className="space-y-2 text-[var(--neutral-mid)]">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--primary)] mt-1">✓</span>
                  <span>Patient-centered care</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--primary)] mt-1">✓</span>
                  <span>Clinical excellence</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--primary)] mt-1">✓</span>
                  <span>Integrity & transparency</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--primary)] mt-1">✓</span>
                  <span>Community commitment</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl mb-4">Our Expert Pharmacists</h2>
            <p className="text-lg text-[var(--neutral-mid)] max-w-2xl mx-auto">
              Meet the licensed professionals dedicated to your health and wellness
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <Card key={member.name} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-[var(--primary)] mb-2">{member.title}</p>
                <p className="text-xs text-[var(--neutral-mid)] mb-3">{member.specialization}</p>
                <p className="text-sm text-[var(--neutral-mid)] leading-relaxed mb-4">{member.bio}</p>
                <a
                  href={member.linkedin}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-[var(--grey-1)]">
        <div className="max-w-[1440px] mx-auto px-6">
          <h3 className="text-2xl font-semibold text-center mb-12">Certifications & Accreditations</h3>
          <div className="flex flex-wrap justify-center items-center gap-12">
            <div className="flex flex-col items-center gap-2">
              <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center shadow-md">
                <span className="text-4xl">🏥</span>
              </div>
              <p className="text-sm font-medium text-center">Ministry of Health<br />Licensed</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center shadow-md">
                <span className="text-4xl">✓</span>
              </div>
              <p className="text-sm font-medium text-center">ISO 9001<br />Certified</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center shadow-md">
                <span className="text-4xl">🏆</span>
              </div>
              <p className="text-sm font-medium text-center">Pharmacy Association<br />Member</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center shadow-md">
                <span className="text-4xl">🔒</span>
              </div>
              <p className="text-sm font-medium text-center">HIPAA<br />Compliant</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="font-display text-4xl mb-6">Ready to experience better healthcare?</h2>
          <p className="text-lg text-[var(--neutral-mid)] mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust MediCare+ for their health needs
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/products">
              <Button size="lg">Shop Now</Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" size="lg">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
