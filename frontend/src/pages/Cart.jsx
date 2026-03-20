import { useState } from 'react'

export default function Cart({ cart, updateCart }) {
  const [isOpen, setIsOpen] = useState(false)

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 -ml-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h1 className="text-4xl font-black tracking-tight">YOUR CART</h1>
          <span className="text-2xl font-bold text-gray-400">({cart.length})</span>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-32">
            <div className="w-24 h-24 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h18v2H3V3z" />
              </svg>
            </div>
            <h2 className="text-3xl font-black mb-4">Your cart is empty</h2>
            <p className="text-xl text-gray-500 mb-8">Looks like you haven't added anything yet</p>
            <a href="/" className="bg-white text-black px-12 py-4 rounded-full font-bold hover:bg-gray-100 transition-all">
              START SHOPPING
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {cart.map((item, index) => (
              <div key={index} className="flex gap-6 p-6 bg-gray-900/30 border border-gray-800 rounded-2xl group hover:border-gray-600 transition-all">
                <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-800">
                  <img 
                    src={item.image ? `http://localhost:5000/uploads/${item.image}` : 'https://via.placeholder.com/96x96'}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-xl mb-1 line-clamp-1">{item.name}</h3>
                  <p className="text-gray-500 mb-3 line-clamp-1">{item.size}</p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-gray-800 px-4 py-2 rounded-xl">
                      <button 
                        onClick={() => updateCart(index, 'decrease')}
                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-bold text-lg mx-4">{item.qty}</span>
                      <button 
                        onClick={() => updateCart(index, 'increase')}
                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        +
                      </button>
                    </div>
                    
                    <span className="font-black text-2xl">₹{item.price * item.qty}</span>
                    
                    <button 
                      onClick={() => updateCart(index, 'remove')}
                      className="ml-auto px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-100 font-medium rounded-xl transition-all border border-red-500/30"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="pt-8 border-t border-gray-800">
              <div className="flex justify-between items-center text-3xl font-black">
                <span>TOTAL</span>
                <span>₹{total}</span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a 
                  href="/checkout"
                  className="flex-1 bg-white text-black py-4 px-8 rounded-2xl font-black text-lg text-center hover:bg-gray-100 hover:scale-[1.02] transition-all shadow-2xl hover:shadow-3xl"
                >
                  PROCEED TO CHECKOUT
                </a>
                <button className="sm:w-auto px-8 py-4 bg-gray-800 hover:bg-gray-700 rounded-2xl font-bold text-lg transition-all border border-gray-700">
                  CONTINUE SHOPPING
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
