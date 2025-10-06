import React from 'react';

// Quantum Quality - Multi-Supplier Dropshipping Starter Site
// Theme: White + Light Red (pinkish)
// Products: Wallets, Phone Cases, Accessories
// Copy this into a React app (Create React App, Vite, or Next.js) and deploy to Vercel/Netlify.

export default function QuantumQualityStore() {
  const products = [
    {
      id: 1,
      title: "Slim Leather Wallet",
      price: 19.99,
      supplierLink: "https://www.aliexpress.com/item/1005004001234567.html",
      img: "https://via.placeholder.com/360x240?text=Wallet"
    },
    {
      id: 2,
      title: "Silicone Phone Case",
      price: 12.99,
      supplierLink: "https://www.cjdropshipping.com/product/1234567890.html",
      img: "https://via.placeholder.com/360x240?text=Phone+Case"
    },
    {
      id: 3,
      title: "Mini Card Holder",
      price: 9.99,
      supplierLink: "https://www.spocket.co/product/9876543210",
      img: "https://via.placeholder.com/360x240?text=Card+Holder"
    },
    {
      id: 4,
      title: "Cute Keychain",
      price: 4.99,
      supplierLink: "https://www.aliexpress.com/item/1005004007654321.html",
      img: "https://via.placeholder.com/360x240?text=Keychain"
    }
  ];

  function handleOrder(product) {
    alert(`Thanks! To fulfil the order for ${product.title}, go to:\n${product.supplierLink}`);
  }

  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center p-6">
      <header className="w-full max-w-4xl flex items-center justify-between py-6">
        <div>
          <h1 className="text-3xl font-extrabold text-pink-700">Quantum Quality</h1>
          <p className="text-sm text-pink-600">Curated small essentials — shipped directly to you</p>
        </div>
        <nav className="space-x-4 text-sm text-pink-700">
          <a href="#products">Products</a>
          <a href="#how">How It Works</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="w-full max-w-4xl">
        <section className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-2xl font-semibold text-pink-700">Featured Products</h2>
          <p className="text-pink-600 mt-1">No inventory — curated from multiple suppliers for quality & style.</p>

          <div id="products" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 mt-6">
            {products.map(p => (
              <div key={p.id} className="bg-pink-50 rounded-xl overflow-hidden border border-pink-200">
                <img src={p.img} alt={p.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-pink-700">{p.title}</h3>
                  <p className="mt-2 text-pink-600">${p.price.toFixed(2)}</p>
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => handleOrder(p)}
                      className="px-3 py-2 rounded-lg bg-pink-600 text-white text-sm"
                    >
                      Order Now
                    </button>
                    <a
                      href={p.supplierLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-2 rounded-lg border border-pink-600 text-sm text-pink-600"
                    >
                      View Supplier
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-2xl font-semibold text-pink-700">How Dropshipping Works</h2>
          <ol className="list-decimal list-inside mt-3 text-pink-600 space-y-2">
            <li>Customer buys a product from your store and pays you.</li>
            <li>You place the order with the supplier and pay their price.</li>
            <li>The supplier ships the product directly to the customer.</li>
            <li>You keep the price difference as profit.</li>
          </ol>
          <p className="mt-4 text-sm text-pink-500">Use tools like Shopify, DSers, Spocket, or CJ Dropshipping to automate orders and tracking.</p>
        </section>

        <section className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-2xl font-semibold text-pink-700">Start Selling (Quick Checklist)</h2>
          <ul className="mt-3 text-pink-600 list-disc list-inside space-y-2">
            <li>Choose trending small products and add clear descriptions + photos.</li>
            <li>Set prices at least 2x supplier cost to cover fees and ads.</li>
            <li>Connect a payment gateway (Stripe or PayPal).</li>
            <li>Promote your store on TikTok, Instagram, and Pinterest.</li>
          </ul>
        </section>

        <section id="contact" className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-2xl font-semibold text-pink-700">Contact</h2>
          <p className="mt-2 text-pink-600">Questions? Email Quantum Quality at <strong>contact@quantumquality.com</strong> (replace with your real email)</p>
        </section>
      </main>

      <footer className="w-full max-w-4xl text-center text-xs text-pink-500 mt-8">
        © {new Date().getFullYear()} Quantum Quality · Dropshipping Starter
      </footer>
    </div>
  );
}
