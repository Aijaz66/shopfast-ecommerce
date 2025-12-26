import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ArrowRight } from "lucide-react";

const Cart = () => {
  // MOCK DATA: This simulates items currently in the cart
  // MOCK DATA: Updated with reliable Unsplash images
  const cartItems = [
    {
      id: 1,
      title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
      price: 109.95,
      // Switching to a reliable Unsplash image for a backpack
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=300&q=80",
      quantity: 1,
    },
    {
      id: 2,
      title: "Mens Casual Premium Slim Fit T-Shirts",
      price: 22.3,
      // Switching to a reliable Unsplash image for a t-shirt
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&q=80",
      quantity: 2,
    },
  ];

  // Calculate Subtotal (Static logic for display)
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 10;
  const total = subtotal + shipping;

  return (
    <div className="container mx-auto py-8 px-4">
      <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Cart Items */}
        <div className="lg:w-2/3">
          {cartItems.length > 0 ? (
            <div className="bg-white rounded-lg shadow-sm border p-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between border-b py-4 last:border-b-0">
                  
                  {/* Product Info */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <img src={item.image} alt={item.title} className="w-20 h-20 object-contain rounded" />
                    <div>
                      <h3 className="font-semibold text-gray-800 line-clamp-1 max-w-[200px]">{item.title}</h3>
                      <p className="text-gray-500 text-sm">In Stock</p>
                    </div>
                  </div>

                  {/* Quantity & Price */}
                  <div className="flex items-center justify-between w-full sm:w-auto mt-4 sm:mt-0 gap-6">
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center border rounded">
                      <button className="px-3 py-1 hover:bg-gray-100 text-gray-600">
                        <Minus size={16} />
                      </button>
                      <span className="px-3 py-1 font-medium">{item.quantity}</span>
                      <button className="px-3 py-1 hover:bg-gray-100 text-gray-600">
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="font-bold text-gray-900 w-20 text-right">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>

                    {/* Remove Button */}
                    <button className="text-red-500 hover:text-red-700 p-2">
                      <Trash2 size={20} />
                    </button>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <p>Your cart is empty.</p>
          )}
        </div>

        {/* Right Side: Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-bold mb-4">Order Summary</h3>
            
            <div className="flex justify-between mb-2 text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2 text-gray-600">
              <span>Shipping Estimate</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-600">
              <span>Tax Estimate</span>
              <span>$0.00</span>
            </div>
            
            <div className="border-t pt-4 flex justify-between font-bold text-lg mb-6">
              <span>Order Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2">
              Checkout <ArrowRight size={20} />
            </button>
            
            <Link to="/products" className="block text-center mt-4 text-blue-600 hover:underline text-sm">
              or Continue Shopping
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;