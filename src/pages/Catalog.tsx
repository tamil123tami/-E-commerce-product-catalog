import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';

export const Catalog: React.FC = () => {
  const { products } = useApp();
  
  // Local filter states
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(400);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState('featured');

  // Extract all categories from products list
  const categories = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.category)));
  }, [products]);

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // Filter products list based on inputs
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase()) ||
          product.description.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const matchesPrice = (product.discountPrice || product.price) <= maxPrice;
        const matchesRating = product.rating >= minRating;
        return matchesSearch && matchesCategory && matchesPrice && matchesRating;
      })
      .sort((a, b) => {
        const aFinalPrice = a.discountPrice || a.price;
        const bFinalPrice = b.discountPrice || b.price;

        if (sortBy === 'price-asc') return aFinalPrice - bFinalPrice;
        if (sortBy === 'price-desc') return bFinalPrice - aFinalPrice;
        if (sortBy === 'rating') return b.rating - a.rating;
        // Default: featured
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, search, selectedCategories, maxPrice, minRating, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategories([]);
    setMaxPrice(400);
    setMinRating(0);
    setSortBy('featured');
  };

  return (
    <div className="container" style={{ paddingBottom: '60px' }}>
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-content">
          <span 
            className="badge badge-accent" 
            style={{ marginBottom: '16px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <Sparkles size={12} /> Exquisite New Arrivals
          </span>
          <h1 className="hero-title">
            Elevate Your Daily <span className="gradient-text">Lifestyle</span>
          </h1>
          <p className="hero-subtitle">
            Discover our carefully curated selection of high-end electronics, modern accessories, fine jewelry, and stylish apparel. Crafted for minimalists who demand maximal quality.
          </p>
          <a href="#shop-start" className="btn btn-primary">
            Explore Collection
          </a>
        </div>
      </section>

      <span id="shop-start" style={{ scrollMarginTop: '100px' }}></span>

      {/* Main Catalog Layout */}
      <div className="catalog-layout">
        {/* Sidebar Filters */}
        <aside className="filters-sidebar glass">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem' }}>
              <SlidersHorizontal size={18} /> Filters
            </h3>
            <button 
              onClick={resetFilters} 
              className="btn btn-ghost" 
              style={{ padding: '4px 8px', fontSize: '0.8rem', height: 'auto' }}
            >
              Reset All
            </button>
          </div>

          {/* Category Filter */}
          <div className="filter-section">
            <h4 className="filter-title">Categories</h4>
            <div className="filter-list">
              {categories.map((cat) => (
                <label key={cat} className="filter-checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => handleCategoryToggle(cat)}
                  />
                  <span className="checkbox-custom"></span>
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="filter-section">
            <h4 className="filter-title">Max Price</h4>
            <div className="price-range-slider">
              <input
                type="range"
                min="0"
                max="400"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="range-inputs"
              />
              <div className="price-values">
                <span>$0</span>
                <span style={{ color: 'var(--accent)', fontWeight: 600 }}>${maxPrice}</span>
              </div>
            </div>
          </div>

          {/* Rating Filter */}
          <div className="filter-section">
            <h4 className="filter-title">Minimum Rating</h4>
            <div className="filter-list">
              {[4.5, 4.0, 3.5, 0].map((rating) => (
                <label key={rating} className="filter-checkbox-label" style={{ display: 'flex', alignItems: 'center' }}>
                  <input
                    type="radio"
                    name="rating-filter"
                    checked={minRating === rating}
                    onChange={() => setMinRating(rating)}
                    style={{ marginRight: '8px', accentColor: 'var(--accent)' }}
                  />
                  {rating === 0 ? 'All Ratings' : `${rating}+ Stars`}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main>
          {/* Toolbar */}
          <div className="toolbar">
            <div className="search-wrapper">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search products..."
                className="search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <label htmlFor="sort-select" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Sort by:</label>
              <select
                id="sort-select"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-secondary)' }}>
              <h3>No products found</h3>
              <p style={{ marginTop: '8px' }}>Try adjusting your search keywords or filter values.</p>
              <button onClick={resetFilters} className="btn btn-primary" style={{ marginTop: '20px' }}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
