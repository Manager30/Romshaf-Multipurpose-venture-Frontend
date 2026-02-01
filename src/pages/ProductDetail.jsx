import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI, cartAPI } from '../services/api';
import { ShoppingCart, Star, ChevronLeft, Minus, Plus } from 'lucide-react';
import Spinner from '../components/Spinner';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const loadProduct = React.useCallback(async () => {
    try {
      setLoading(true);
      const response = await productAPI.getProductById(parseInt(id));
      setProduct(response.data.product);
    } catch {
      console.error('Error loading product');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProduct();
  }, [id, loadProduct]);

  const handleAddToCart = async () => {
    try {
      setAdding(true);
      await cartAPI.addToCart(product.id, quantity);
      alert(`${quantity} item(s) added to cart!`);
      navigate('/cart');
    } catch {
      alert('Please login to add items to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return <Spinner message="Loading product details..." />;
  }

  if (!product) {
    return <div className="min-h-screen bg-linear-to-br from-slate-900 to-slate-800 flex items-center justify-center">Product not found</div>;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button
          onClick={() => navigate('/products')}
          className="flex items-center gap-2 text-amber-400 hover:text-amber-300 mb-8 font-medium"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white/5 rounded-2xl p-8 border border-white/10 flex items-center justify-center h-96">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="inline-block bg-amber-400 text-gray-900 px-4 py-2 rounded-full text-sm font-bold mb-4">
                {product.category}
              </div>

              <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>
              <p className="text-gray-300 text-lg mb-6">{product.description}</p>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-400">({product.reviews} reviews)</span>
              </div>

              <div className="mb-8">
                <p className="text-gray-400 text-sm mb-2">Price</p>
                <div className="text-5xl font-bold text-amber-400">
                  ₦{(product.price / 100).toLocaleString()}
                </div>
              </div>

              <div className="mb-8 p-4 bg-white/5 rounded-lg border border-white/10">
                <p className="text-gray-400 text-sm">
                  {product.stock > 0 ? (
                    <span className="text-green-400 font-medium">✓ {product.stock} in stock</span>
                  ) : (
                    <span className="text-red-400 font-medium">Out of stock</span>
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <p className="text-gray-400 font-medium">Quantity:</p>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg border border-white/20 p-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 hover:bg-white/20 rounded transition"
                  >
                    <Minus className="w-4 h-4 text-gray-400" />
                  </button>
                  <span className="text-white font-bold min-w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-1 hover:bg-white/20 rounded transition"
                  >
                    <Plus className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={adding || product.stock === 0}
                className="w-full bg-gradient-to-r from-amber-400 to-yellow-300 text-gray-900 font-bold py-4 rounded-lg hover:shadow-lg hover:shadow-amber-400/50 transition disabled:opacity-50 flex items-center justify-center gap-3 text-lg"
              >
                <ShoppingCart className="w-6 h-6" />
                {adding ? 'Adding to Cart...' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
