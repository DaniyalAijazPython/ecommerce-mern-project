import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, Heart, MessageSquare, ShoppingBag, ShieldCheck, Globe, ChevronRight, Check, Loader } from 'lucide-react';
import { fetchProduct } from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { user } = useAuth();

  const [product, setProduct]       = useState(null);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [selectedThumb, setSelectedThumb] = useState(0);
  const [qty, setQty]               = useState(1);
  const [adding, setAdding]         = useState(false);
  const [addedMsg, setAddedMsg]     = useState('');

  useEffect(() => {
    setLoading(true);
    fetchProduct(id)
      .then(({ data }) => setProduct(data))
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) { navigate('/login'); return; }
    try {
      setAdding(true);
      await addItem(product._id, qty);
      setAddedMsg('Added to cart!');
      setTimeout(() => setAddedMsg(''), 2500);
    } catch {
    } finally {
      setAdding(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <Loader className="animate-spin text-primary w-8 h-8" />
    </div>
  );

  if (error) return (
    <div className="container py-12 text-center">
      <p className="text-red-500 mb-4">{error}</p>
      <Link to="/products" className="text-primary hover:underline">← Back to products</Link>
    </div>
  );

  // Use the single image as gallery (could extend to multiple images in schema)
  const thumbnails = [product.image];

  return (
    <div className="container py-4">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[#8B96A5] text-sm mb-6">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to={`/products?category=${product.category}`} className="hover:text-primary transition-colors capitalize">{product.category}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-[#1C1C1C] truncate max-w-[200px]">{product.name}</span>
      </div>

      {/* Main Content Card */}
      <div className="bg-white border border-[#DEE2E7] rounded-lg p-5 lg:p-8 flex flex-col lg:flex-row gap-8 mb-8 shadow-sm">
        {/* Gallery */}
        <div className="lg:w-[400px] flex-shrink-0">
          <div className="border border-[#DEE2E7] rounded-lg p-8 mb-4 flex items-center justify-center bg-[#F7F7F7] aspect-square overflow-hidden group">
            <img
              src={thumbnails[selectedThumb]}
              alt={product.name}
              className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar">
            {thumbnails.map((img, i) => (
              <div
                key={i}
                className={`w-[56px] h-[56px] border rounded-md cursor-pointer flex items-center justify-center p-1 bg-[#F7F7F7] hover:border-primary transition-colors ${selectedThumb === i ? 'border-primary shadow-sm' : 'border-[#DEE2E7]'}`}
                onClick={() => setSelectedThumb(i)}
              >
                <img src={img} alt={`thumb-${i}`} className="max-w-[85%] max-h-[85%] object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1">
          <div className="flex items-center gap-2 text-[#00B517] mb-2">
            <Check size={20} />
            <span className="text-sm font-medium">{product.stock > 0 ? 'In stock' : 'Out of stock'}</span>
          </div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#1C1C1C] mb-4">{product.name}</h1>

          {/* Ratings */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              {Array(5).fill(0).map((_, i) => (
                <Star key={i} size={16} className={i < Math.round(product.rating / 2) ? 'fill-[#FF9017] text-[#FF9017]' : 'text-[#D1D3D3]'} />
              ))}
              <span className="text-[#FF9017] text-sm ml-1">{product.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-[#8B96A5] text-sm">
              <MessageSquare size={16} />
              <span>Reviews</span>
            </div>
            <div className="flex items-center gap-1 text-[#8B96A5] text-sm">
              <ShoppingBag size={16} />
              <span>{product.orders} sold</span>
            </div>
          </div>

          {/* Price */}
          <div className="bg-[#FFF0DF] p-4 rounded-lg flex flex-wrap gap-8 items-center mb-6">
            <div className="flex flex-col">
              <span className="text-xl lg:text-3xl font-bold text-[#FA3434]">${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <span className="text-[#8B96A5] line-through text-sm">${product.oldPrice.toFixed(2)}</span>
              )}
            </div>
          </div>

          {/* Meta */}
          <div className="space-y-4 mb-8">
            {[
              ['Brand', product.brand || 'N/A'],
              ['Category', product.category],
              ['Shipping', product.shipping],
              ['Stock', `${product.stock} units`],
            ].map(([key, val]) => (
              <div key={key} className="grid grid-cols-4 gap-4 text-sm border-t border-[#DEE2E7] pt-4 first:border-0 first:pt-0">
                <span className="text-[#8B96A5]">{key}:</span>
                <span className="col-span-3 text-[#505050] capitalize">{val}</span>
              </div>
            ))}
          </div>

          <p className="text-[#505050] text-sm leading-relaxed mb-6">{product.description}</p>

          <div className="h-[1px] bg-[#DEE2E7] mb-6" />

          {/* Qty + Add to Cart */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center border border-[#DEE2E7] rounded-lg overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-3 hover:bg-shade text-lg font-bold">−</button>
              <span className="px-5 py-3 font-semibold">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-4 py-3 hover:bg-shade text-lg font-bold">+</button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={adding || product.stock === 0}
              className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-bold transition-colors disabled:opacity-60"
            >
              {adding ? <Loader size={18} className="animate-spin" /> : <ShoppingBag size={18} />}
              {adding ? 'Adding...' : 'Add to cart'}
            </button>
            {addedMsg && <span className="text-[#00B517] font-semibold text-sm">{addedMsg}</span>}
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-[#DEE2E7]">
            <div className="flex items-center gap-2 text-[#8B96A5] text-sm">
              <ShieldCheck size={18} className="text-[#00B517]" />
              Secure payment
            </div>
            <div className="flex items-center gap-2 text-[#8B96A5] text-sm">
              <Globe size={18} className="text-primary" />
              Worldwide shipping
            </div>
          </div>
        </div>
      </div>

      {/* Back link */}
      <Link to="/products" className="text-primary hover:underline text-sm">← Back to products</Link>
    </div>
  );
};

export default ProductDetails;
