import React, { useState } from 'react';
import { ArrowLeft, ShoppingCart, Star, Menu, X } from 'lucide-react';

const WaterClosetsPage = ({ cart, setCart, onBack }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Water Closet Products
  const waterClosetProducts = [
    {
      id: 1,
      name: "CC Delux Water Closet",
      price: 45000,
      originalPrice: 52000,
      imageUrl: "/images/CC Delux Water Closet.png",
      rating: 4.6,
      reviewCount: 67,
      discountPercentage: 13,
      description: "Classic two-piece water closet with rounded bowl and rectangular tank"
    },
    {
      id: 2,
      name: "SD Delux Water Closet",
      price: 48000,
      originalPrice: 55000,
      imageUrl: "/images/SD Delux Water Closet.png",
      rating: 4.7,
      reviewCount: 89,
      discountPercentage: 13,
      description: "Modern one-piece water closet with sleek, seamless design"
    },
    {
      id: 3,
      name: "BT Delux Water Closet",
      price: 42000,
      originalPrice: 48000,
      imageUrl: "/images/BT Delux Water Closet.png",
      rating: 4.5,
      reviewCount: 78,
      discountPercentage: 13,
      description: "Compact two-piece water closet with traditional rounded design"
    },
    {
      id: 4,
      name: "Italica Water Closet",
      price: 55000,
      originalPrice: 62000,
      imageUrl: "/images/Italica Water Closet.png",
      rating: 4.8,
      reviewCount: 112,
      discountPercentage: 11,
      description: "Contemporary water closet with distinctive square bowl design"
    },
    {
      id: 5,
      name: "Euro 1 Delux Water Closet",
      price: 46000,
      originalPrice: 53000,
      imageUrl: "/images/SQ Delux Water Closet.png",
      rating: 4.6,
      reviewCount: 95,
      discountPercentage: 13,
      description: "Classic European-style water closet with rounded bowl"
    },
    {
      id: 6,
      name: "Dina Water Closet",
      price: 52000,
      originalPrice: 59000,
      imageUrl: "/images/Dina Water Closet.png",
      rating: 4.9,
      reviewCount: 134,
      discountPercentage: 12,
      description: "Modern skirted one-piece water closet with minimalist design"
    }
  ];

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const goBack = () => {
    if (onBack) {
      onBack();
    } else {
      window.history.back();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section */}
            <div className="flex items-center space-x-4">
              <button
                onClick={goBack}
                className="flex items-center space-x-2 text-slate-700 hover:text-blue-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">Back</span>
              </button>
              <div className="flex flex-col">
                <div className="text-3xl font-bold text-[#25378C] tracking-wide">
                  Kodikara
                </div>
                <div className="text-xs font-semibold text-[#25378C] tracking-[0.2em] -mt-1">
                  ENTERPRISES
                </div>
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
                <ShoppingCart className="w-6 h-6 text-slate-700 hover:text-blue-600 cursor-pointer transition-colors" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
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

      {/* Page Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Water Closets
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Premium toilets and commode systems for modern bathrooms. Choose from our extensive collection of high-quality water closets.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {waterClosetProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                {/* Product Image */}
                <div className="relative overflow-hidden aspect-square bg-white">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.discountPercentage && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                      -{product.discountPercentage}%
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  
                  <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-slate-500 ml-2">({product.reviewCount})</span>
                  </div>
                  
                  <div className="flex flex-col space-y-2 mb-6">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-blue-600">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                    {product.originalPrice && (
                      <span className="text-sm text-slate-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                  
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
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

export default WaterClosetsPage;
