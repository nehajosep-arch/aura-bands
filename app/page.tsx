"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products, featuredProductIds } from "./products";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const featuredProducts = featuredProductIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product !== undefined);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F8F5EF]">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-4 py-4 relative">
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="Aura Bands Logo"
            width={120}
            height={70}
          />
        </Link>

        <div className="hidden md:flex gap-6 text-[#6B4C57] font-medium items-center">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <a href="#contact">Contact</a>
          <Link
            href="/cart"
            className="bg-[#D9B24C] px-4 py-2 rounded-full"
          >
            🛒 Cart
          </Link>
        </div>

        <button
          className="md:hidden text-3xl text-[#6B4C57]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {menuOpen && (
          <div className="absolute top-20 left-0 w-full bg-[#F8F5EF] shadow-lg rounded-xl p-4 md:hidden z-50">
            <div className="flex flex-col gap-4 text-[#6B4C57] font-medium">
              <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link href="/shop" onClick={() => setMenuOpen(false)}>Shop</Link>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
              <Link href="/cart" onClick={() => setMenuOpen(false)}>🛒 Cart</Link>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="grid md:grid-cols-2 gap-10 px-8 py-12 items-center">
        <div>
          <p className="text-[#C08ACD] uppercase tracking-[4px] text-sm">
            Handmade Jewellery
          </p>

          <h1 className="text-5xl font-bold text-[#6B4C90] mt-3">
            Wear Your Aura
          </h1>

          <p className="mt-5 text-gray-600">
            Premium handcrafted glass bead bracelets for every style.
          </p>

          <Link
            href="/shop"
            className="inline-block mt-8 bg-[#D9B24C] px-7 py-3 rounded-full font-semibold"
          >
            Shop Now
          </Link>
        </div>

        <Link href="/product/pinkcombo">
          <Image
            src="/images/pinkcombo.jpg"
            alt="Pink Combo Bracelet"
            width={1200}
            height={1200}
            className="w-full h-auto object-contain rounded-2xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-all duration-700"
          />
        </Link>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="px-6 md:px-8 pb-16">
        <h2 className="text-3xl font-bold text-center text-[#6B4C90] mb-3">
          Featured Collection
        </h2>

        <p className="text-center text-gray-500 mb-8">
          Handpicked favourites from Aura Bands
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {featuredProducts.map((product) => (
            <Link
              href={`/product/${product.id}`}
              key={product.id}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src={`/images/${product.image}`}
                  alt={product.name}
                  width={500}
                  height={500}
                  className="w-full h-48 md:h-64 object-contain p-2 group-hover:scale-105 transition-all duration-500"
                />
              </div>

              <h3 className="text-center mt-3 text-[#6B4C57] font-medium">
                {product.name}
              </h3>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/shop"
            className="inline-block bg-[#6B4C57] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#543844] transition"
          >
            Explore All Products →
          </Link>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="bg-[#6B4C57] text-white px-8 py-12 text-center"
      >
        <h2 className="text-3xl font-bold">
          Contact Aura Bands
        </h2>

        <p className="mt-4">
          Have a question or want to place an order?
        </p>

        <a
          href="https://wa.me/917736237008"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-6 bg-[#D9B24C] text-black px-8 py-3 rounded-full font-semibold"
        >
          Chat on WhatsApp
        </a>
      </section>

    </main>
  );
}