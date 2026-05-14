import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CreditCard, Loader } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; 

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, subtotal, emptyCart } = useCart();
  const { user } = useAuth(); 
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    address: '',
    city: '',
    zip: '',
    phone: ''
  });

  const total = subtotal - 60 + 14;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user || !user._id) {
      alert("Please log in to place an order");
      return;
    }

    setLoading(true);

    const orderData = {
      userId: user._id,
      orderItems: cart.items,
      shippingAddress: formData,
      totalPrice: total
    };

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      const data = await response.json();

      if (response.ok) {
        alert('Order Placed! 📦');
        emptyCart();
        navigate('/orders');
      } else {
        alert(`Error: ${data.message || 'Failed to place order'}`);
      }
    } catch (err) {
      console.error("Checkout crash:", err);
      alert("Network error. Please ensure your server is running.");
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className="container py-8 max-w-5xl px-4">
      <button 
        onClick={() => navigate('/cart')}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 transition-colors"
      >
        <ChevronLeft size={20} /> Back to cart
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Shipping Form */}
        <form onSubmit={handleSubmit} className="flex-1 space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-6">Shipping Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Street Address</label>
                <input 
                  required
                  type="text"
                  placeholder="e.g. 123 Main St"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:border-blue-500"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">City</label>
                  <input 
                    required
                    type="text"
                    placeholder="Karachi"
                    className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:border-blue-500"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Zip Code</label>
                  <input 
                    required
                    type="text"
                    placeholder="75000"
                    className="w-full border border-gray-300 rounded-md px-4 py-2 outline-none focus:border-blue-500"
                    value={formData.zip}
                    onChange={(e) => setFormData({...formData, zip: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <CreditCard size={22} className="text-blue-600" /> Payment Method
            </h2>
            <p className="text-gray-500 text-sm italic">Payment will be handled securely via external gateway (Demo Mode).</p>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[#00B517] hover:bg-[#00A015] text-white py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
          >
            {loading ? <Loader className="animate-spin" /> : 'Place Order'}
          </button>
        </form>

        {/* Order Summary */}
        <div className="lg:w-[350px]">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 sticky top-24">
            <h3 className="font-bold mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Items ({cart.items.length}):</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-red-500">
                <span>Discount:</span>
                <span>-$60.00</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Tax:</span>
                <span>+$14.00</span>
              </div>
              <div className="h-[1px] bg-gray-200 my-2" />
              <div className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;