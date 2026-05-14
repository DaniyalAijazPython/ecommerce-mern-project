import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Newsletter from './components/Newsletter';
import HomePage from './components/HomePage';
import ProductListing from './components/ProductListing';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import Checkout from './components/checkout';
import Profile from './components/Profile';
import Messages from './components/Messages';
import Orders from './components/Orders';
import Login from './components/Login';
import Signup from './components/Signup';



function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow pb-12">
              <Routes>
                <Route path="/"              element={<HomePage />} />
                <Route path="/products"      element={<ProductListing />} />
                <Route path="/products/:id"  element={<ProductDetails />} />
                <Route path="/cart"          element={<Cart />} />
                <Route path="/profile"       element={<Profile />} />
                <Route path="/messages"      element={<Messages />} />
                <Route path="/orders"        element={<Orders />} />
                <Route path="/checkout"      element={<Checkout />} /> 
                <Route path="/login"         element={<Login />} />
                <Route path="/signup"        element={<Signup />} />
              </Routes>
            </main>
            <Newsletter />
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
