import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { ChevronRight, Grid, List, ChevronDown, Star, Heart, X, Loader } from 'lucide-react';
import { fetchProducts } from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductListing = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addItem } = useCart();
  const { user } = useAuth();

  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [total, setTotal]         = useState(0);
  const [pages, setPages]         = useState(1);
  const [viewMode, setViewMode]   = useState('grid');
  const [addingId, setAddingId]   = useState(null);

  // Filters from URL
  const currentPage    = Number(searchParams.get('page') || 1);
  const currentSearch  = searchParams.get('search') || '';
  const currentCat     = searchParams.get('category') || '';
  const currentLimit   = Number(searchParams.get('limit') || 8);

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const params = {
          page: currentPage,
          limit: currentLimit,
          search: currentSearch,
          category: currentCat,
        };
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;

        const { data } = await fetchProducts(params);
        setProducts(data.products);
        setTotal(data.total);
        setPages(data.pages);
      } catch (err) {
        setError('Failed to load products. Make sure the server is running.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [currentPage, currentSearch, currentCat, currentLimit]);

  const handlePageChange = (p) => {
    const params = Object.fromEntries(searchParams.entries());
    setSearchParams({ ...params, page: p });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (cat) => {
    setSearchParams({ category: cat, page: 1 });
  };

  const handlePriceApply = () => {
    const params = Object.fromEntries(searchParams.entries());
    setSearchParams({ ...params, minPrice: minPrice || 0, maxPrice: maxPrice || 999999, page: 1 });
  };

  const handleAddToCart = async (e, productId) => {
    e.stopPropagation();
    if (!user) { navigate('/login'); return; }
    try {
      setAddingId(productId);
      await addItem(productId, 1);
    } catch {
    } finally {
      setAddingId(null);
    }
  };

const categories = [
    { label: 'All', value: '' },
    { label: 'Clothing', value: 'Apparel' },    // Matches your "Classic T-Shirt"
    { label: 'Accessories', value: 'Accessories' }, // Matches your "Midnight Leather Watch"
    { label: 'Electronics', value: 'Electronics' },
  ];

  return (
    <div className="container py-4">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-[#8B96A5] text-sm mb-6">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-[#1C1C1C]">{currentCat || 'All Products'}</span>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <aside className="w-[240px] flex-shrink-0 space-y-2">
          {/* Category */}
          <div className="border-t border-[#DEE2E7] py-3">
            <h4 className="font-bold text-[#1C1C1C] mb-3 flex justify-between items-center">
              Category <ChevronDown className="w-4 h-4 opacity-50" />
            </h4>
            <ul className="space-y-3 text-[#505050] text-sm">
              {categories.map((cat) => (
                <li
                  key={cat.value}
                  onClick={() => handleCategoryClick(cat.value)}
                  className={`hover:text-primary cursor-pointer ${currentCat === cat.value ? 'text-primary font-medium' : ''}`}
                >
                  {cat.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Price Range */}
          <div className="border-t border-[#DEE2E7] py-3">
            <h4 className="font-bold text-[#1C1C1C] mb-3 flex justify-between items-center">
              Price range <ChevronDown className="w-4 h-4 opacity-50" />
            </h4>
            <div className="space-y-4">
              <div className="flex gap-2">
                <div className="flex-1">
                  <p className="text-[#1C1C1C] text-xs mb-1">Min</p>
                  <input
                    type="number"
                    placeholder="0"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full border border-[#DEE2E7] rounded-md px-3 py-2 text-sm outline-none focus:border-primary"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-[#1C1C1C] text-xs mb-1">Max</p>
                  <input
                    type="number"
                    placeholder="9999"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full border border-[#DEE2E7] rounded-md px-3 py-2 text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>
              <button
                onClick={handlePriceApply}
                className="w-full bg-white border border-[#DEE2E7] text-primary py-2 rounded-md text-sm font-medium hover:bg-shade transition-colors shadow-sm"
              >
                Apply
              </button>
            </div>
          </div>

          {/* Ratings */}
          <div className="border-t border-[#DEE2E7] py-3 pb-4">
            <h4 className="font-bold text-[#1C1C1C] mb-3 flex justify-between items-center">
              Ratings <ChevronDown className="w-4 h-4 opacity-50" />
            </h4>
            <div className="space-y-2">
              {[5, 4, 3, 2].map((stars) => (
                <label key={stars} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-[#DEE2E7] text-primary focus:ring-primary" />
                  <div className="flex gap-0.5">
                    {Array(5).fill(0).map((_, i) => (
                      <Star key={i} size={14} className={i < stars ? 'fill-[#FF9017] text-[#FF9017]' : 'text-[#D1D3D3]'} />
                    ))}
                  </div>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          
          {/* INSERT THE SNIPPET HERE */}
          {currentSearch && (
            <h2 className="text-xl font-semibold mb-4 text-[#1C1C1C]">
              Showing results for "{currentSearch}"
            </h2>
          )}

          {/* Top Bar (Items found / View mode) */}
          <div className="bg-white border border-[#DEE2E7] rounded-lg p-4 flex items-center justify-between mb-4">
            <span className="text-[#1C1C1C] text-sm">
              {loading ? 'Loading...' : <><span className="font-bold">{total}</span> items found</>}
            </span>
            <div className="flex items-center gap-4">
              <div className="flex border border-[#DEE2E7] rounded-md overflow-hidden">
                <div
                  className={`p-2 border-r border-[#DEE2E7] cursor-pointer transition-colors ${viewMode === 'grid' ? 'bg-[#EFF2F4]' : 'hover:bg-shade'}`}
                  onClick={() => setViewMode('grid')}
                >
                  <Grid size={18} className="text-[#1C1C1C]" />
                </div>
                <div
                  className={`p-2 cursor-pointer transition-colors ${viewMode === 'list' ? 'bg-[#EFF2F4]' : 'hover:bg-shade'}`}
                  onClick={() => setViewMode('list')}
                >
                  <List size={18} className="text-[#1C1C1C]" />
                </div>
              </div>
            </div>
          </div>

          {/* Active search / category tag */}
          {(currentSearch || currentCat) && (
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {currentSearch && (
                <div className="flex items-center gap-2 px-3 py-1.5 border border-primary rounded-md bg-white text-dark text-sm">
                  <span>Search: {currentSearch}</span>
                  <X size={14} className="cursor-pointer" onClick={() => { const p = Object.fromEntries(searchParams); delete p.search; setSearchParams(p); }} />
                </div>
              )}
              {currentCat && (
                <div className="flex items-center gap-2 px-3 py-1.5 border border-primary rounded-md bg-white text-dark text-sm">
                  <span>{currentCat}</span>
                  <X size={14} className="cursor-pointer" onClick={() => { const p = Object.fromEntries(searchParams); delete p.category; setSearchParams(p); }} />
                </div>
              )}
              <button className="text-primary text-sm hover:underline ml-2" onClick={() => setSearchParams({})}>Clear all</button>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="flex justify-center items-center h-48">
              <Loader className="animate-spin text-primary w-8 h-8" />
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-6 text-center">{error}</div>
          )}

          {/* Empty state */}
          {!loading && !error && products.length === 0 && (
            <div className="bg-white border border-[#DEE2E7] rounded-lg p-12 text-center">
              <p className="text-[#8B96A5] text-lg">No products found.</p>
              <button onClick={() => setSearchParams({})} className="mt-4 text-primary hover:underline">Browse all products</button>
            </div>
          )}

          {/* Grid / List */}
          {!loading && !error && products.length > 0 && (
            viewMode === 'list' ? (
              <div className="space-y-3">
                {products.map((product) => (
                  <div
                    key={product._id}
                    className="bg-white border border-[#DEE2E7] rounded-lg p-5 flex gap-6 hover:shadow-md transition-shadow group cursor-pointer relative"
                    onClick={() => navigate(`/products/${product._id}`)}
                  >
                    <div className="w-[180px] h-[180px] flex-shrink-0 flex items-center justify-center bg-[#F7F7F7] rounded-lg p-4 overflow-hidden">
                      <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <button
                      className="absolute right-5 top-5 w-10 h-10 border border-[#DEE2E7] rounded-md flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
                      onClick={(e) => handleAddToCart(e, product._id)}
                    >
                      {addingId === product._id ? <Loader size={16} className="animate-spin" /> : <Heart size={20} />}
                    </button>
                    <div className="flex-1 py-1">
                      <h3 className="text-[#1C1C1C] text-base font-semibold group-hover:text-primary transition-colors mb-3">{product.name}</h3>
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-xl font-bold text-[#1C1C1C]">${product.price.toFixed(2)}</span>
                        {product.oldPrice && <span className="text-[#8B96A5] line-through text-sm">${product.oldPrice.toFixed(2)}</span>}
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="flex gap-0.5">
                          {Array(5).fill(0).map((_, i) => (
                            <Star key={i} size={14} className={i < Math.round(product.rating / 2) ? 'fill-[#FF9017] text-[#FF9017]' : 'text-[#D1D3D3]'} />
                          ))}
                        </div>
                        <span className="text-[#FF9017] text-sm font-medium">{product.rating}</span>
                        <span className="text-[#8B96A5] text-sm ml-2">• {product.orders} orders</span>
                        <span className="text-[#00B517] text-sm font-medium ml-2">• {product.shipping}</span>
                      </div>
                      <p className="text-[#505050] text-sm leading-relaxed line-clamp-2 max-w-2xl">{product.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => (
                  <div
                    key={product._id}
                    className="bg-white border border-[#DEE2E7] rounded-lg p-4 hover:shadow-[0px_8px_25px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 group flex flex-col items-center cursor-pointer"
                    onClick={() => navigate(`/products/${product._id}`)}
                  >
                    <div className="w-full aspect-square flex items-center justify-center mb-4 bg-[#F7F7F7] rounded-md p-6 overflow-hidden">
                      <img src={product.image} alt={product.name} className="max-w-[85%] max-h-[85%] object-contain group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="w-full">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-[#1C1C1C]">${product.price.toFixed(2)}</span>
                            <button
                              className="w-8 h-8 border border-[#DEE2E7] rounded-md flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
                              onClick={(e) => handleAddToCart(e, product._id)}
                            >
                              {addingId === product._id ? <Loader size={14} className="animate-spin" /> : <Heart size={16} />}
                            </button>
                          </div>
                          {product.oldPrice && <span className="text-[#8B96A5] line-through text-xs">${product.oldPrice.toFixed(2)}</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 mb-3">
                        {Array(5).fill(0).map((_, i) => (
                          <Star key={i} size={12} className={i < Math.round(product.rating / 2) ? 'fill-[#FF9017] text-[#FF9017]' : 'text-[#D1D3D3]'} />
                        ))}
                        <span className="text-[#FF9017] text-xs font-medium ml-1">{product.rating}</span>
                      </div>
                      <h3 className="text-[#505050] text-[13px] leading-[1.4] line-clamp-2">{product.name}</h3>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* Pagination */}
          {!loading && pages > 1 && (
            <div className="flex justify-end mt-8">
              <div className="flex border border-[#DEE2E7] rounded-md overflow-hidden bg-white">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-2 border-r border-[#DEE2E7] disabled:opacity-30 hover:bg-shade transition-colors"
                >{'<'}</button>
                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => handlePageChange(p)}
                    className={`px-4 py-2 border-r border-[#DEE2E7] text-sm transition-colors ${p === currentPage ? 'font-bold bg-[#EFF2F4]' : 'hover:bg-shade'}`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === pages}
                  className="px-3 py-2 hover:bg-shade transition-colors disabled:opacity-30"
                >{'>'}</button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductListing;
