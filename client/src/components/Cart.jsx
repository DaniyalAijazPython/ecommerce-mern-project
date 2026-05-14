import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, ShieldCheck, Truck, MessageSquare, Loader, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, subtotal, updateItem, removeItem, emptyCart } = useCart();

  const discount = 60.00;
  const tax = 14.00;
  const total = Math.max(0, subtotal - discount + tax);

  if (!user) {
    return (
      <div className="container py-16 text-center">
        <ShoppingCart className="w-16 h-16 text-[#DEE2E7] mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Please sign in to view your cart</h2>
        <Link to="/login" className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors inline-block mt-4">
          Sign In
        </Link>
      </div>
    );
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="container py-16 text-center">
        <ShoppingCart className="w-16 h-16 text-[#DEE2E7] mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Your cart is empty</h2>
        <Link to="/products" className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors inline-block mt-4">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-6">
      <h1 className="text-2xl font-bold text-[#1C1C1C] mb-6">My cart ({cart.items.length})</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          <div className="bg-white border border-[#DEE2E7] rounded-lg overflow-hidden">
            {cart.items.map((item, index) => (
              <div key={item._id} className={`p-4 lg:p-6 flex flex-col sm:flex-row gap-4 lg:gap-6 ${index !== cart.items.length - 1 ? 'border-b border-[#DEE2E7]' : ''}`}>
                <div
                  className="w-[80px] h-[80px] lg:w-[100px] lg:h-[100px] border border-[#DEE2E7] rounded-lg p-3 flex items-center justify-center bg-[#F7F7F7] flex-shrink-0 cursor-pointer overflow-hidden group"
                  onClick={() => navigate(`/products/${item.product?._id || item.product}`)}
                >
                  <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                </div>

                <div className="flex-1 flex flex-col md:flex-row justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3
                      className="font-semibold text-[#1C1C1C] hover:text-primary cursor-pointer transition-colors max-w-md"
                      onClick={() => navigate(`/products/${item.product?._id || item.product}`)}
                    >
                      {item.name}
                    </h3>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => removeItem(item.product?._id || item.product)}
                        className="px-3 py-1.5 border border-[#DEE2E7] rounded-md text-[#FA3434] text-xs font-semibold hover:bg-[#FFF0F0] transition-colors flex items-center gap-1.5"
                      >
                        <Trash2 size={12} /> Remove
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3 min-w-[120px]">
                    <span className="text-lg font-bold text-[#1C1C1C]">${(item.price * item.qty).toFixed(2)}</span>
                    <div className="flex items-center border border-[#DEE2E7] rounded-md overflow-hidden">
                      <button
                        onClick={() => updateItem(item.product?._id || item.product, item.qty - 1)}
                        className="px-3 py-1.5 hover:bg-shade text-sm font-bold"
                      >−</button>
                      <span className="px-4 py-1.5 text-sm font-semibold">{item.qty}</span>
                      <button
                        onClick={() => updateItem(item.product?._id || item.product, item.qty + 1)}
                        className="px-3 py-1.5 hover:bg-shade text-sm font-bold"
                      >+</button>
                    </div>
                    <span className="text-xs text-[#8B96A5]">${item.price.toFixed(2)} each</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-[#DEE2E7]">
            <Link to="/products" className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-lg font-bold hover:bg-primary-dark transition-colors">
              <ArrowLeft size={18} /> Back to shop
            </Link>
            <button onClick={emptyCart} className="text-[#FA3434] font-bold hover:underline">Remove all</button>
          </div>

          <div className="flex flex-wrap gap-6 py-4">
            {[
              { Icon: ShieldCheck, label: 'Secure Payment', sub: 'SSL Encrypted checkout' },
              { Icon: MessageSquare, label: 'Customer Support', sub: '24/7 live support' },
              { Icon: Truck, label: 'Free Delivery', sub: 'On orders over $50' },
            ].map(({ Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#DEE2E7] flex items-center justify-center text-[#8B96A5]">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-[#1C1C1C] font-semibold text-sm">{label}</p>
                  <p className="text-[#8B96A5] text-xs">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:w-[280px] space-y-4">
          <div className="bg-white border border-[#DEE2E7] rounded-lg p-5">
            <p className="text-[#505050] text-sm mb-3">Have a coupon?</p>
            <div className="flex border border-[#DEE2E7] rounded-md overflow-hidden">
              <input type="text" placeholder="Add coupon" className="flex-1 px-3 py-2 outline-none text-sm" />
              <button className="bg-white border-l border-[#DEE2E7] px-4 py-2 text-primary font-bold text-sm hover:bg-shade transition-colors">Apply</button>
            </div>
          </div>

          <div className="bg-white border border-[#DEE2E7] rounded-lg p-5 shadow-sm">
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-[#505050]">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#FA3434]">
                <span>Discount:</span>
                <span>- ${discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#00B517]">
                <span>Tax:</span>
                <span>+ ${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="h-[1px] bg-[#DEE2E7] mb-4" />
            <div className="flex justify-between text-lg font-bold text-[#1C1C1C] mb-6">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-[#00B517] hover:bg-[#00A015] text-white py-4 rounded-lg font-bold text-lg transition-colors shadow-lg"
          >
            Checkout
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
