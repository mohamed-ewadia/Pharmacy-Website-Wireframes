import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';

export function Products() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100]);

  const products = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: ['Paracetamol 500mg', 'Vitamin D3 1000 IU', 'Omega-3 Fish Oil', 'Probiotic Complex', 'Multivitamin Plus', 'Calcium & Magnesium'][i % 6],
    brand: ['GenericHealth', 'VitaPlus', 'HealthPro', 'DigestWell', 'NutriCore', 'WellnessRx'][i % 6],
    category: ['Pain Relief', 'Vitamins', 'Vitamins', 'Vitamins', 'Vitamins', 'Vitamins'][i % 6],
    price: [12.99, 24.99, 32.99, 29.99, 19.99, 27.99][i % 6],
    originalPrice: i % 3 === 0 ? [15.99, 29.99, 39.99, 34.99, 24.99, 32.99][i % 6] : null,
    rating: 4.5,
    reviews: Math.floor(Math.random() * 200) + 20,
    stock: ['In Stock', 'In Stock', 'Low Stock', 'In Stock', 'Rx Required'][i % 5],
    image: 'https://images.unsplash.com/photo-1677167643883-b4c703a5da35?w=400'
  }));

  const categories = [
    { name: 'Vitamins', count: 145 },
    { name: 'Pain Relief', count: 89 },
    { name: 'Skin Care', count: 213 },
    { name: 'Baby & Mom', count: 167 },
    { name: 'Chronic Conditions', count: 124 },
    { name: 'First Aid', count: 98 }
  ];

  const brands = [
    { name: 'GenericHealth', count: 234 },
    { name: 'VitaPlus', count: 156 },
    { name: 'HealthPro', count: 189 },
    { name: 'DigestWell', count: 98 },
    { name: 'NutriCore', count: 167 },
    { name: 'WellnessRx', count: 142 }
  ];

  return (
    <div className="bg-[var(--grey-1)] min-h-screen">
      <div className="max-w-[1440px] mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-[var(--neutral-mid)]">
          <Link to="/" className="hover:text-[var(--primary)]">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[var(--neutral-dark)]">Products</span>
        </div>

        {/* Top Bar */}
        <div className="bg-white rounded-lg p-4 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap flex-1">
            <p className="text-[var(--neutral-mid)]">
              Showing <span className="font-semibold text-[var(--neutral-dark)]">1–12</span> of{' '}
              <span className="font-semibold text-[var(--neutral-dark)]">148</span> products
            </p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <select className="px-4 py-2 border border-[var(--border)] rounded-lg bg-white flex-1 md:flex-initial">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
              <option>Best Rated</option>
            </select>
            <button
              className="md:hidden px-4 py-2 border border-[var(--border)] rounded-lg bg-white"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters */}
          <div className={`${filtersOpen ? 'block' : 'hidden'} md:block md:w-[280px] flex-shrink-0`}>
            <div className="bg-white rounded-lg p-6 sticky top-24 space-y-8">
              {/* Search */}
              <div>
                <label className="block mb-2 font-semibold">Search Products</label>
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full px-4 py-2 border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
                />
              </div>

              {/* Category Filter */}
              <div>
                <h4 className="font-semibold mb-3">Category</h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat.name} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-[var(--border)]" />
                      <span className="text-sm">{cat.name}</span>
                      <span className="text-xs text-[var(--neutral-mid)] ml-auto">({cat.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div>
                <h4 className="font-semibold mb-3">Brand</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {brands.map((brand) => (
                    <label key={brand.name} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-[var(--border)]" />
                      <span className="text-sm">{brand.name}</span>
                      <span className="text-xs text-[var(--neutral-mid)] ml-auto">({brand.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="font-semibold mb-3">Price Range</h4>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-[var(--neutral-mid)] mt-2">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>

              {/* Availability */}
              <div>
                <h4 className="font-semibold mb-3">Availability</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-[var(--border)]" defaultChecked />
                    <span className="text-sm">In Stock</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-[var(--border)]" />
                    <span className="text-sm">Prescription Required</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-[var(--border)]" defaultChecked />
                    <span className="text-sm">OTC Only</span>
                  </label>
                </div>
              </div>

              <button className="text-[var(--error)] text-sm font-medium hover:underline">
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="h-full flex flex-col" hover>
                  <div className="relative mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full aspect-square object-cover rounded-lg bg-white"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge variant={
                        product.stock === 'In Stock' ? 'success' :
                        product.stock === 'Low Stock' ? 'warning' :
                        'info'
                      }>
                        {product.stock}
                      </Badge>
                    </div>
                    <button className="absolute top-2 left-2 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-[var(--primary)] hover:text-white transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>

                  <p className="text-xs text-[var(--neutral-mid)] mb-1">{product.brand}</p>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-[var(--primary)]">{product.name}</h3>
                  </Link>

                  <div className="flex items-center gap-1 mb-3">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-[var(--accent)]' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs text-[var(--neutral-mid)]">({product.reviews})</span>
                  </div>

                  <div className="mt-auto">
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-2xl font-bold text-[var(--primary)]">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-[var(--neutral-mid)] line-through">${product.originalPrice}</span>
                      )}
                    </div>
                    <Button size="sm" className="w-full">Add to Cart</Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center items-center gap-2">
              <button className="px-4 py-2 border border-[var(--border)] rounded-lg hover:bg-white transition-colors">
                Previous
              </button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    page === 1
                      ? 'bg-[var(--primary)] text-white'
                      : 'border border-[var(--border)] hover:bg-white'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="px-4 py-2 border border-[var(--border)] rounded-lg hover:bg-white transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
