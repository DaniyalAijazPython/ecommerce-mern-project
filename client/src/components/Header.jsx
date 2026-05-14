import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, MessageSquare, Heart, ShoppingCart, Menu, ChevronDown, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import logo from '../assets/Layout/Brand/logo-colored.png';
import flagDE from '../assets/Layout1/Image/flags/DE@2x.png';

const Header = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <header className="bg-white border-b border-shade-border lg:sticky top-0 z-50 shadow-sm">
      {/* Top Header */}
      <div className="container py-4 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Brand" className="h-[46px]" />
        </Link>

        <form onSubmit={handleSearch} className="flex-1 max-w-2xl flex border-2 border-primary rounded-lg overflow-hidden">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 outline-none"
          />
          <div className="flex items-center border-l px-4 py-2 bg-white cursor-pointer hover:bg-gray-50">
            <span className="text-sm">All category</span>
            <ChevronDown className="w-4 h-4 ml-2" />
          </div>
          <button type="submit" className="bg-primary hover:bg-primary-dark text-white px-8 py-2 font-medium transition-colors">
            Search
          </button>
        </form>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <Link to="/profile" className="flex flex-col items-center cursor-pointer text-secondary hover:text-primary transition-colors">
                <User className="w-5 h-5 mb-1" />
                <span className="text-xs">{user.name.split(' ')[0]}</span>
              </Link>
              <Link to="/messages" className="flex flex-col items-center cursor-pointer text-secondary hover:text-primary transition-colors">
                <MessageSquare className="w-5 h-5 mb-1" />
                <span className="text-xs">Message</span>
              </Link>
              <Link to="/orders" className="flex flex-col items-center cursor-pointer text-secondary hover:text-primary transition-colors">
                <Heart className="w-5 h-5 mb-1" />
                <span className="text-xs">Orders</span>
              </Link>
              <button onClick={logout} className="flex flex-col items-center cursor-pointer text-secondary hover:text-primary transition-colors">
                <LogOut className="w-5 h-5 mb-1" />
                <span className="text-xs">Logout</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="flex flex-col items-center cursor-pointer text-secondary hover:text-primary transition-colors">
              <User className="w-5 h-5 mb-1" />
              <span className="text-xs">Sign In</span>
            </Link>
          )}

          <Link to="/cart" className="relative flex flex-col items-center cursor-pointer text-secondary hover:text-primary transition-colors">
            <ShoppingCart className="w-5 h-5 mb-1" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
            <span className="text-xs">My cart</span>
          </Link>
        </div>
      </div>

      {/* Bottom Header */}
      <div className="border-t border-shade-border bg-white overflow-x-auto lg:overflow-visible no-scrollbar">
        <div className="container py-3 flex items-center justify-between whitespace-nowrap gap-4">
          <nav className="flex items-center gap-6 font-medium text-dark">
            <Link to="/products" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Menu className="w-5 h-5" />
              <span>All category</span>
            </Link>
            <Link to="/products?category=Accessories" className="hover:text-primary transition-colors">Hot offers</Link>
            <Link to="/products?category=home-outdoor" className="hover:text-primary transition-colors">Home & Garden</Link>
            <Link to="/products?category=Apparel" className="hover:text-primary transition-colors">Clothing</Link>
            <Link to="/products?category=cameras" className="hover:text-primary transition-colors">Cameras</Link>
            <div className="flex items-center gap-1 cursor-pointer hover:text-primary transition-colors">
              <span>Help</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </nav>

          <div className="flex items-center gap-6 font-medium text-dark">
            <div className="flex items-center gap-1 cursor-pointer">
              <span>English, USD</span>
              <ChevronDown className="w-4 h-4 text-secondary" />
            </div>
            <div className="flex items-center gap-1 cursor-pointer">
              <span>Ship to</span>
              <img src={flagDE} alt="DE" className="w-5 h-3 rounded-sm shadow-sm" />
              <ChevronDown className="w-4 h-4 text-secondary" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
