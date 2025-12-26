import { Link } from "react-router-dom";
import { ShoppingBag, Truck, ShieldCheck, Award, ArrowRight, Star, Sparkles, Package, CreditCard, Headphones } from "lucide-react";

const Home = () => {
  const featuredCategories = [
    {
      id: 1,
      title: "Premium Electronics",
      subtitle: "Latest Tech Innovations",
      image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&h=400&fit=crop&q=80",
      tag: "New Arrivals",
      gradient: "from-slate-900 via-slate-800 to-slate-900"
    },
    {
      id: 2,
      title: "Designer Fashion",
      subtitle: "Curated Collections",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop&q=80",
      tag: "Trending",
      gradient: "from-rose-900 via-pink-800 to-rose-900"
    },
    {
      id: 3,
      title: "Fine Jewelry",
      subtitle: "Timeless Elegance",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=400&fit=crop&q=80",
      tag: "Luxury",
      gradient: "from-amber-900 via-yellow-800 to-amber-900"
    }
  ];

  const trustFeatures = [
    {
      icon: <Truck size={28} />,
      title: "Express Delivery",
      description: "Fast & reliable shipping worldwide with real-time tracking",
      color: "from-blue-600 to-cyan-600"
    },
    {
      icon: <ShieldCheck size={28} />,
      title: "Secure Checkout",
      description: "Bank-grade encryption protects all your transactions",
      color: "from-green-600 to-emerald-600"
    },
    {
      icon: <Award size={28} />,
      title: "Quality Guarantee",
      description: "30-day money-back guarantee on all products",
      color: "from-purple-600 to-violet-600"
    },
    {
      icon: <Headphones size={28} />,
      title: "Expert Support",
      description: "Dedicated team available 24/7 for assistance",
      color: "from-orange-600 to-red-600"
    }
  ];

  return (
    <div className="flex flex-col bg-white">
      
      {/* Premium Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="container mx-auto px-4 py-20 lg:py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Hero Content */}
            <div className="space-y-8">
              
              {/* Premium Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2.5 rounded-full">
                <Sparkles size={18} className="text-yellow-400" />
                <span className="text-sm font-semibold tracking-wide">PREMIUM COLLECTION 2024</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                Elevate Your
                <span className="block mt-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Shopping Experience
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-xl">
                Discover meticulously curated collections from world-renowned brands. 
                <span className="text-white font-semibold"> Authenticity guaranteed.</span>
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/products"
                  className="group inline-flex items-center justify-center bg-white text-gray-900 px-8 py-5 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-2xl hover:shadow-white/20 hover:scale-105"
                >
                  <ShoppingBag className="mr-3" size={24} />
                  Explore Collection
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                </Link>
                
                <button className="inline-flex items-center justify-center border-2 border-white/30 backdrop-blur-sm text-white px-8 py-5 rounded-xl font-bold text-lg hover:bg-white/10 hover:border-white/50 transition-all">
                  Watch Video
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Star className="fill-yellow-400 text-yellow-400" size={20} />
                    <p className="text-3xl font-bold">4.9</p>
                  </div>
                  <p className="text-sm text-gray-400">Customer Rating</p>
                </div>
                <div>
                  <p className="text-3xl font-bold mb-1">50K+</p>
                  <p className="text-sm text-gray-400">Happy Customers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold mb-1">10K+</p>
                  <p className="text-sm text-gray-400">Premium Products</p>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop&q=80" 
                      alt="Premium Product"
                      className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl">
                    <p className="text-4xl font-bold mb-1">2M+</p>
                    <p className="text-gray-300">Products Sold</p>
                  </div>
                </div>
                <div className="space-y-6 pt-12">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl">
                    <Package className="mb-3 text-blue-400" size={32} />
                    <p className="font-semibold text-lg mb-1">Free Shipping</p>
                    <p className="text-sm text-gray-300">On orders over $50</p>
                  </div>
                  <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop&q=80" 
                      alt="Fashion Product"
                      className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      {/* Trust & Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
              Why Choose Us
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Shopping Made Simple
            </h2>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustFeatures.map((feature, index) => (
              <div 
                key={index}
                className="group relative bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Gradient Border on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity -z-10`}></div>
                <div className="absolute inset-0.5 bg-white rounded-2xl -z-10"></div>
                
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} text-white mb-6 shadow-lg`}>
                  {feature.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium CTA Section */}
      <section className="relative py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 overflow-hidden">
        
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white space-y-8">
            
            <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
              Join Our Exclusive Community
            </h2>
            
            <p className="text-xl lg:text-2xl text-white/90 max-w-2xl mx-auto">
              Be the first to access limited editions, exclusive deals, and members-only perks
            </p>

            {/* Newsletter Form */}
            <div className="max-w-xl mx-auto pt-4">
              <div className="flex flex-col sm:flex-row gap-4 bg-white/10 backdrop-blur-lg border border-white/20 p-3 rounded-2xl shadow-2xl">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="flex-1 px-6 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/50 font-medium"
                />
                <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl whitespace-nowrap flex items-center justify-center gap-2">
                  Subscribe
                  <ArrowRight size={20} />
                </button>
              </div>
              
              {/* Social Proof */}
              <div className="flex items-center justify-center gap-6 mt-8 text-white/90">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-blue-600"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-purple-400 to-purple-600"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-pink-400 to-pink-600"></div>
                </div>
                <p className="font-semibold">
                  Join <span className="text-white">50,000+</span> subscribers
                </p>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-white/20">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-green-300" size={24} />
                <span className="font-semibold">100% Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="text-blue-300" size={24} />
                <span className="font-semibold">Easy Returns</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="text-yellow-300" size={24} />
                <span className="font-semibold">Verified Products</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;