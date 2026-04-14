import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';

export function DrugDetail() {
  const [selectedStrength, setSelectedStrength] = useState('500mg');
  const [selectedPack, setSelectedPack] = useState('30 tablets');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const product = {
    brand: 'GenericHealth',
    name: 'Paracetamol',
    rating: 4.5,
    reviews: 124,
    price: 12.99,
    originalPrice: 15.99,
    stock: 'In Stock',
    type: 'OTC',
    image: 'https://images.unsplash.com/photo-1677167643883-b4c703a5da35?w=800'
  };

  const relatedProducts = [
    { id: 2, name: 'Ibuprofen 400mg', brand: 'PainAway', price: 14.99, image: 'https://images.unsplash.com/photo-1677167643883-b4c703a5da35?w=400' },
    { id: 3, name: 'Aspirin 100mg', brand: 'HeartCare', price: 9.99, image: 'https://images.unsplash.com/photo-1677167643883-b4c703a5da35?w=400' },
    { id: 4, name: 'Vitamin C 1000mg', brand: 'VitaBoost', price: 19.99, image: 'https://images.unsplash.com/photo-1677167643883-b4c703a5da35?w=400' },
    { id: 5, name: 'Multivitamin Plus', brand: 'DailyHealth', price: 24.99, image: 'https://images.unsplash.com/photo-1677167643883-b4c703a5da35?w=400' }
  ];

  return (
    <div className="bg-white">
      <div className="max-w-[1440px] mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-[var(--neutral-mid)]">
          <Link to="/" className="hover:text-[var(--primary)]">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-[var(--primary)]">Products</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-[var(--primary)]">Pain Relief</Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--neutral-dark)]">Paracetamol 500mg</span>
        </div>

        {/* Product Hero */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left - Images */}
          <div>
            <div className="relative mb-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full rounded-2xl shadow-lg bg-white"
              />
              <div className="absolute top-4 left-4">
                <Badge variant={product.type === 'OTC' ? 'success' : 'info'}>
                  {product.type}
                </Badge>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <button key={i} className="aspect-square rounded-lg border-2 border-[var(--border)] hover:border-[var(--primary)] transition-colors overflow-hidden">
                  <img src={product.image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right - Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-[var(--neutral-mid)] mb-2">{product.brand}</p>
              <h1 className="font-display text-4xl mb-3">{product.name} {selectedStrength}</h1>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-[var(--accent)]' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <button className="text-[var(--primary)] hover:underline">
                  ({product.reviews} reviews)
                </button>
              </div>
              <p className="text-[var(--neutral-mid)] leading-relaxed">
                Effective relief from pain and fever. Gentle on the stomach and suitable for most adults and children over 12 years.
              </p>
            </div>

            <div className="py-6 border-y border-[var(--border)] space-y-6">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-[var(--primary)]">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-[var(--neutral-mid)] line-through">${product.originalPrice}</span>
                    <Badge variant="error">Save {Math.round((1 - product.price / product.originalPrice) * 100)}%</Badge>
                  </>
                )}
              </div>

              {/* Strength Selector */}
              <div>
                <label className="block mb-3 font-medium">Strength / Dosage</label>
                <div className="flex gap-3">
                  {['250mg', '500mg', '1000mg'].map((strength) => (
                    <button
                      key={strength}
                      onClick={() => setSelectedStrength(strength)}
                      className={`px-6 py-3 rounded-lg border-2 transition-all ${
                        selectedStrength === strength
                          ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                          : 'border-[var(--border)] hover:border-[var(--primary)]'
                      }`}
                    >
                      {strength}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pack Size */}
              <div>
                <label className="block mb-3 font-medium">Pack Size</label>
                <select
                  value={selectedPack}
                  onChange={(e) => setSelectedPack(e.target.value)}
                  className="w-full px-4 py-3 border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                >
                  <option>10 tablets - $5.99</option>
                  <option>30 tablets - $12.99</option>
                  <option>100 tablets - $34.99</option>
                </select>
              </div>

              {/* Quantity */}
              <div>
                <label className="block mb-3 font-medium">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-[var(--border)] rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-3 hover:bg-[var(--grey-1)] transition-colors"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 text-center border-x border-[var(--border)] py-3 focus:outline-none"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-3 hover:bg-[var(--grey-1)] transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <Badge variant="success">{product.stock}</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Button size="lg" className="w-full">Add to Cart</Button>
              <Button variant="secondary" size="lg" className="w-full">Add to Wishlist</Button>
            </div>

            <div className="flex items-start gap-3 p-4 bg-[var(--grey-1)] rounded-lg">
              <svg className="w-6 h-6 text-[var(--primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="font-medium mb-1">Estimated Delivery</p>
                <p className="text-sm text-[var(--neutral-mid)]">2–3 business days from order confirmation</p>
              </div>
            </div>

            {product.type === 'Rx Required' && (
              <div className="p-4 bg-[var(--accent)]/10 border border-[var(--accent)] rounded-lg">
                <p className="font-medium text-[var(--accent)] mb-1">⚠️ Prescription Required</p>
                <p className="text-sm text-[var(--neutral-mid)]">
                  This medication requires a valid prescription. Upload your prescription during checkout or contact us for assistance.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="mb-12 p-6 bg-[var(--accent)]/10 border border-[var(--accent)] rounded-xl">
          <div className="flex items-start gap-4">
            <svg className="w-6 h-6 text-[var(--accent)] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="font-medium mb-1">Medical Disclaimer</p>
              <p className="text-sm text-[var(--neutral-mid)]">
                This information is for educational purposes only and does not constitute medical advice. Always consult a licensed pharmacist or physician before starting any new medication.
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="border-b border-[var(--border)] mb-8">
            <div className="flex gap-8 overflow-x-auto">
              {['description', 'ingredients', 'dosage', 'side-effects', 'interactions', 'storage', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-4 font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tab
                      ? 'border-[var(--primary)] text-[var(--primary)]'
                      : 'border-transparent text-[var(--neutral-mid)] hover:text-[var(--primary)]'
                  }`}
                >
                  {tab.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="prose max-w-none">
            {activeTab === 'description' && (
              <div className="space-y-6">
                <div className="flex items-start gap-3 mb-6">
                  <svg className="w-6 h-6 text-[var(--primary)] flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-sm text-[var(--success)] font-medium">Reviewed by Dr. Sarah Chen, PharmD</p>
                </div>
                <p className="text-[var(--neutral-mid)] leading-relaxed">
                  Paracetamol (acetaminophen) is a widely used over-the-counter medication that provides effective relief from mild to moderate pain and reduces fever. It works by blocking pain signals in the brain and affecting the area of the brain responsible for temperature regulation.
                </p>
                <p className="text-[var(--neutral-mid)] leading-relaxed">
                  This medication is commonly used to treat headaches, muscle aches, arthritis, backaches, toothaches, colds, and fevers. Unlike NSAIDs, paracetamol is gentle on the stomach and suitable for most people when used as directed.
                </p>
                <h3 className="text-xl font-semibold mt-6 mb-3">Key Benefits</h3>
                <ul className="space-y-2 text-[var(--neutral-mid)]">
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--primary)] mt-1">✓</span>
                    <span>Effective pain relief for headaches, muscle pain, and arthritis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--primary)] mt-1">✓</span>
                    <span>Reduces fever associated with colds and flu</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--primary)] mt-1">✓</span>
                    <span>Gentle on the stomach compared to other pain relievers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[var(--primary)] mt-1">✓</span>
                    <span>Suitable for adults and children over 12 years</span>
                  </li>
                </ul>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Active Ingredient</h3>
                <p className="text-[var(--neutral-mid)] mb-6">Each tablet contains: Paracetamol {selectedStrength}</p>
                <h3 className="text-xl font-semibold mb-4">Inactive Ingredients</h3>
                <p className="text-[var(--neutral-mid)]">
                  Microcrystalline cellulose, pregelatinized starch, sodium starch glycolate, magnesium stearate, povidone, stearic acid
                </p>
              </div>
            )}

            {activeTab === 'dosage' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Dosage Instructions</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border border-[var(--border)]">
                    <thead className="bg-[var(--grey-1)]">
                      <tr>
                        <th className="px-4 py-3 text-left border-b border-[var(--border)]">Age Group</th>
                        <th className="px-4 py-3 text-left border-b border-[var(--border)]">Dose</th>
                        <th className="px-4 py-3 text-left border-b border-[var(--border)]">Max Daily Dose</th>
                        <th className="px-4 py-3 text-left border-b border-[var(--border)]">Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-[var(--border)]">
                        <td className="px-4 py-3">Adults & children 12+</td>
                        <td className="px-4 py-3">500mg - 1000mg</td>
                        <td className="px-4 py-3">4000mg</td>
                        <td className="px-4 py-3">Every 4-6 hours</td>
                      </tr>
                      <tr className="border-b border-[var(--border)]">
                        <td className="px-4 py-3">Children 6-12 years</td>
                        <td className="px-4 py-3">250mg - 500mg</td>
                        <td className="px-4 py-3">2000mg</td>
                        <td className="px-4 py-3">Every 4-6 hours</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3">Children under 6</td>
                        <td className="px-4 py-3" colSpan={3}>Consult a physician</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 p-4 bg-[var(--accent)]/10 border border-[var(--accent)] rounded-lg">
                  <p className="font-medium text-[var(--accent)] mb-2">Important</p>
                  <p className="text-sm text-[var(--neutral-mid)]">
                    Do not exceed recommended dose. Taking more than directed can cause serious liver damage. Do not use with other products containing paracetamol/acetaminophen.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'side-effects' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Common Side Effects (Mild)</h3>
                  <ul className="space-y-2 text-[var(--neutral-mid)]">
                    <li className="flex items-start gap-2">
                      <span className="mt-1">•</span>
                      <span>Nausea</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1">•</span>
                      <span>Upset stomach</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1">•</span>
                      <span>Headache (rare)</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 bg-[var(--error)]/10 border border-[var(--error)] rounded-lg">
                  <h3 className="text-lg font-semibold mb-3 text-[var(--error)]">Serious Side Effects - Contact Doctor Immediately</h3>
                  <ul className="space-y-2 text-[var(--neutral-mid)]">
                    <li className="flex items-start gap-2">
                      <Badge variant="error">!</Badge>
                      <span>Allergic reaction (rash, itching, swelling, difficulty breathing)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Badge variant="error">!</Badge>
                      <span>Signs of liver problems (yellowing of skin/eyes, dark urine, severe stomach pain)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Badge variant="error">!</Badge>
                      <span>Unusual bruising or bleeding</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'interactions' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Drug Interactions</h3>
                <p className="text-[var(--neutral-mid)] mb-6">
                  Inform your pharmacist about all medications you are currently taking. Paracetamol may interact with:
                </p>
                <div className="space-y-4">
                  <Card className="border-l-4 border-l-[var(--accent)]">
                    <h4 className="font-semibold mb-2">Warfarin (Blood Thinner)</h4>
                    <p className="text-sm text-[var(--neutral-mid)]">May increase bleeding risk with prolonged use. Monitor INR closely.</p>
                  </Card>
                  <Card className="border-l-4 border-l-[var(--accent)]">
                    <h4 className="font-semibold mb-2">Alcohol</h4>
                    <p className="text-sm text-[var(--neutral-mid)]">Avoid alcohol while taking this medication as it increases risk of liver damage.</p>
                  </Card>
                  <Card className="border-l-4 border-l-[var(--accent)]">
                    <h4 className="font-semibold mb-2">Other Paracetamol-Containing Products</h4>
                    <p className="text-sm text-[var(--neutral-mid)]">Do not combine with other cold/flu medications containing paracetamol to avoid overdose.</p>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'storage' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Storage Instructions</h3>
                <ul className="space-y-3 text-[var(--neutral-mid)]">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[var(--primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>Store at room temperature between 20-25°C (68-77°F)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[var(--primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    <span>Keep away from direct sunlight and moisture</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[var(--primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>Keep out of reach of children and pets</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-[var(--primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    <span>Do not use after expiration date printed on package</span>
                  </li>
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="mb-8">
                  <h3 className="text-2xl font-semibold mb-4">Customer Reviews</h3>
                  <div className="flex items-center gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-[var(--primary)] mb-2">{product.rating}</div>
                      <div className="flex mb-2">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-[var(--accent)]' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-sm text-[var(--neutral-mid)]">{product.reviews} reviews</p>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[5, 4, 3, 2, 1].map((stars) => (
                        <div key={stars} className="flex items-center gap-3">
                          <span className="text-sm w-12">{stars} star</span>
                          <div className="flex-1 h-2 bg-[var(--grey-2)] rounded-full overflow-hidden">
                            <div className="h-full bg-[var(--accent)]" style={{ width: `${stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 5 : stars === 2 ? 4 : 2}%` }}></div>
                          </div>
                          <span className="text-sm text-[var(--neutral-mid)] w-12">{stars === 5 ? 87 : stars === 4 ? 25 : stars === 3 ? 6 : stars === 2 ? 4 : 2}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    { name: 'John D.', rating: 5, date: '2026-04-10', review: 'Works great for headaches. No side effects for me. Good value for the price.' },
                    { name: 'Sarah M.', rating: 5, date: '2026-04-05', review: 'My go-to pain reliever. Gentle on my stomach unlike ibuprofen. Always keep this in my medicine cabinet.' },
                    { name: 'Michael K.', rating: 4, date: '2026-03-28', review: 'Effective for fever and pain. Takes about 30 minutes to work but provides good relief for 4-5 hours.' }
                  ].map((review, i) => (
                    <Card key={i}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold">{review.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg key={i} className={`w-4 h-4 ${i < review.rating ? 'text-[var(--accent)]' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-xs text-[var(--neutral-mid)]">{review.date}</span>
                          </div>
                        </div>
                        <Badge variant="success">Verified Purchase</Badge>
                      </div>
                      <p className="text-[var(--neutral-mid)]">{review.review}</p>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <section className="py-16 bg-[var(--grey-1)] -mx-6 px-6">
          <div className="max-w-[1440px] mx-auto">
            <h2 className="text-3xl font-display mb-8">Customers Also Bought</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <Card key={item.id} hover>
                  <img src={item.image} alt={item.name} className="w-full aspect-square object-cover rounded-lg bg-white mb-4" />
                  <p className="text-xs text-[var(--neutral-mid)] mb-1">{item.brand}</p>
                  <h3 className="font-semibold mb-2 line-clamp-2">{item.name}</h3>
                  <p className="text-xl font-bold text-[var(--primary)] mb-3">${item.price}</p>
                  <Button size="sm" className="w-full">Add to Cart</Button>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
