import { useState, useEffect } from 'react'

export default function Home({ products }) {
  const [categories, setCategories] = useState(['all', 'hoodies', 'tshirts', 'pants'])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredProducts, setFilteredProducts] = useState([])

  useEffect(() => {
    let filtered = products
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }
    
    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    setFilteredProducts(filtered)
  }, [products, selectedCategory, searchTerm])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero.png')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black tracking-tightest mb-6 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent drop-shadow-2xl">
            VENOM CLOTHING
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Premium streetwear for the fearless. Engineered for those who define the culture.
          </p>
          <a 
            href="/products" 
            className="bg-white text-black px-12 py-4 rounded-full text-lg font-bold hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-3xl"
          >
            EXPLORE COLLECTION
          </a>
        </div>
      </section>

      {/* Filters */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 items-center justify-between mb-16">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
              LATEST DROPS
            </h2>
            <p className="text-xl text-gray-400">Discover our newest streetwear essentials</p>
          </div>
          
          <div className="flex flex-wrap gap-4 items-center">
            {/* Category Filter */}
            <div className="flex bg-gray-900/50 border border-gray-700 rounded-xl p-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-white text-black shadow-lg scale-105'
                      : 'text-gray-300 hover:text-white hover:scale-[1.02]'
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
            
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-64 pl-12 pr-6 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div key={product._id} className="group">
              <a href={`/product/${product._id}`} className="block">
                <div className="bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl group-hover:shadow-3xl">
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={product.image ? `http://localhost:5000/uploads/${product.image}` : 'https://via.placeholder.com/400x500?text=No+Image'}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300">
                      Quick View
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-3 py-1 bg-gray-800 text-xs font-medium rounded-full text-gray-400">
                        {product.category}
                      </span>
                      <span className="text-sm text-gray-500">{product.sizes?.[0]}</span>
                    </div>
                    <h3 className="font-bold text-xl mb-2 group-hover:text-white transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-500 mb-4 line-clamp-2 text-sm">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-white">₹{product.price}</span>
                      <button className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-100 hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-32">
            <div className="w-32 h-32 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
              </svg>
            </div>
            <h3 className="text-3xl font-black mb-4">No products found</h3>
            <p className="text-xl text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </section>
    </div>
  )
}
