import React from "react";
import { motion } from "framer-motion";

const categories = [
  "Gifts",
  "Wedding Trends",
  "Vintage",
  "Home Decor",
  "Fashion Finds",
  "Handmade",
  "Art Pieces",
];

const seasonalProducts = [
  {
    title: "Handmade Eid Gift Box",
    price: "$35",
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Handcrafted Wooden Tray",
    price: "$50",
    image:
      "https://images.unsplash.com/photo-1616628182509-6c6d77d6b9d0?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Luxury Handmade Lantern",
    price: "$75",
    image:
      "https://images.unsplash.com/photo-1578926375605-eaf7559b1458?auto=format&fit=crop&w=800&q=80",
  },
];

const springFavorites = [
  {
    title: "Spring Floral Decor",
    price: "$65",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Pastel Handmade Candles",
    price: "$28",
    image:
      "https://images.unsplash.com/photo-1602872030358-43d5f4a06a8d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Luxury Spring Gift Box",
    price: "$90",
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=800&q=80",
  },
];

const moreCategories = [
  {
    title: "Elephant Stool",
    image:
      "https://images.unsplash.com/photo-1549187774-b4e9b0445b41?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Tribal Wall Hangings",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Wooden Stool",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Plant Stand",
    image:
      "https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Toddler Outfit",
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Toddler Shirt",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
  },
];

function Icon({ symbol, className = "" }) {
  return (
    <span
      className={`inline-flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {symbol}
    </span>
  );
}

export default function CeyloraHomePage() {
  return (
    <div className="min-h-screen bg-[#F8F4EE] text-[#2D2A26] font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <Icon symbol="☰" className="text-2xl cursor-pointer" />
            <h1 className="text-3xl font-bold tracking-wide text-[#8B5E3C]">
              Ceylora
            </h1>
          </div>

          <div className="flex-1 min-w-[260px] max-w-2xl relative">
            <input
              type="text"
              placeholder="Search handmade art, gifts, vintage finds..."
              className="w-full rounded-full border border-gray-300 px-6 py-3 pr-12 focus:outline-none shadow-sm"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
              <Icon symbol="⌕" className="text-lg" />
            </div>
          </div>

          <div className="flex items-center gap-5 text-xl">
            <Icon symbol="👤" className="cursor-pointer" />
            <Icon symbol="♡" className="cursor-pointer" />
            <Icon symbol="🛒" className="cursor-pointer" />
          </div>
        </div>

        <div className="border-t bg-[#FFFDF9] px-6 py-3 flex flex-wrap justify-center gap-6 text-sm font-medium">
          {categories.map((item, i) => (
            <span
              key={i}
              className="cursor-pointer hover:text-[#8B5E3C] transition"
            >
              {item}
            </span>
          ))}
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm uppercase tracking-[4px] text-[#8B5E3C] mb-3">
            Sri Lankan Handmade Luxury
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Discover Unique Art, Craft & Timeless Treasures
          </h2>

          <p className="text-lg text-gray-600 mb-8">
            Crafted with soul. Designed for the world. Explore exclusive handmade
            gifts, elegant decor, and artisan collections from Ceylon.
          </p>

          <button className="bg-[#8B5E3C] text-white px-8 py-4 rounded-full shadow-lg hover:scale-105 transition duration-300">
            Shop Collection
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80"
            alt="Ceylora Hero"
            className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
          />
        </motion.div>
      </section>

      {/* Seasonal */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-3xl font-bold mb-8">Special for Eid ✨</h3>

        <div className="grid md:grid-cols-3 gap-8">
          {seasonalProducts.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl shadow-md overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <h4 className="font-semibold text-lg">{item.title}</h4>
                <p className="text-[#8B5E3C] font-bold">{item.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Spring Favorites */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-3xl font-bold mb-2">
          Most Famous This Spring 🌸
        </h3>

        <p className="text-gray-600 mb-8">
          Trending handmade treasures loved by international buyers this season.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {springFavorites.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl shadow-md overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <h4 className="font-semibold text-lg">{item.title}</h4>
                <p className="text-[#8B5E3C] font-bold">{item.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-3xl font-bold mb-8">
          Shop Our Most Loved Categories
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {moreCategories.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="text-center"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-28 h-28 mx-auto rounded-full object-cover shadow-md mb-3 border-4 border-white"
              />
              <p className="text-sm font-medium">{item.title}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 bg-white border-t">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-3xl font-bold mb-4">What is Ceylora?</h3>
            <p className="text-gray-600 leading-8">
              Ceylora is a Sri Lankan artisan marketplace bringing unique
              handmade creations to the international world. We connect local
              creators with global buyers looking for beauty, meaning, and
              originality.
            </p>
          </div>

          <div>
            <h4 className="text-2xl font-semibold mb-4">
              Subscribe for exclusive offers
            </h4>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 border rounded-full px-5 py-3"
              />

              <button className="bg-[#8B5E3C] text-white px-6 py-3 rounded-full">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
