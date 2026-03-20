import { useEffect, useState } from "react"
import { BrowserRouter as Router, Routes, Route, useParams, Navigate } from "react-router-dom"
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Admin from './pages/Admin'

function ProductDetail({ products, addToCart }) {
  const { id } = useParams()
  const product = products.find(p => p._id === id)

  if (!product) return (
    <div className="min-h-screen pt-24 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-black mb-4">Product Not Found</h1>
        <a href="/" className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all">
          Back to Shop
        </a>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Image Gallery */}
          <div className="space-y-4">
            <img
              src={product.image ? `http://localhost:5000/uploads/${product.image}` : `https://via.placeholder.com/600x800`}
              alt={product.name}
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
          
          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl font-black tracking-tight mb-2">{product.name}</h1>
                <p className="text-3xl font-black text-white mb-6">₹{product.price}</p>
              </div>
            </div>
            
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">{product.description}</p>
            
            <div className="space-y-6">
              <div>
                <label className="block font-bold mb-2">SELECT SIZE</label>
                <div className="flex gap-3">
                  {product.sizes?.map(size => (
                    <button key={size} className="w-14 h-14 rounded-xl border-2 border-gray-700 hover:border-white hover:bg-white hover:text-black font-bold transition-all">
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              
              <button className="w-full bg-white text-black py-5 px-8 rounded-2xl font-black text-xl hover:bg-gray-100 hover:scale-[1.02] transition-all shadow-2xl hover:shadow-3xl">
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error('Failed to fetch products:', err))
  }, [])

  const updateCart = (index, action) => {
    const newCart = [...cart]
    if (action === 'increase') {
      newCart[index].qty += 1
    } else if (action === 'decrease') {
      if (newCart[index].qty > 1) {
        newCart[index].qty -= 1
      } else {
        newCart.splice(index, 1)
      }
    } else if (action === 'remove') {
      newCart.splice(index, 1)
    }
    setCart(newCart)
  }

  const addToCart = (product) => {
    // Simplified - add logic for size selection
    const existingIndex = cart.findIndex(item => item._id === product._id)
    if (existingIndex > -1) {
      const newCart = [...cart]
      newCart[existingIndex].qty += 1
      setCart(newCart)
    } else {
      setCart([...cart, { ...product, qty: 1, size: 'M' }])
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <Router>
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/product/:id" element={<ProductDetail products={products} addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} updateCart={updateCart} />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  )
}

export default App

