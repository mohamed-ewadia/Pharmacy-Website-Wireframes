import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { motion } from 'motion/react';

export function Home() {
  const categories = [
    { name: 'Vitamins', count: 145, icon: '💊' },
    { name: 'Pain Relief', count: 89, icon: '🩹' },
    { name: 'Skin Care', count: 213, icon: '🧴' },
    { name: 'Baby & Mom', count: 167, icon: '👶' },
    { name: 'Chronic Conditions', count: 124, icon: '❤️' },
    { name: 'First Aid', count: 98, icon: '🏥' }
  ];

  const products = [
    {
      id: 1,
      name: 'Paracetamol 500mg',
      brand: 'GenericHealth',
      description: 'Effective pain and fever relief',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1677167643883-b4c703a5da35?w=400',
      stock: 'In Stock'
    },
    {
      id: 2,
      name: 'Vitamin D3 1000 IU',
      brand: 'VitaPlus',
      description: 'Supports bone and immune health',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1677167643883-b4c703a5da35?w=400',
      stock: 'In Stock'
    },
    {
      id: 3,
      name: 'Omega-3 Fish Oil',
      brand: 'HealthPro',
      description: 'Heart and brain support formula',
      price: 32.99,
      image: 'https://images.unsplash.com/photo-1677167643883-b4c703a5da35?w=400',
      stock: 'Low Stock'
    },
    {
      id: 4,
      name: 'Probiotic Complex',
      brand: 'DigestWell',
      description: 'Supports digestive health',
      price: 29.99,
      image: 'https://images.unsplash.com/photo-1677167643883-b4c703a5da35?w=400',
      stock: 'In Stock'
    }
  ];

  const articles = [
    {
      id: 1,
      title: 'Understanding Your Blood Pressure Medications',
      category: 'Chronic Conditions',
      excerpt: 'Learn about different types of blood pressure medications and how they work to keep your heart healthy.',
      readTime: '5 min',
      author: 'Dr. Sarah Chen, PharmD',
      image: 'https://images.unsplash.com/photo-1580281657529-557a6abb6387?w=600'
    },
    {
      id: 2,
      title: 'Vitamin D: Why It Matters for Your Health',
      category: 'Nutrition',
      excerpt: 'Discover the importance of vitamin D and how to ensure you are getting enough for optimal health.',
      readTime: '4 min',
      author: 'Dr. Michael Park, PharmD',
      image: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=600'
    },
    {
      id: 3,
      title: 'Managing Pain Safely: A Guide to OTC Pain Relievers',
      category: 'Pain Relief',
      excerpt: 'Expert advice on choosing the right over-the-counter pain medication for your needs.',
      readTime: '6 min',
      author: 'Dr. Emily Rodriguez, PharmD',
      image: 'https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?w=600'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0D6E56]/10 via-[#3B9E6B]/5 to-white">
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute -top-1/2 -right-1/4 w-96 h-96 rounded-full bg-[var(--primary)] blur-3xl"></div>
          <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 rounded-full bg-[var(--secondary)] blur-3xl"></div>
        </div>

        <div className="relative max-w-[1440px] mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <h1 className="font-display text-5xl md:text-6xl leading-tight text-[var(--neutral-dark)]">
                Your Health, Our Priority
              </h1>
              <p className="text-lg text-[var(--neutral-mid)] leading-relaxed max-w-md">
                Trusted pharmacy services with expert guidance, quality products, and personalized care for you and your family.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products">
                  <Button variant="primary" size="lg">Shop Now</Button>
                </Link>
                <Link to="/about">
                  <Button variant="secondary" size="lg">Learn More</Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1580281657529-557a6abb6387?w=800"
                alt="Professional pharmacist"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[var(--accent)] rounded-full opacity-20 blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[var(--grey-1)] py-12">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '👨‍⚕️', text: 'Licensed Pharmacists' },
              { icon: '🚀', text: 'Fast Delivery' },
              { icon: '🔒', text: 'Secure Payments' },
              { icon: '📞', text: '24/7 Support' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-3">
                <span className="text-4xl">{item.icon}</span>
                <p className="font-medium text-[var(--neutral-dark)]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="font-display text-4xl mb-12 text-center">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {categories.map((category, i) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to="/products">
                  <Card hover className="text-center">
                    <span className="text-5xl mb-4 block">{category.icon}</span>
                    <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                    <p className="text-[var(--neutral-mid)] text-sm">{category.count} products</p>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-[var(--grey-1)]">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="font-display text-4xl mb-12 text-center">Best Sellers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="h-full">
                  <div className="relative mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-lg bg-white"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge variant={product.stock === 'In Stock' ? 'success' : 'warning'}>
                        {product.stock}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--neutral-mid)] mb-1">{product.brand}</p>
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-sm text-[var(--neutral-mid)] mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[var(--primary)]">${product.price}</span>
                    <Button size="sm">Add to Cart</Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge Hub Preview */}
      <section className="py-24">
        <div className="max-w-[1440px] mx-auto px-6">
          <h2 className="font-display text-4xl mb-12 text-center">Health Insights</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {articles.map((article) => (
              <Card key={article.id} hover className="flex flex-col h-full">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <Badge variant="primary" className="mb-3 self-start">{article.category}</Badge>
                <h3 className="text-xl font-semibold mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-[var(--neutral-mid)] mb-4 flex-grow line-clamp-3">{article.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-[var(--neutral-mid)] pt-4 border-t border-[var(--border)]">
                  <span>{article.readTime} read</span>
                  <span className="text-xs">{article.author}</span>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Link to="/knowledge-hub">
              <Button variant="secondary">View All Articles</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[var(--grey-1)]">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: '🎓',
                title: 'Expert Guidance',
                description: 'Our licensed pharmacists provide personalized advice and medication counseling for your unique health needs.'
              },
              {
                icon: '✓',
                title: 'Quality Assured Products',
                description: 'All medications are sourced from certified manufacturers and stored in optimal conditions.'
              },
              {
                icon: '📦',
                title: 'Discreet Packaging',
                description: 'Your privacy matters. All orders are shipped in unmarked, secure packaging with fast delivery.'
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
                  <span className="text-4xl">{item.icon}</span>
                </div>
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-[var(--neutral-mid)] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-[var(--primary)] text-white">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl mb-4">Stay Informed About Your Health</h2>
          <p className="text-lg mb-8 opacity-90">
            Get expert health tips, medication reminders, and exclusive offers delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-[var(--neutral-dark)] focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-[var(--accent)] text-[var(--neutral-dark)] px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-all">
              Subscribe
            </button>
          </div>
          <p className="text-sm mt-4 opacity-75">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
}
