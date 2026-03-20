import { useState } from 'react'

export default function Navbar({ cartCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-venom-black/95 backdrop-blur-md border-b border-gray-800 fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:py-6">
          <div className="flex items-center space-x-8">
            <a href="/" className="text-3xl font-black tracking-tightest bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              VENOM
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className="hover:text-gray-300 transition-colors text-sm font-medium">NEW</a>
            <a href="/products" className="hover:text-gray-300 transition-colors text-sm font-medium">PRODUCTS</a>
            <a href="/about" className="hover:text-gray-300 transition-colors text-sm font-medium">ABOUT</a>
            <a href="/admin" className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-all">
              ADMIN
            </a>
            <a href="/cart" className="relative group">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1 3h10l-1-3m0 0v4a2 2 0 002 2h2a2 2 0 002-2v-4m0 0h-4M7 13h10" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {cartCount}
                </span>
              )}
            </a>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <a href="/cart" className="relative">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1 3h10l-1-3m0 0v4a2 2 0 002 2h2a2 2 0 002-2v-4m0 0h-4M7 13h10" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </a>
            <button onClick={() => setIsOpen(!isOpen)} className="p-1">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
