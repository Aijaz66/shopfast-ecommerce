import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star, Truck, ShieldCheck, RotateCcw, Heart, Share2, Minus, Plus } from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleQuantityChange = (type) => {
    if (type === "increment") {
      setQuantity(prev => prev + 1);
    } else if (type === "decrement" && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddToCart = () => {
    alert(`Added ${quantity} item(s) to cart! (Functionality coming soon)`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <Link 
            to="/products"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
          >
            <ArrowLeft size={20} />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  // Generate multiple image views (in real app, you'd have actual multiple images)
  const productImages = [product.image, product.image, product.image];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
      <div className="container mx-auto px-4">
        
        {/* Breadcrumb & Back Button */}
        <div className="mb-8">
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold transition-all group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back to Products
          </Link>
        </div>

        {/* Main Product Section */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-12 p-8 lg:p-12">
            
            {/* Left: Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative bg-gray-50 rounded-2xl p-8 border-2 border-gray-100 group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img
                  src={productImages[selectedImage]}
                  alt={product.title}
                  className="w-full h-96 object-contain relative z-10 group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Wishlist & Share Buttons */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg hover:bg-white transition-all hover:scale-110">
                    <Heart size={20} className="text-gray-700" />
                  </button>
                  <button className="bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg hover:bg-white transition-all hover:scale-110">
                    <Share2 size={20} className="text-gray-700" />
                  </button>
                </div>
              </div>

              {/* Thumbnail Images */}
              <div className="grid grid-cols-3 gap-4">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`bg-gray-50 rounded-xl p-4 border-2 transition-all hover:border-blue-500 ${
                      selectedImage === index 
                        ? "border-blue-600 ring-4 ring-blue-100" 
                        : "border-gray-200"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`View ${index + 1}`}
                      className="w-full h-20 object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="flex flex-col">
              
              {/* Category Badge */}
              <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold px-4 py-2 rounded-full w-fit mb-4 uppercase tracking-wide">
                {product.category}
              </span>

              {/* Product Title */}
              <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 leading-tight">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={`${
                        i < Math.floor(product.rating?.rate || 0)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold text-gray-700">
                  {product.rating?.rate} ({product.rating?.count} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline gap-4 mb-2">
                  <span className="text-5xl font-black text-gray-900">
                    ${product.price}
                  </span>
                  <span className="text-2xl text-gray-400 line-through font-semibold">
                    ${(product.price * 1.3).toFixed(2)}
                  </span>
                  <span className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    30% OFF
                  </span>
                </div>
                <p className="text-green-600 font-semibold">In Stock • Free Shipping</p>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Product Description</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {product.description}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <label className="block text-sm font-bold text-gray-900 mb-3">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-gray-300 rounded-xl overflow-hidden">
                    <button
                      onClick={() => handleQuantityChange("decrement")}
                      className="px-6 py-4 bg-gray-100 hover:bg-gray-200 transition-colors"
                      disabled={quantity === 1}
                    >
                      <Minus size={20} className={quantity === 1 ? "text-gray-400" : "text-gray-700"} />
                    </button>
                    <span className="px-8 py-4 font-bold text-xl text-gray-900 min-w-[80px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange("increment")}
                      className="px-6 py-4 bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      <Plus size={20} className="text-gray-700" />
                    </button>
                  </div>
                  <span className="text-gray-600 font-semibold">
                    Total: <span className="text-2xl font-black text-gray-900">${(product.price * quantity).toFixed(2)}</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-5 px-8 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95"
                >
                  <ShoppingCart size={24} />
                  Add to Cart
                </button>
                <button className="flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-900 p-5 rounded-xl transition-all hover:scale-105 active:scale-95">
                  <Heart size={24} />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mb-2">
                    <Truck className="text-blue-600" size={24} />
                  </div>
                  <p className="text-xs font-semibold text-gray-900">Free Shipping</p>
                  <p className="text-xs text-gray-500">On orders $50+</p>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-2">
                    <ShieldCheck className="text-green-600" size={24} />
                  </div>
                  <p className="text-xs font-semibold text-gray-900">Secure Payment</p>
                  <p className="text-xs text-gray-500">100% Protected</p>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl mb-2">
                    <RotateCcw className="text-purple-600" size={24} />
                  </div>
                  <p className="text-xs font-semibold text-gray-900">Easy Returns</p>
                  <p className="text-xs text-gray-500">30-day policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;