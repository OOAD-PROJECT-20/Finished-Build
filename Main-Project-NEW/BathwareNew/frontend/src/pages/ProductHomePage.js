import React, { useState, useEffect } from 'react';
import { ShoppingCart, ArrowRight, Menu, X } from 'lucide-react';
import axios from 'axios';
import WaterClosetsPage from './WaterClosetsPage';
import BasinsPage from './BasinsPage';
import OtherProductsPage from './OtherProductsPage';
import BathroomSetsPage from './BathroomSetsPage';
import ProductsPage from './ProductsPage';
import CartCheckoutPage from './CartCheckoutPage';
import './ShopPages.css';

const ProductHomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState('home');
  const [userId, setUserId] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  // Get current user ID from localStorage
  useEffect(() => {
    const getCurrentUserId = async () => {
      try {
        const username = localStorage.getItem('username');
        
        if (username) {
          const response = await axios.get(`http://localhost:8080/api/admin/users/search?name=${encodeURIComponent(username)}`);
          
          if (response.data && response.data.length > 0) {
            const user = response.data.find(u => u.username === username);
            
            if (user) {
              setUserId(user.userId);
              // Fetch cart count
              fetchCartCount(user.userId);
            }
          }
        } else {
          // Fallback to guest user ID if not logged in
          setUserId(3);
          fetchCartCount(3);
        }
      } catch (error) {
        console.error('Error fetching user ID:', error);
        setUserId(3); // Fallback
        fetchCartCount(3);
      }
    };

    getCurrentUserId();
  }, []);

  // Fetch cart count from backend
  const fetchCartCount = async (uid) => {
    try {
      const response = await axios.get(`http://localhost:8080/checkout/cart/${uid}`);
      const totalQuantity = response.data.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalQuantity);
    } catch (error) {
      console.error('Error fetching cart count:', error);
    }
  };

  // Add to cart function that calls backend API
  const addToCart = async (product) => {
    if (!userId) {
      alert('Please login to add items to cart');
      return;
    }

    try {
      // Call backend API to add product to cart
      await axios.post(`http://localhost:8080/checkout/cart/add`, null, {
        params: {
          userId: userId,
          productId: product.id,
          quantity: 1
        }
      });

      // Update cart count
      fetchCartCount(userId);
      
      alert(`${product.name} added to cart!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add item to cart. Please try again.');
    }
  };

  // Render different pages based on currentPage state
  if (currentPage === 'cart') {
    return <CartCheckoutPage onBack={() => {
      setCurrentPage('home');
      if (userId) fetchCartCount(userId);
    }} />;
  }
  
  if (currentPage === 'water-closets') {
    return <WaterClosetsPage 
      onBack={() => setCurrentPage('home')} 
      onAddToCart={addToCart}
      cartCount={cartCount}
    />;
  }
  
  if (currentPage === 'basins') {
    return <BasinsPage 
      onBack={() => setCurrentPage('home')} 
      onAddToCart={addToCart}
      cartCount={cartCount}
    />;
  }
  
  if (currentPage === 'other-products') {
    return <OtherProductsPage 
      onBack={() => setCurrentPage('home')} 
      onAddToCart={addToCart}
      cartCount={cartCount}
    />;
  }
  
  if (currentPage === 'bathroom-sets') {
    return <BathroomSetsPage 
      onBack={() => setCurrentPage('home')} 
      onAddToCart={addToCart}
      cartCount={cartCount}
    />;
  }
  
  if (currentPage === 'products') {
    return <ProductsPage 
      onBack={() => setCurrentPage('home')} 
      onAddToCart={addToCart}
      cartCount={cartCount}
    />;
  }

  return (
    <div className="shop-container">
      {/* Header */}
      <header className="shop-header">
        <div className="shop-header-content">
          <div className="shop-header-inner">
            {/* Logo Section */}
            <div className="shop-logo-section">
              <div className="shop-logo">
                <div className="shop-logo-main">Kodikara</div>
                <div className="shop-logo-sub">ENTERPRISES</div>
              </div>
              <div className="shop-tagline">Premium Bathware Solutions</div>
            </div>

            {/* Desktop Navigation */}
            <nav className="shop-nav">
              <a href="#" className="shop-nav-link">Home</a>
              <a href="#" className="shop-nav-link">Products</a>
              <a href="#" className="shop-nav-link">About</a>
              <a href="#" className="shop-nav-link">Contact</a>
            </nav>

            {/* Cart & Mobile Menu */}
            <div className="shop-actions">
              <button onClick={() => setCurrentPage('cart')} className="shop-cart-button">
                <ShoppingCart className="w-6 h-6" />
                <span className="hidden sm:block text-sm font-medium">Cart</span>
                {cartCount > 0 && <span className="shop-cart-count">{cartCount}</span>}
              </button>
              <button className="shop-menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="shop-mobile-menu">
            <a href="#">Home</a>
            <a href="#">Products</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="shop-hero">
        <div className="shop-hero-bg">
          <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1920&h=1080&fit=crop" alt="Modern Bathroom" />
          <div className="shop-hero-overlay"></div>
        </div>
        
        <div className="shop-hero-content">
          <h1 className="shop-hero-title">
            Transform Your
            <span className="shop-hero-gradient">Bathroom Experience</span>
          </h1>
          <p className="shop-hero-description">
            Discover our premium collection of bathware solutions, from luxury shower systems to elegant fixtures. 
            Quality meets style in every product we offer.
          </p>
          <div className="shop-hero-buttons">
            <button onClick={() => setCurrentPage('products')} className="shop-hero-cta">
              <span>Explore Collection</span>
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <div className="shop-floating shop-floating-1"></div>
        <div className="shop-floating shop-floating-2"></div>
        <div className="shop-floating shop-floating-3"></div>
      </section>

      {/* Categories Section */}
      <section className="shop-categories">
        <div className="shop-categories-inner">
          <div className="shop-categories-header">
            <h2 className="shop-categories-title">
              Explore Our
              <span className="shop-categories-subtitle">Product Categories</span>
            </h2>
            <p className="shop-categories-description">
              Discover our premium collection organized by category. Each category offers unique solutions for your bathroom needs.
            </p>
          </div>

          {/* Category Grid */}
          <div className="shop-category-grid">
            {/* Water Closets */}
            <div className="shop-category-card">
              <div className="shop-category-image-wrapper">
                <img src="/images/Water Closets Category Icon.png" alt="Water Closets" className="shop-category-image" />
                <div className="shop-category-overlay"></div>
                <div className="shop-category-hover-overlay" style={{background: 'linear-gradient(to right, rgba(37, 99, 235, 0.2), transparent)'}}></div>
                <div className="shop-category-content">
                  <div className="shop-category-badge">
                    <div className="shop-category-dot" style={{background: '#60a5fa'}}></div>
                    <span className="shop-category-label" style={{color: '#93c5fd'}}>Premium Collection</span>
                  </div>
                  <h3 className="shop-category-name">Water Closets</h3>
                  <p className="shop-category-desc">Premium toilets and commode systems for modern bathrooms</p>
                  <button onClick={() => setCurrentPage('water-closets')} className="shop-category-button">
                    View Collection
                  </button>
                </div>
              </div>
            </div>

            {/* Basins */}
            <div className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-3 hover:scale-[1.02]">
              <div className="aspect-[4/3] relative">
                <img
                  src="/images/Basins Category Icon.png"
                  alt="Basins"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="flex items-center mb-3">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                    <span className="text-cyan-300 font-semibold text-sm uppercase tracking-wider">Elegant Design</span>
                  </div>
                  <h3 className="text-4xl font-bold mb-3">Basins</h3>
                  <p className="text-lg mb-6 opacity-90 leading-relaxed">Elegant wash basins and sinks for every style</p>
                  <button
                    onClick={() => setCurrentPage('basins')}
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                  >
                    View Collection
                  </button>
                </div>
              </div>
            </div>
                    
            {/* Bathroom Sets */}
            <div className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-3 hover:scale-[1.02]">
              <div className="aspect-[4/3] relative">
                <img
                  src="/images/Bathroom Sets Category Icon.png"
                  alt="Bathroom Sets"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="flex items-center mb-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    <span className="text-purple-300 font-semibold text-sm uppercase tracking-wider">Complete Solutions</span>
                  </div>
                  <h3 className="text-4xl font-bold mb-3">Bathroom Sets</h3>
                  <p className="text-lg mb-6 opacity-90 leading-relaxed">Complete shower systems and bathroom packages</p>
                  <button
                    onClick={() => setCurrentPage('bathroom-sets')}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                  >
                    View Collection
                  </button>
                </div>
              </div>
            </div>

            {/* Other Products */}
            <div className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-3 hover:scale-[1.02]">
              <div className="aspect-[4/3] relative">
                <img
                  src="/images/Other Products Category icon.png"
                  alt="Other Products"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="flex items-center mb-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></div>
                    <span className="text-emerald-300 font-semibold text-sm uppercase tracking-wider">Accessories</span>
                  </div>
                  <h3 className="text-4xl font-bold mb-3">Other Products</h3>
                  <p className="text-lg mb-6 opacity-90 leading-relaxed">Tiles, accessories, and miscellaneous bathroom items</p>
                  <button 
                    onClick={() => setCurrentPage('other-products')}
                    className="bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
                  >
                    View Collection
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#25378C] to-blue-800 text-white py-16 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex flex-col mb-4">
                <div className="text-2xl font-bold text-white tracking-wide">
                  Kodikara
                </div>
                <div className="text-xs font-semibold text-blue-200 tracking-[0.2em] -mt-1">
                  ENTERPRISES
                </div>
              </div>
              <p className="text-blue-200">Your trusted partner for premium bathware solutions and exceptional quality products.</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-blue-200">
                <li><a href="#" className="hover:text-white transition-colors">Water Closets</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Basins</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bathroom Sets</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Other Products</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-blue-200">
                <li><a href="#" className="hover:text-white transition-colors">Customer Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Installation Guide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Warranty</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-blue-200">
                <li>123 Colombo Road</li>
                <li>Maharagama, Western Province</li>
                <li>Sri Lanka</li>
                <li>+94 11 123 4567</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-blue-600 mt-12 pt-8 text-center text-blue-200">
            <p>&copy; 2025 Kodikara Enterprises. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProductHomePage;

