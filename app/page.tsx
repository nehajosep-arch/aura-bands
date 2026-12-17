"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";

import { products, featuredProductIds } from "./products";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  // Subtle editorial parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const featuredProducts = featuredProductIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product !== undefined);

  return (
    <main className="bg-[#F8F5EF] text-[#44343B] overflow-x-hidden">

      {/* NAVIGATION */}
      <header className="relative z-50 bg-[#F8F5EF]">
        <nav className="max-w-[1500px] mx-auto px-5 md:px-12 h-20 flex items-center justify-between">

          <Link href="/" className="shrink-0">
            <Image
              src="/images/logo.png"
              alt="Aura Bands"
              width={220}
              height={110}
              priority
              className="h-20 md:h-24 w-auto object-contain"
           />
         </Link>

          <div className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] text-[#6B4C57]">
            <Link href="/" className="hover:text-[#B18A63] transition-colors">
              Home
            </Link>
            <Link href="/shop" className="hover:text-[#B18A63] transition-colors">
              Shop
            </Link>
            <a href="#contact" className="hover:text-[#B18A63] transition-colors">
              Contact
            </a>
          </div>

          <div className="hidden md:block">
            <Link
              href="/cart"
              className="text-[11px] uppercase tracking-[0.18em] border-b border-[#6B4C57] pb-1 hover:text-[#B18A63] hover:border-[#B18A63] transition"
            >
              Shopping Bag
            </Link>
          </div>

          <button
            className="md:hidden text-2xl text-[#6B4C57]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-[#F8F5EF] border-t border-[#E8DED3]"
            >
              <div className="flex flex-col px-7 py-6 gap-6 text-xs uppercase tracking-[0.2em] text-[#6B4C57]">
                <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
                <Link href="/shop" onClick={() => setMenuOpen(false)}>Shop</Link>
                <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
                <Link href="/cart" onClick={() => setMenuOpen(false)}>Shopping Bag</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

     {/* EDITORIAL HERO */}
<section
  ref={heroRef}
  className="relative bg-[#F8F5EF] overflow-hidden"
>
  <div className="max-w-[1500px] mx-auto min-h-[720px] px-6 md:px-12 py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">

    {/* LEFT: EDITORIAL TEXT */}
    <motion.div
      style={{ y: textY, opacity: textOpacity }}
      className="relative z-10 order-2 md:order-1 text-center md:text-left md:pl-6"
    >
      <p className="text-[10px] uppercase tracking-[0.4em] text-[#A27C75]">
        The Art of Everyday Elegance
      </p>

      <h1 className="font-serif text-6xl sm:text-7xl lg:text-[105px] leading-[0.95] tracking-[-0.055em] text-[#634957] mt-8">
        Wear Your
        <br />
        Aura<span className="text-[#B99A73]">.</span>
      </h1>

      <div className="h-px w-16 bg-[#B99A73] my-8 mx-auto md:mx-0" />

      <p className="max-w-sm mx-auto md:mx-0 text-sm md:text-base leading-8 text-[#76686A]">
        Thoughtfully handcrafted glass bead bracelets.
        Little details that make every day feel special.
      </p>

      <Link
        href="/shop"
        className="inline-flex items-center gap-6 mt-10 px-9 py-4 bg-[#6B4C57] text-white text-[10px] uppercase tracking-[0.22em] hover:bg-[#49343D] transition duration-500"
      >
        Explore the Collection
        <span className="text-base">→</span>
      </Link>

      <p className="mt-12 text-[9px] uppercase tracking-[0.3em] text-[#A9958C]">
        Handcrafted · Thoughtfully Designed
      </p>
    </motion.div>

    {/* RIGHT: PRODUCT PHOTOGRAPH */}
    <motion.div
      style={{ y: imageY, scale: imageScale }}
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      className="relative order-1 md:order-2"
    >
      <Link href="/product/pinkcombo" className="block">
        <div className="relative bg-[#EFE5DF] p-3 md:p-5">
          <div className="overflow-hidden bg-[#F4ECE7]">
            <Image
              src="/images/pinkcombo.jpg"
              alt="Aura Bands Pink Combo Bracelet"
              width={1200}
              height={1200}
              priority
              className="w-full h-[350px] sm:h-[470px] md:h-[570px] lg:h-[620px] object-contain transition-transform duration-1000 hover:scale-105"
            />
          </div>

          <p className="absolute bottom-7 right-7 text-[9px] uppercase tracking-[0.25em] text-[#6B4C57]">
            Aura Bands
          </p>
        </div>
      </Link>

      <p className="text-right text-[9px] uppercase tracking-[0.25em] text-[#A9958C] mt-4">
        Discover your everyday favourite
      </p>
    </motion.div>

  </div>
</section>

      {/* EDITORIAL BRAND STRIP */}
      <section className="border-y border-[#E5DAD0] py-7 md:py-9">
        <p className="text-center text-[9px] md:text-[11px] uppercase tracking-[0.35em] text-[#947C7D]">
          A Little Detail. A Lasting Impression.
        </p>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="max-w-[1500px] mx-auto px-5 md:px-12 py-20 md:py-28">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12 md:mb-16"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#A27C75] mb-4">
              Curated For You
            </p>

            <h2 className="font-serif text-4xl md:text-6xl text-[#634957] tracking-tight">
              Featured Collection
            </h2>
          </div>

          <p className="text-sm leading-7 text-[#837477] max-w-xs">
            Handpicked favourites, made to bring a little beauty
            to your everyday moments.
          </p>
        </motion.div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12 md:gap-y-16">

          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.8,
                delay: (index % 4) * 0.1,
                ease: "easeOut",
              }}
              className="group"
            >
              <Link href={`/product/${product.id}`} className="block">

                <div className="relative overflow-hidden bg-[#EFE8E1]">
                  <Image
                    src={`/images/${product.image}`}
                    alt={product.name}
                    width={600}
                    height={600}
                    className="w-full h-48 sm:h-64 md:h-[330px] object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <span className="absolute bottom-3 right-3 text-[9px] uppercase tracking-widest text-[#947C7D] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    View
                  </span>
                </div>

                <div className="pt-4">
                  <h3 className="font-serif text-base md:text-xl text-[#634957] group-hover:text-[#A27C75] transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#A9958C]">
                    Aura Bands
                  </p>
                </div>

              </Link>
            </motion.div>
          ))}

        </div>

        {/* VIEW ALL */}
        <div className="text-center mt-16 md:mt-20">
          <Link
            href="/shop"
            className="inline-flex items-center gap-5 border-b border-[#6B4C57] pb-3 text-[10px] uppercase tracking-[0.25em] text-[#6B4C57] hover:text-[#B18A63] hover:border-[#B18A63] transition-colors duration-300"
          >
            Explore All Pieces
            <span className="text-base">→</span>
          </Link>
        </div>

      </section>

      {/* CONTACT / BRAND CLOSING */}
      <section
        id="contact"
        className="bg-[#EDE5DE] px-6 py-20 md:py-28 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#A27C75]">
            A Note From Aura Bands
          </p>

          <h2 className="font-serif text-4xl md:text-6xl text-[#634957] mt-6">
            Your Style. Your Story.
          </h2>

          <p className="text-sm leading-8 text-[#76686A] max-w-md mx-auto mt-5">
            Looking for something special?
            We'd love to help you find your next favourite piece.
          </p>

          <a
            href="https://wa.me/917736237008"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-9 bg-[#6B4C57] text-white px-9 py-4 text-[10px] uppercase tracking-[0.22em] hover:bg-[#49343D] transition-colors duration-500"
          >
            Connect With Us
          </a>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#F8F5EF] px-6 py-8">
        <div className="max-w-[1500px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="font-serif text-2xl tracking-wide text-[#634957]">
            Aura Bands
          </p>

          <p className="text-[9px] uppercase tracking-[0.2em] text-[#9A8988]">
            Handcrafted with care.
          </p>

          <div className="flex gap-6 text-[9px] uppercase tracking-[0.18em] text-[#6B4C57]">
            <Link href="/shop">Shop</Link>
            <Link href="/cart">Shopping Bag</Link>
            <a href="#contact">Contact</a>
          </div>

        </div>

        <p className="text-center text-[9px] text-[#A9958C] mt-8">
          © {new Date().getFullYear()} Aura Bands. All rights reserved.
        </p>
      </footer>

    </main>
  );
}