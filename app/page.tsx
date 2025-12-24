"use client";

import { useState } from "react";
import { FiInstagram, FiMail, FiPhone, FiCheck } from "react-icons/fi";

export default function Home() {
  const [showQuote, setShowQuote] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  const products = [
    {
      name: "Business Cards",
      description: "Premium quality cards with multiple finish options",
      price: "₹299",
      priceDetail: "for 100 cards",
      features: ["Matte/Glossy finish", "Multiple thickness", "Fast delivery"],
      image: "🎴"
    },
    {
      name: "Instagram Prints",
      description: "Square format prints perfect for gallery walls",
      price: "₹199",
      priceDetail: "per A3 print",
      features: ["High quality paper", "Vibrant colors", "Multiple sizes"],
      image: "📸"
    },
    {
      name: "Stickers & Labels",
      description: "Die-cut, holographic, and vinyl stickers",
      price: "₹149",
      priceDetail: "per A4 sheet",
      features: ["Waterproof", "Custom shapes", "Bulk discounts"],
      image: "✨"
    },
    {
      name: "Posters",
      description: "Eye-catching posters in various sizes",
      price: "₹199",
      priceDetail: "A3 size",
      features: ["A3, A2, A1 sizes", "Multiple finishes", "Design included"],
      image: "🎨"
    },
    {
      name: "Custom Packaging",
      description: "Branded boxes and packaging for your business",
      price: "₹999",
      priceDetail: "for 25 boxes",
      features: ["Custom sizes", "Full color", "Your branding"],
      image: "📦"
    },
    {
      name: "Photobooks",
      description: "Beautiful hardcover books for memories",
      price: "₹799",
      priceDetail: "20 pages",
      features: ["Hardcover/softcover", "Premium paper", "Custom layouts"],
      image: "📚"
    },
  ];

  const testimonials = [
    {
      name: "Rahul M.",
      business: "Startup Founder",
      text: "Got my business cards in 24 hours! Quality is top-notch and Athul's design suggestions were perfect.",
      rating: 5
    },
    {
      name: "Priya S.",
      business: "Content Creator",
      text: "The Instagram prints are absolutely stunning. Love the packaging too!",
      rating: 5
    },
    {
      name: "Cafe Blend",
      business: "Local Cafe",
      text: "PrintVibe designed and printed our menu cards. Professional service, great prices.",
      rating: 5
    }
  ];

  const handleQuoteRequest = (productName: string) => {
    setSelectedProduct(productName);
    setShowQuote(true);
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm fixed w-full z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">PrintVibe</div>
          <div className="flex gap-6 items-center">
            <a href="#products" className="hover:text-coral transition">Products</a>
            <a href="#about" className="hover:text-coral transition">About</a>
            <a href="#contact" className="bg-coral text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition">Get Quote</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6">
            Design. Print. Delivered.
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Online-only printing that&apos;s fast, affordable, and designed for Kerala&apos;s entrepreneurs & creators.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#products" className="bg-coral text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition">
              Browse Products
            </a>
            <a href="#contact" className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition">
              Contact Us
            </a>
          </div>

          {/* Launch Offer Banner */}
          <div className="mt-12 bg-coral text-white px-8 py-4 rounded-2xl inline-block">
            <p className="text-lg font-semibold">🎉 Launch Offer: 50% off your first order! Limited time only.</p>
          </div>
        </div>
      </section>

      {/* Why PrintVibe */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">Why PrintVibe?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-gray-600">Same-day delivery in Kochi, 24-48hrs across Kerala</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-semibold mb-2">Better Prices</h3>
              <p className="text-gray-600">Online-only = 20-30% cheaper than walk-in shops</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-2">Design Included</h3>
              <p className="text-gray-600">Free templates + professional design help from Athul</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📦</div>
              <h3 className="text-xl font-semibold mb-2">No Minimums</h3>
              <p className="text-gray-600">Print just 10 cards or 1 poster. Test your designs!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-primary">Our Products</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Premium quality printing for every need</p>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.name} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
                <div className="text-6xl mb-4">{product.image}</div>
                <h3 className="text-2xl font-bold mb-2 text-primary">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-coral">{product.price}</span>
                  <span className="text-gray-500 ml-2">{product.priceDetail}</span>
                </div>
                <ul className="mb-6 space-y-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-700">
                      <FiCheck className="text-coral mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleQuoteRequest(product.name)}
                  className="w-full bg-primary text-white py-3 rounded-full hover:bg-opacity-90 transition font-semibold"
                >
                  Get Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">What Customers Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="bg-cream rounded-2xl p-6">
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-coral text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">&quot;{testimonial.text}&quot;</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.business}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-primary">Meet Athul</h2>
            <div className="text-7xl mb-6">👨‍🎨</div>
            <p className="text-xl text-gray-700 mb-6">
              Hi! I&apos;m Athul, a graphic designer working at Crystal Kolors in Kochi. With years of design experience
              and access to state-of-the-art printing equipment, I started PrintVibe to make professional printing
              accessible to entrepreneurs, creators, and small businesses.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Every order gets my personal attention. From design consultation to final delivery, I ensure your
              prints look amazing and arrive on time.
            </p>
            <div className="bg-white rounded-2xl p-6 inline-block">
              <p className="text-sm text-gray-500 mb-2">Powered by</p>
              <p className="text-xl font-semibold text-primary">Crystal Kolors</p>
              <p className="text-gray-600">25+ years of printing excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">Get Your Quote</h2>
          <div className="max-w-2xl mx-auto">
            <form className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">Your Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-coral"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-coral"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-coral"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">Product</label>
                <select
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-coral"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                >
                  <option value="">Select a product</option>
                  {products.map((product) => (
                    <option key={product.name} value={product.name}>{product.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">Message</label>
                <textarea
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-coral h-32"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-coral text-white py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition"
              >
                Send Quote Request
              </button>
            </form>

            <div className="mt-12 text-center">
              <p className="text-gray-600 mb-4">Or reach out directly:</p>
              <div className="flex justify-center gap-8 flex-wrap">
                <a href="https://www.instagram.com/printvibe.in" className="flex items-center gap-2 text-coral hover:underline">
                  <FiInstagram size={24} />
                  @printvibe.in
                </a>
                <a href="mailto:athul@printvibe.in" className="flex items-center gap-2 text-coral hover:underline">
                  <FiMail size={24} />
                  athul@printvibe.in
                </a>
                <a href="tel:+919876543210" className="flex items-center gap-2 text-coral hover:underline">
                  <FiPhone size={24} />
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">PrintVibe</h3>
              <p className="text-gray-300">Design. Print. Delivered.</p>
              <p className="text-gray-300 mt-2">Making professional printing accessible to everyone in Kerala.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#products" className="text-gray-300 hover:text-white">Products</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-white">About</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Location</h4>
              <p className="text-gray-300">Serving Kochi & Kerala</p>
              <p className="text-gray-300 mt-2">Powered by Crystal Kolors</p>
              <p className="text-gray-300">Edappally Toll, Kochi</p>
            </div>
          </div>
          <div className="border-t border-gray-600 pt-8 text-center text-gray-300">
            <p>&copy; 2024 PrintVibe. All rights reserved. | A venture by Athul, Graphic Designer</p>
          </div>
        </div>
      </footer>

      {/* Quote Modal */}
      {showQuote && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold mb-4 text-primary">Request Quote</h3>
            <p className="text-gray-600 mb-6">
              Great choice! Fill out the form below and I&apos;ll get back to you within 24 hours.
            </p>
            <button
              onClick={() => setShowQuote(false)}
              className="w-full bg-coral text-white py-3 rounded-full hover:bg-opacity-90 transition font-semibold"
            >
              Go to Contact Form
            </button>
            <button
              onClick={() => setShowQuote(false)}
              className="w-full mt-3 text-gray-600 hover:text-gray-900"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
