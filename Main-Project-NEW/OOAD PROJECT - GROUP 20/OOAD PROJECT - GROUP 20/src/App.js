import React, { useState } from 'react';
import { ShoppingCart, ArrowRight, Menu, X } from 'lucide-react';
import WaterClosetsPage from './WaterClosetsPage';
import BasinsPage from './BasinsPage';
import OtherProductsPage from './OtherProductsPage';
import BathroomSetsPage from './BathroomSetsPage';
import ProductsPage from './ProductsPage';
import CartPage from './CartPage';

const KodikaraEnterprisesApp = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState([
    {
      id: 1,
      name: "CC Delux Water Closet",
      price: 45000,
      originalPrice: 52000,
      category: "Water Closets",
      imageUrl: "/images/CC Delux Water Closet.png",
      rating: 4.6,
      reviewCount: 67,
      discountPercentage: 13,
      description: "Premium CC Delux water closet with modern design",
      quantity: 2
    },
    {
      id: 2,
      name: "Riyo Basin",
      price: 25000,
      originalPrice: 30000,
      category: "Basins",
      imageUrl: "/images/Riyo Basin.png",
      rating: 4.8,
      reviewCount: 45,
      discountPercentage: 17,
      description: "Elegant Riyo basin with premium finish",
      quantity: 1
    }
  ]);
  const [currentPage, setCurrentPage] = useState('home');

  // Debug function to test cart
  const testCart = () => {
    console.log('Current cart:', cart);
    console.log('Current page:', currentPage);
    setCurrentPage('cart');
  };


  // Render different pages based on currentPage state
  if (currentPage === 'cart') {
    return <CartPage cart={cart} setCart={setCart} onBack={() => setCurrentPage('home')} />;
  }
  
  if (currentPage === 'water-closets') {
    return <WaterClosetsPage cart={cart} setCart={setCart} onBack={() => setCurrentPage('home')} />;
  }
  
  if (currentPage === 'basins') {
    return <BasinsPage cart={cart} setCart={setCart} onBack={() => setCurrentPage('home')} />;
  }
  
  if (currentPage === 'other-products') {
    return <OtherProductsPage cart={cart} setCart={setCart} onBack={() => setCurrentPage('home')} />;
  }
  
  if (currentPage === 'bathroom-sets') {
    return <BathroomSetsPage cart={cart} setCart={setCart} onBack={() => setCurrentPage('home')} />;
  }
  
  if (currentPage === 'products') {
    return <ProductsPage cart={cart} setCart={setCart} onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section */}
            <div className="flex items-center space-x-4">
              <div className="flex flex-col">
                <div className="text-3xl font-bold text-[#25378C] tracking-wide">
                  Kodikara
                </div>
                <div className="text-xs font-semibold text-[#25378C] tracking-[0.2em] -mt-1">
                  ENTERPRISES
                </div>
              </div>
              <div className="hidden sm:block ml-4 border-l border-slate-300 pl-4">
                <p className="text-sm text-slate-600">Premium Bathware Solutions</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">Home</a>
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">Products</a>
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">About</a>
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
            </nav>

            {/* Cart & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button
                  onClick={() => setCurrentPage('cart')}
                  className="flex items-center space-x-2 text-slate-700 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-blue-50 cursor-pointer"
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span className="hidden sm:block text-sm font-medium">Cart</span>
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cart.reduce((total, item) => total + item.quantity, 0)}
                    </span>
                  )}
                </button>
              </div>
              <button
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <div className="px-4 py-2 space-y-1">
              <a href="#" className="block px-3 py-2 text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors">Home</a>
              <a href="#" className="block px-3 py-2 text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors">Products</a>
              <a href="#" className="block px-3 py-2 text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors">About</a>
              <a href="#" className="block px-3 py-2 text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors">Contact</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1920&h=1080&fit=crop"
            alt="Modern Bathroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight">
            Transform Your
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Bathroom Experience
            </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              Discover our premium collection of bathware solutions, from luxury shower systems to elegant fixtures. 
              Quality meets style in every product we offer.
            </p>
            <div className="flex justify-center items-center space-x-4">
              <button 
                onClick={() => setCurrentPage('products')}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300 inline-flex items-center space-x-3"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-6 h-6" />
              </button>
              <button 
                onClick={testCart}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Test Cart
              </button>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-20 w-16 h-16 bg-white/10 rounded-full blur-lg animate-bounce"></div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Explore Our
              <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Product Categories
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Discover our premium collection organized by category. Each category offers unique solutions for your bathroom needs.
            </p>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {/* Water Closets */}
            <div className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-700 transform hover:-translate-y-3 hover:scale-[1.02]">
              <div className="aspect-[4/3] relative">
                <img
                  src= "/images/Water Closets Category Icon.png"
                  alt="Water Closets"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <div className="flex items-center mb-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                    <span className="text-blue-300 font-semibold text-sm uppercase tracking-wider">Premium Collection</span>
                  </div>
                  <h3 className="text-4xl font-bold mb-3">Water Closets</h3>
                  <p className="text-lg mb-6 opacity-90 leading-relaxed">Premium toilets and commode systems for modern bathrooms</p>
              <button
                    onClick={() => setCurrentPage('water-closets')}
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
              >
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

export default KodikaraEnterprisesApp;