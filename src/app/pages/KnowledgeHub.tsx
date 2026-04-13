import { useState } from 'react';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function KnowledgeHub() {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Medications', 'Nutrition', 'Mental Health', 'Chronic Conditions', 'Women\'s Health', 'Child Health', 'First Aid'];

  const articles = [
    {
      id: 1,
      title: 'Understanding Your Blood Pressure Medications: A Complete Guide',
      category: 'Medications',
      excerpt: 'Learn about different types of blood pressure medications, how they work, and important considerations for managing your cardiovascular health effectively.',
      author: 'Dr. Sarah Chen, PharmD',
      date: '2026-04-10',
      readTime: '8 min',
      image: 'https://images.unsplash.com/photo-1580281657529-557a6abb6387?w=600',
      reviewed: true
    },
    {
      id: 2,
      title: 'Vitamin D: Why It Matters for Your Overall Health',
      category: 'Nutrition',
      excerpt: 'Discover the crucial role vitamin D plays in bone health, immune function, and disease prevention, plus how to ensure adequate intake.',
      author: 'Dr. Michael Park, PharmD',
      date: '2026-04-08',
      readTime: '6 min',
      image: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=600',
      reviewed: true
    },
    {
      id: 3,
      title: 'Managing Pain Safely: Expert Guide to OTC Pain Relievers',
      category: 'Medications',
      excerpt: 'Expert pharmacist advice on choosing the right over-the-counter pain medication for your specific needs while avoiding common risks.',
      author: 'Dr. Emily Rodriguez, PharmD',
      date: '2026-04-05',
      readTime: '7 min',
      image: 'https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?w=600',
      reviewed: true
    },
    {
      id: 4,
      title: 'Anxiety and Depression: Understanding Your Treatment Options',
      category: 'Mental Health',
      excerpt: 'A comprehensive overview of medication and lifestyle approaches to managing anxiety and depression with professional guidance.',
      author: 'Dr. James Wilson, PharmD',
      date: '2026-04-03',
      readTime: '10 min',
      image: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=600',
      reviewed: true
    },
    {
      id: 5,
      title: 'Diabetes Management: Medications and Lifestyle Changes',
      category: 'Chronic Conditions',
      excerpt: 'Essential information about diabetes medications, blood sugar monitoring, and lifestyle modifications for better diabetes control.',
      author: 'Dr. Lisa Thompson, PharmD',
      date: '2026-03-30',
      readTime: '9 min',
      image: 'https://images.unsplash.com/photo-1580281657529-557a6abb6387?w=600',
      reviewed: true
    },
    {
      id: 6,
      title: 'Pregnancy and Medications: What You Need to Know',
      category: 'Women\'s Health',
      excerpt: 'Important guidance on medication safety during pregnancy and breastfeeding, including which medications to avoid and safer alternatives.',
      author: 'Dr. Amanda Foster, PharmD',
      date: '2026-03-28',
      readTime: '8 min',
      image: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=600',
      reviewed: true
    },
    {
      id: 7,
      title: 'Building Your Home First Aid Kit: Essential Supplies',
      category: 'First Aid',
      excerpt: 'A pharmacist\'s guide to stocking your home first aid kit with essential medications and supplies for common emergencies.',
      author: 'Dr. Robert Lee, PharmD',
      date: '2026-03-25',
      readTime: '5 min',
      image: 'https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?w=600',
      reviewed: true
    },
    {
      id: 8,
      title: 'Children\'s Fever: When to Worry and How to Treat',
      category: 'Child Health',
      excerpt: 'Expert advice on managing childhood fevers, appropriate medication dosing, and signs that require medical attention.',
      author: 'Dr. Patricia Adams, PharmD',
      date: '2026-03-22',
      readTime: '6 min',
      image: 'https://images.unsplash.com/photo-1580281657529-557a6abb6387?w=600',
      reviewed: true
    },
    {
      id: 9,
      title: 'Omega-3 Fatty Acids: Benefits Beyond Heart Health',
      category: 'Nutrition',
      excerpt: 'Exploring the wide-ranging health benefits of omega-3 supplements, from brain function to inflammation reduction.',
      author: 'Dr. Michael Park, PharmD',
      date: '2026-03-20',
      readTime: '7 min',
      image: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=600',
      reviewed: true
    }
  ];

  const featuredArticle = articles[0];
  const filteredArticles = activeTab === 'All' ? articles.slice(1) : articles.filter(a => a.category === activeTab).slice(1);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0D6E56]/10 to-white py-16">
        <div className="max-w-[1440px] mx-auto px-6 text-center">
          <h1 className="font-display text-5xl mb-4">Your Health Knowledge Center</h1>
          <p className="text-lg text-[var(--neutral-mid)] mb-8 max-w-2xl mx-auto">
            Evidence-based health information reviewed by licensed pharmacists
          </p>
          <div className="max-w-2xl mx-auto relative">
            <input
              type="text"
              placeholder="Search articles, conditions, medications..."
              className="w-full px-6 py-4 pr-12 border-2 border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-[var(--grey-1)] rounded-lg transition-colors">
              <svg className="w-6 h-6 text-[var(--neutral-mid)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 py-12">
        {/* Category Tabs */}
        <div className="mb-12 overflow-x-auto">
          <div className="flex gap-4 min-w-max pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                  activeTab === category
                    ? 'bg-[var(--primary)] text-white'
                    : 'bg-[var(--grey-1)] text-[var(--neutral-mid)] hover:bg-[var(--grey-2)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Article */}
        <Card className="mb-12 overflow-hidden p-0">
          <div className="grid md:grid-cols-5 gap-6">
            <div className="md:col-span-3">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-2 p-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="primary">{featuredArticle.category}</Badge>
                {featuredArticle.reviewed && (
                  <span className="flex items-center gap-1 text-xs text-[var(--success)]">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Reviewed by Pharmacist
                  </span>
                )}
              </div>
              <h2 className="font-display text-3xl mb-3">{featuredArticle.title}</h2>
              <p className="text-[var(--neutral-mid)] mb-6 leading-relaxed">{featuredArticle.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-[var(--neutral-mid)] mb-6">
                <span>{featuredArticle.author}</span>
                <span>{featuredArticle.readTime} read</span>
              </div>
              <Button>Read Article</Button>
            </div>
          </div>
        </Card>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredArticles.map((article) => (
            <Card key={article.id} hover className="flex flex-col h-full">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="primary">{article.category}</Badge>
                {article.reviewed && (
                  <span className="flex items-center gap-1 text-xs text-[var(--success)]">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </div>
              <h3 className="text-xl font-semibold mb-2 line-clamp-2">{article.title}</h3>
              <p className="text-[var(--neutral-mid)] mb-4 flex-grow line-clamp-3">{article.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-[var(--neutral-mid)] pt-4 border-t border-[var(--border)]">
                <span className="text-xs">{article.author}</span>
                <span>{article.readTime}</span>
              </div>
              <button className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-[var(--primary)] hover:text-white transition-colors shadow-md">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </button>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <p className="text-[var(--neutral-mid)] mb-6">Showing 9 of 48 articles</p>
          <Button variant="secondary">Load More Articles</Button>
        </div>
      </div>
    </div>
  );
}
