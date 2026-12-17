import Image from "next/image";
import Link from "next/link";
import { products, categories } from "../products";

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EF]">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-4 py-4">
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="Aura Bands Logo"
            width={120}
            height={70}
          />
        </Link>

        <div className="flex gap-4 items-center text-[#6B4C57] font-medium">
          <Link href="/">Home</Link>
          <Link href="/cart" className="bg-[#D9B24C] px-4 py-2 rounded-full">
            🛒 Cart
          </Link>
        </div>
      </nav>

      {/* SHOP HEADER */}
      <section className="text-center px-5 py-10">
        <p className="text-[#C08ACD] uppercase tracking-[4px] text-sm">
          Discover Your Style
        </p>

        <h1 className="text-4xl font-bold text-[#6B4C90] mt-3">
          Our Collection
        </h1>

        <p className="text-gray-600 mt-3">
          Explore handcrafted jewellery made with love.
        </p>
      </section>

      {/* CATEGORY SECTIONS */}
      <div className="px-5 md:px-10 pb-16">

        {categories.map((category) => {
          const categoryProducts = products.filter(
            (product) => product.category === category
          );

          return (
            <section key={category} className="mb-16">

              <h2 className="text-2xl md:text-3xl font-bold text-[#6B4C90] mb-7">
                {category}
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

                {categoryProducts.map((product) => (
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
            </section>
          );
        })}

      </div>

      {/* FOOTER */}
      <footer className="bg-[#6B4C57] text-white text-center py-8">
        <p>© Aura Bands. Handmade with love.</p>

        <Link href="/" className="inline-block mt-3 underline">
          Back to Home
        </Link>
      </footer>

    </main>
  );
}