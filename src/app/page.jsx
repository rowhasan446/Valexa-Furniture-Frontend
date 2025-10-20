'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200",
      title: "Sets you as a trend",
      subtitle: "aesthetically stylish setter"
    },
    {
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200",
      title: "Transform Your Space",
      subtitle: "with elegant furniture collections"
    },
    {
      image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=1200",
      title: "Modern Living Redefined",
      subtitle: "comfort meets contemporary design"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 text-white">
        <div className="flex items-center space-x-12">
          <div className="text-2xl font-bold text-red-600">VALEXA</div>
          <div className="hidden md:flex space-x-8 text-sm">
            <a href="#" className="hover:text-gray-300">Living Room</a>
            <a href="#" className="hover:text-gray-300">Bedroom</a>
            <a href="#" className="hover:text-gray-300">Dining</a>
            <a href="#" className="hover:text-gray-300">Kitchen</a>
            <a href="#" className="hover:text-gray-300">Bean Bags</a>
            <a href="#" className="hover:text-gray-300">ShopVIT</a>
            <a href="#" className="hover:text-gray-300">Institutional</a>
            <a href="#" className="hover:text-gray-300">Deal</a>
            <a href="#" className="hover:text-gray-300">Stories</a>
            <a href="#" className="hover:text-gray-300">Outlets</a>
            <a href="#" className="hover:text-gray-300">More...</a>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <button className="hover:opacity-80">🔍</button>
          <button className="hover:opacity-80">👤</button>
          <button className="hover:opacity-80">❤️</button>
          <button className="hover:opacity-80">🛒</button>
        </div>
      </nav>

      {/* Hero Section - Sliding Banner */}
      <section className="relative h-screen overflow-hidden">
        {/* Slides */}
        <div className="relative h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{backgroundImage: `url('${slide.image}')`}}
              >
                <div className="absolute inset-0 bg-black/40"></div>
              </div>
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in">{slide.title}</h1>
                <p className="text-xl md:text-2xl text-gray-200 animate-fade-in">{slide.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Previous Button */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots Navigation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Creations with Purpose */}
      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-red-500 font-bold mb-4">Creations with <span className="text-purple-600">purpose</span></h2>
            <p className="text-gray-600 mb-4">Many choices live inside every indoor & outdoor space</p>
            <button className="border border-gray-800 px-6 py-2 hover:bg-gray-800 text-purple-700 hover:text-white transition">Explore Now</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400" alt="Orange chair" className="w-full h-48 object-cover rounded mb-4" />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400" alt="Dining set" className="w-full h-48 object-cover rounded mb-4" />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400" alt="Red chair" className="w-full h-48 object-cover rounded mb-4" />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img src="https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400" alt="Living room" className="w-full h-48 object-cover rounded mb-4" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400" alt="Dining furniture" className="w-full h-48 object-cover rounded mb-4" />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img src="https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=400" alt="Yellow chair" className="w-full h-48 object-cover rounded mb-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Two Column Features */}
      <section className="grid md:grid-cols-2">
        <div className="relative h-96 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800')"}}>
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Designed to enhance your personification</h3>
            <button className="self-start border border-white px-6 py-2 hover:bg-white hover:text-black transition">Explore Now</button>
          </div>
        </div>
        <div className="relative h-96 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1503174971373-b1f69850bded?w=800')"}}>
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Innovative enough to stylize according to convenience</h3>
            <button className="self-start border border-white px-6 py-2 hover:bg-white hover:text-black transition">Explore Now</button>
          </div>
        </div>
      </section>

      {/* Flagship Furniture */}
      <section className="relative h-96 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=1200')"}}>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/60 flex items-center justify-end px-12 text-white">
          <div className="text-right">
            <h3 className="text-4xl font-bold mb-4">Flagship Furniture</h3>
            <button className="border border-white px-6 py-2 hover:bg-white hover:text-black transition">Explore Now</button>
          </div>
        </div>
      </section>

      {/* Popular Furniture */}
      <section className="py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center">Popular Furniture <span className="ml-4 text-lg">→</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {['Sofa', 'Dressing', 'Bed', 'King Size Bed', 'Super Comfort Bed'].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <img src={`https://images.unsplash.com/photo-${1555041469 + idx}?w=300`} alt={item} className="w-full h-48 object-cover" />
                <p className="text-center py-4 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Artistic Furniture */}
      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Artistic Furniture</h2>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-orange-100 rounded-lg p-8 h-64"></div>
            <div className="bg-blue-400 rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600" alt="Red chair" className="w-full h-64 object-cover" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-orange-200 rounded-lg p-8 h-64"></div>
            <div className="bg-white rounded-lg p-12 flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-6">Choose what resonates with your uniqueness</h3>
              <p className="text-gray-600 mb-6">Organize every space with our timeless furniture collections</p>
              <button className="self-start border border-gray-800 px-6 py-2 hover:bg-gray-800 hover:text-white transition">Explore Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Innovation */}
      <section className="py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Smart Innovation</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-400 rounded-lg p-12 h-64 flex flex-col justify-center text-white">
              <h3 className="text-3xl font-bold mb-4">Perfect blend of beauty and innovation</h3>
              <button className="self-start border border-white px-6 py-2 hover:bg-white hover:text-black transition">Explore Now</button>
            </div>
            <div className="bg-gray-500 rounded-lg p-12 h-64 flex flex-col justify-center text-white">
              <h3 className="text-3xl font-bold mb-4">Choose and customize your kitchen as per your taste</h3>
              <button className="self-start border border-white px-6 py-2 hover:bg-white hover:text-black transition">Explore Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Latest HATIL Shorts */}
      <section className="py-16 px-8 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Latest HATIL shorts</h2>
          <p className="text-gray-400 mb-8">Take a glance and grab ideas from the world of HATIL</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-gray-800 rounded-lg overflow-hidden h-96">
                <img src={`https://images.unsplash.com/photo-${1556228578 + item}?w=400&h=600`} alt={`Short ${item}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="border border-white px-8 py-3 hover:bg-white hover:text-black transition">Explore to view more interior ideas</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2025 HATIL. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
