import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import Icon from './AppIcon';
import Image from './AppImage';
import Button from './ui/Button';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 0) return;
    updateQuantity(itemId, newQuantity);
  };

  return (
    <>
      {/* Cart Toggle Button */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative p-2 text-foreground hover:text-primary appetite-transition"
        >
          <Icon name="ShoppingCart" size={24} />
          {cart.totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cart.totalItems}
            </span>
          )}
        </button>

        {/* Cart Dropdown */}
        {isOpen && (
          <div className="absolute right-0 top-12 w-96 bg-white rounded-lg shadow-lg border z-50">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">Your Cart</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>
            </div>

            {cart.items.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <Icon name="ShoppingCart" size={48} className="mx-auto mb-4 opacity-50" />
                <p>Your cart is empty</p>
                <p className="text-sm mt-2">Add some delicious items to get started!</p>
              </div>
            ) : (
              <>
                <div className="max-h-96 overflow-y-auto">
                  {cart.items.map((item) => (
                    <div key={item.id} className="p-4 border-b flex items-center space-x-3">
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{item.name}</h4>
                        <p className="text-primary font-semibold">₹{item.price}</p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                        >
                          <Icon name="Minus" size={12} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                        >
                          <Icon name="Plus" size={12} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Icon name="Trash2" size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-gray-50">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-semibold">Total: ₹{cart.totalAmount}</span>
                    <span className="text-sm text-gray-600">{cart.totalItems} items</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button variant="outline" className="flex-1" onClick={clearCart}>
                      Clear Cart
                    </Button>
                    <Button variant="default" className="flex-1">
                      <Icon name="CreditCard" size={16} className="mr-2" />
                      Checkout
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-20 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Cart;