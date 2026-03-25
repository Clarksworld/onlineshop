export default function AdminAddProduct() {
  return (
    <div className="flex min-h-screen w-full bg-background text-on-surface">
      {/* SideNavBar (Shared Component) */}
      <aside className="w-64 bg-surface-container-low border-r border-outline-variant/15 flex flex-col sticky top-0 h-screen z-20">
        <div className="p-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-primary-fixed" style={{fontVariationSettings: "'FILL' 1"}}>eco</span>
            </div>
            <div>
              <h1 className="text-primary font-headline text-lg leading-tight">Velvet Botanical</h1>
              <p className="text-on-surface-variant text-xs font-label">Admin Panel</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-on-surface-variant hover:bg-surface-container" href="#">
            <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
            <span className="font-label text-sm">Dashboard</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed font-medium" href="#">
            <span className="material-symbols-outlined" data-icon="inventory_2" style={{fontVariationSettings: "'FILL' 1"}}>inventory_2</span>
            <span className="font-label text-sm">Products</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-on-surface-variant hover:bg-surface-container" href="#">
            <span className="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
            <span className="font-label text-sm">Orders</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-on-surface-variant hover:bg-surface-container" href="#">
            <span className="material-symbols-outlined" data-icon="sell">sell</span>
            <span className="font-label text-sm">Discount Codes</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-on-surface-variant hover:bg-surface-container" href="#">
             <span className="material-symbols-outlined" data-icon="question_answer">question_answer</span>
             <span className="font-label text-sm">Enquiries</span>
          </a>
        </nav>
        <div className="p-4 border-t border-outline-variant/15 space-y-1">
           <a className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-on-surface-variant hover:bg-surface-container" href="#">
             <span className="material-symbols-outlined" data-icon="settings">settings</span>
             <span className="font-label text-sm">Settings</span>
           </a>
           <a className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-error hover:bg-error-container/20" href="#">
             <span className="material-symbols-outlined" data-icon="logout">logout</span>
             <span className="font-label text-sm">Logout</span>
           </a>
        </div>
      </aside>

      <main className="flex-1 flex flex-col relative z-20">
        {/* TopNavBar (Shared Component) */}
        <header className="glass-nav sticky top-0 z-50 px-8 py-4 flex items-center justify-between border-b border-outline-variant/10">
          <div className="flex items-center gap-4">
             <span className="text-on-surface-variant font-label text-sm">Velvet Botanical Admin</span>
             <span className="text-outline-variant">/</span>
             <span className="text-primary font-medium text-sm">Add New Product</span>
          </div>
          <div className="flex items-center gap-6">
             <div className="relative group">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-xl">search</span>
                <input className="bg-surface-container-high border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 w-64 transition-all" placeholder="Search catalog..." type="text"/>
             </div>
             <div className="flex items-center gap-3 border-l border-outline-variant/30 pl-6">
                <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full relative">
                  <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
                  <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-background"></span>
                </button>
                <div className="flex items-center gap-2 cursor-pointer">
                  <img className="w-8 h-8 rounded-full object-cover grayscale opacity-80" data-alt="Admin user profile portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqjsiIug5Eb8eVRjmipjfBXpFXnNGAn3JXFCppcX-IwHbAHIlAx5SW7sOp3ZbdmBiRchaXfIhxH-htEsOVn-7ELkrp33-udAJrUV0WRrAqK9AQbzwk1xGbGbl7acxz7DZ7DX8KzkBb0LuqTYIko51dHYRjonmWPbOag5_oe3T9rQMBQEPVGyoob5C_DPc6Je5rhGOR5iM8HIJ9A2lTI5t8ewqehaacN6xUv2LKpGyEFuXfOENuc9pU4vRdeLkU26apulsBPd-lRcOD"/>
                  <span className="material-symbols-outlined text-on-surface-variant" data-icon="account_circle">account_circle</span>
                </div>
             </div>
          </div>
        </header>

        {/* Creative Canvas: Product Form */}
        <div className="p-12 max-w-6xl mx-auto w-full z-10 bg-background rounded-l-3xl shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
             <div className="max-w-xl">
               <h2 className="text-4xl font-headline text-primary mb-4 leading-tight">Create a New Masterpiece</h2>
               <p className="text-on-surface-variant text-lg leading-relaxed">Stage your latest botanical creation. Fill in the details below to add it to the curated collection.</p>
             </div>
             <div className="flex gap-4">
                <button className="px-8 py-3 rounded-xl border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-colors font-medium">
                  Discard Draft
                </button>
                <button className="bg-primary-container text-on-primary px-8 py-3 rounded-xl font-medium hover:brightness-110 transition-all shadow-xl">
                  Publish Product
                </button>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
             {/* Left Column: Media & Visuals */}
             <div className="lg:col-span-5 space-y-8">
                <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm">
                   <h3 className="font-headline text-xl mb-6 text-primary">Product Imagery</h3>
                   <div className="aspect-[4/5] bg-surface-container-low rounded-2xl border-2 border-dashed border-outline-variant flex flex-col items-center justify-center p-8 group cursor-pointer hover:bg-tertiary-fixed/30 transition-all">
                     <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-primary text-3xl">add_photo_alternate</span>
                     </div>
                     <p className="text-on-surface text-sm font-medium mb-1">Click to upload image</p>
                     <p className="text-on-surface-variant text-xs text-center">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                   </div>
                   <div className="grid grid-cols-3 gap-3 mt-4">
                      <div className="aspect-square rounded-xl bg-surface-container-high flex items-center justify-center opacity-50">
                        <span className="material-symbols-outlined text-outline">image</span>
                      </div>
                      <div className="aspect-square rounded-xl bg-surface-container-high flex items-center justify-center opacity-50">
                        <span className="material-symbols-outlined text-outline">image</span>
                      </div>
                      <div className="aspect-square rounded-xl bg-surface-container-high border-2 border-dashed border-outline-variant flex items-center justify-center">
                        <span className="material-symbols-outlined text-outline text-sm">add</span>
                      </div>
                   </div>
                </div>
                <div className="bg-tertiary-fixed p-8 rounded-3xl">
                   <div className="flex items-center gap-3 mb-4">
                      <span className="material-symbols-outlined text-on-tertiary-fixed-variant">tips_and_updates</span>
                      <h4 className="font-headline text-on-tertiary-fixed">Curator's Tip</h4>
                   </div>
                   <p className="text-on-tertiary-fixed-variant text-sm leading-relaxed">
                     Use high-contrast photography with natural lighting to highlight the organic textures of your botanical products. Velvet Botanical users prefer images that evoke a tactile sensation.
                   </p>
                </div>
             </div>

             {/* Right Column: Form Details */}
             <div className="lg:col-span-7 bg-surface-container-low p-10 rounded-3xl space-y-8">
                <div className="space-y-6">
                   {/* Product Name */}
                   <div className="space-y-2">
                     <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant block ml-1">Product Name</label>
                     <input className="w-full bg-surface-container-lowest border-none rounded-xl p-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/10 transition-all text-lg font-headline" placeholder="e.g., Midnight Fern Essence" type="text"/>
                   </div>

                   <div className="grid grid-cols-2 gap-6">
                      {/* Price */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant block ml-1">Price (USD)</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">$</span>
                          <input className="w-full bg-surface-container-lowest border-none rounded-xl p-4 pl-8 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/10 transition-all" placeholder="0.00" type="number"/>
                        </div>
                      </div>
                      {/* Category */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant block ml-1">Category</label>
                        <select className="w-full bg-surface-container-lowest border-none rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/10 appearance-none transition-all">
                          <option>Select Category</option>
                          <option>Living Botanicals</option>
                          <option>Essential Oils</option>
                          <option>Curated Ceramics</option>
                          <option>Limited Editions</option>
                        </select>
                      </div>
                   </div>

                   {/* Description */}
                   <div className="space-y-2">
                     <label className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant block ml-1">Description</label>
                     <textarea className="w-full bg-surface-container-lowest border-none rounded-xl p-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/10 transition-all leading-relaxed" placeholder="Describe the soul of this product..." rows={6}></textarea>
                   </div>
                </div>

                {/* Additional Details Bento */}
                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-surface-container p-5 rounded-2xl flex items-center justify-between">
                     <div>
                        <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-tighter">Inventory</p>
                        <p className="text-lg font-medium">In Stock</p>
                     </div>
                     <div className="w-10 h-10 bg-surface-container-highest rounded-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                     </div>
                   </div>
                   <div className="bg-secondary-container/30 p-5 rounded-2xl flex items-center justify-between border border-secondary-container/50">
                     <div>
                        <p className="text-xs font-semibold text-on-secondary-fixed-variant uppercase tracking-tighter">Visibility</p>
                        <p className="text-lg font-medium">Public Store</p>
                     </div>
                     <div className="w-10 h-10 bg-secondary-container/60 rounded-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-secondary text-sm">visibility</span>
                     </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Signature Gradient Accent for depth */}
        <div className="fixed bottom-0 right-0 w-64 h-64 opacity-5 pointer-events-none translate-x-1/4 translate-y-1/4 z-0" style={{background: 'radial-gradient(circle, #3e2723 0%, transparent 70%)'}}></div>
      </main>
    </div>
  );
}
