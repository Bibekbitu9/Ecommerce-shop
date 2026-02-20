import React, { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockData';
import { Filter } from 'lucide-react';
import './Shop.css';

const categories = ['All', 'Dresses', 'Tops', 'Handbags', 'Accessories'];

const Shop = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortOrder, setSortOrder] = useState('newest');

    const filteredAndSortedProducts = useMemo(() => {
        let result = [...mockProducts];

        // Filter
        if (selectedCategory !== 'All') {
            result = result.filter(p => p.category === selectedCategory);
        }

        // Sort
        switch (sortOrder) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
            default:
                // Mock new arrivals first
                result.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
                break;
        }

        return result;
    }, [selectedCategory, sortOrder]);

    return (
        <div className="shop-page container">
            <div className="shop-header">
                <h1>Shop Collection</h1>
                <p>Explore our latest arrivals and timeless classics.</p>
            </div>

            <div className="shop-layout">
                {/* Sidebar Filters */}
                <aside className="shop-sidebar">
                    <div className="filter-group">
                        <h3 className="filter-title">
                            <Filter size={18} style={{ marginRight: '8px' }} />
                            Categories
                        </h3>
                        <ul className="category-list">
                            {categories.map(cat => (
                                <li key={cat}>
                                    <button
                                        className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                                        onClick={() => setSelectedCategory(cat)}
                                    >
                                        {cat}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="shop-content">
                    <div className="shop-controls">
                        <span className="results-count">
                            Showing {filteredAndSortedProducts.length} results
                        </span>
                        <div className="sort-control">
                            <label htmlFor="sort">Sort by: </label>
                            <select
                                id="sort"
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                                className="sort-select"
                            >
                                <option value="newest">Newest Arrivals</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {filteredAndSortedProducts.length > 0 ? (
                        <div className="product-grid">
                            {filteredAndSortedProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <p>No products found in this category.</p>
                            <button className="btn-secondary" onClick={() => setSelectedCategory('All')}>
                                Clear Filters
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Shop;
