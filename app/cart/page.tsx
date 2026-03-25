export default function CartPage() {
  return (
    <main className="min-h-screen flex flex-col pt-20">
      {/* Search Bar Section */}
      <header className="glass-header sticky top-0 z-40 w-full px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="hover:bg-surface-container-high p-2 rounded-full transition-colors">
             <span className="material-symbols-outlined text-on-surface">arrow_back</span>
          </button>
          <h1 className="font-headline text-2xl font-bold text-primary">Checkout</h1>
        </div>
        <div className="relative">
          <span className="material-symbols-outlined text-on-surface text-3xl">shopping_cart</span>
          <span className="absolute -top-1 -right-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">3</span>
        </div>
      </header>

      {/* Main Page Content (The Background) */}
      <div className="flex-1 max-w-7xl mx-auto w-full p-8 md:p-12 opacity-40 pointer-events-none">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Decorative Bento Elements */}
          <div className="space-y-8">
            <div className="bg-tertiary-fixed rounded-xl p-10 h-64 flex flex-col justify-end">
              <h2 className="font-headline text-4xl text-on-tertiary-fixed mb-4">Nature's Essence</h2>
              <p className="text-on-tertiary-fixed-variant max-w-sm">Curated botanical wonders for your contemporary sanctuary.</p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="aspect-square bg-surface-container-high rounded-xl overflow-hidden">
                <img className="w-full h-full object-cover" data-alt="Close up of a green leaf" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0wpWOwkukNzWt_K2E5spJueBEhACLg-PbfHH4gVNTvTUd2OYuhTF1vXkMIiWfccWppk1Oj03cfDjHRUifeHIjbGfPpX45_UrNjEpOiHRxgxDEDkakfwRDsyc7kQkr6j-dGJljofjsO3LS1Ek9u6uY__J1oPQboGAAdXD0zvY4zO3AS_meKmiTZTLcDsgjSuIdni9t2IrjqNkZrZAh9QbcUuqyXmIGYBgaAVKzMg1OjubqxM9GJQqhbWhH8MllrDGFI4UpeVQUd648"/>
              </div>
               <div className="aspect-square bg-primary-fixed-dim rounded-xl overflow-hidden">
                <img className="w-full h-full object-cover" data-alt="Minimalist plant in a ceramic pot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCs9NKgdPPvllRrD_bfpS4I7ntxo-4FlQD6Sxd09xnwuiBNAyNEgutTrxzwAXYO31tV_iIBjS7-xMGVl5TE7mIMp41XIw27NG1BAhjXH59dznW3LySDdNsd352a9tEZiPYu-rDi8YHZ4sbYuLu2zwr3pBG_81dHe3pqCIa4CNRQpJox8PporiBEuzEfXzPkZeUoaMGSe7NeMX9M9j4RYe4EyHsHl49pLY0jhme7I76FFtwpwpnNZ9702elySqTK33XriWXXW8I5yWFK"/>
              </div>
            </div>
          </div>
          <div className="bg-surface-container rounded-xl p-10 flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-6xl text-primary-container mb-6">spa</span>
            <h3 className="font-headline text-2xl text-primary mb-2">Sustainable Luxury</h3>
            <p className="text-on-surface-variant">Every product is ethically sourced and hand-packaged in recycled materials.</p>
          </div>
        </div>
      </div>

      {/* Cart Slide-out Drawer Overlay */}
      <div className="fixed inset-0 top-20 bg-primary/20 backdrop-blur-sm z-50 flex justify-end">
        {/* The Drawer */}
        <aside className="w-full max-w-md bg-surface h-full flex flex-col shadow-2xl relative">
          {/* Drawer Header */}
          <div className="p-6 border-b border-outline-variant/15 flex items-center justify-between">
            <h2 className="font-headline text-2xl text-primary">Your Cart</h2>
            <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* ProgressBar (Shared Component) */}
          <div className="px-6 py-4 bg-tertiary-fixed/30">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-medium text-on-tertiary-fixed-variant">Shipping</span>
              <span className="text-xs font-bold text-on-tertiary-fixed">Step 1 of 3</span>
            </div>
            <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
               <div className="h-full bg-secondary w-1/3 rounded-full"></div>
            </div>
            <p className="text-[10px] text-on-surface-variant mt-2">You're $25 away from free shipping!</p>
          </div>

          {/* Cart Items Scroll Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Item 1 */}
            <div className="flex gap-4 group">
              <div className="w-20 h-24 bg-surface-container rounded-xl overflow-hidden flex-shrink-0 transition-transform group-hover:scale-[1.02]">
                <img className="w-full h-full object-cover" data-alt="Organic glass spray bottle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTCLC57Z9ouDqErYp55sHbec9pStg5Y0oy4o8vqBWNsizh-0MQXc37DwxdbXExEnKZTkNgC0wxkX1E-LVYwME65j9B1j-27U0Vnw-D3XZxXVqzcjij74mnLG0SSgC3Wumi10XpNezrS7Qjt7BiubB_OOpoUexhBYadMd3oDuq9VIJkHcErq8scwQDyWkbBwDTO27G0XXx0LuuEIe6TGWBK6koMgVbJNo8fR3sN92uk99ZdIL2Up8AYnw6RXK1ziPoIbMPW3_pSEeMV"/>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="font-headline text-lg text-primary leading-tight">Amber Mist Flora</h4>
                    <span className="text-sm font-medium text-primary">$42.00</span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">250ml • Lavender &amp; Cedar</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center bg-surface-container-high rounded-xl px-2 py-1">
                     <button className="w-6 h-6 flex items-center justify-center hover:bg-surface-container-lowest rounded-lg text-on-surface-variant">
                        <span className="material-symbols-outlined text-sm">remove</span>
                     </button>
                     <span className="px-3 text-xs font-semibold">1</span>
                     <button className="w-6 h-6 flex items-center justify-center hover:bg-surface-container-lowest rounded-lg text-on-surface-variant">
                        <span className="material-symbols-outlined text-sm">add</span>
                     </button>
                  </div>
                  <button className="text-xs text-on-surface-variant hover:text-error underline underline-offset-4 decoration-outline-variant transition-colors">Remove</button>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex gap-4 group">
              <div className="w-20 h-24 bg-surface-container rounded-xl overflow-hidden flex-shrink-0 transition-transform group-hover:scale-[1.02]">
                <img className="w-full h-full object-cover" data-alt="Minimal ceramic candle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATl1UMnbRdZrp84vm9fvo6PU1pYjTvCFPOuZe04xKWAQCqu9Gth92sGYtUDZB_jStmVApQ8vL4vGTMYf66GhHUH_EZX6I463o6ZTwyafHCuOR2vn01oIQ7PMn9wmDNN0RV_roG5LyzPsts9ctN-gpBCsKWCTD2P0GzDVCPwS8Xec8yb6XmqQrkieBPXWiDwD8myI2yWKKxchxo2PYyNlibDgzHN1nMCt9iY2rssVKCu6x_NgqbUiFO0GARKNUm1WVdHL879qRIr8vL"/>
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="font-headline text-lg text-primary leading-tight">Terrazzo Vessel</h4>
                     <span className="text-sm font-medium text-primary">$85.00</span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1">Small • Desert Clay</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center bg-surface-container-high rounded-xl px-2 py-1">
                     <button className="w-6 h-6 flex items-center justify-center hover:bg-surface-container-lowest rounded-lg text-on-surface-variant">
                       <span className="material-symbols-outlined text-sm">remove</span>
                     </button>
                     <span className="px-3 text-xs font-semibold">1</span>
                     <button className="w-6 h-6 flex items-center justify-center hover:bg-surface-container-lowest rounded-lg text-on-surface-variant">
                       <span className="material-symbols-outlined text-sm">add</span>
                     </button>
                  </div>
                  <button className="text-xs text-on-surface-variant hover:text-error underline underline-offset-4 decoration-outline-variant transition-colors">Remove</button>
                </div>
              </div>
            </div>
          </div>

          {/* Footer / Checkout Section */}
          <div className="bg-surface-container-low p-6 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-col">
                <span className="text-sm font-headline text-primary">Apply Discount</span>
                <span className="text-[10px] text-on-surface-variant">Have a promo code? Enter it below.</span>
              </div>
              <div className="flex gap-2">
                 <input className="flex-1 bg-surface-container-lowest border-none rounded-xl text-sm focus:ring-1 focus:ring-primary/20 placeholder:text-outline/50 px-4" placeholder="Promo Code" type="text"/>
                 <button className="bg-secondary-fixed-dim text-on-secondary-container px-4 py-2 rounded-xl text-xs font-bold hover:brightness-95 transition-all">Apply</button>
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-2 pt-2">
               <div className="flex justify-between text-sm">
                 <span className="text-on-surface-variant">Subtotal</span>
                 <span className="text-primary font-medium">$127.00</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-on-surface-variant">Shipping</span>
                 <span className="text-secondary font-medium">Calculated at checkout</span>
               </div>
               <div className="flex justify-between text-lg font-headline pt-2 border-t border-outline-variant/15">
                 <span className="text-primary">Total</span>
                 <span className="text-primary">$127.00</span>
               </div>
            </div>

            {/* Proceed Button */}
            <button className="w-full bg-primary-container text-on-primary py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity">
              <span>Proceed to Checkout</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
            <div className="text-center">
              <p className="text-[10px] text-on-surface-variant opacity-60">© 2024 Velvet Botanical</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
