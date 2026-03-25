export default function ProductDetails() {
  return (
    <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      {/* Search Bar Section */}
      <div className="mb-12 max-w-2xl mx-auto">
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-outline">search</span>
          </div>
          <input className="w-full bg-surface-container-high border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline focus:ring-1 focus:ring-primary/20 transition-all" placeholder="Search botanical collection..." type="text"/>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-16 items-start">
        {/* Left: Image Gallery (Asymmetric Layout) */}
        <div className="w-full lg:w-[60%] grid grid-cols-12 gap-4">
          <div className="col-span-12 rounded-xl overflow-hidden bg-surface-container aspect-[4/5] relative">
            <img alt="Main product" className="w-full h-full object-cover" data-alt="Large fiddle leaf fig in ceramic pot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBia7gB7q0xoUIXavWlfJ03R0-qchi71ZYiV5ckzffdZbKm4DxktRXZOZUkihMGjquhXW0jUg0kUPBeSDmvyooxhco1Fi31Sz8NrOwriEKF3s1-MF4khpyXzAJ-gJrFvZBewgcekSIW5kwGHIDDpXSKyu-8YyWdI4GKoxGHzwu55xgpDBAAEM0LHlHCeeQ2B-eBPmp5Ky8-72TuozOdlUEWGv6IzbdQYDVKsYmI7fGNNqU4GMPNX10KHkhYtP2_Re6HpmiwmWZ1vKjV"/>
            <div className="absolute top-6 left-6 bg-tertiary-fixed px-4 py-1 rounded-full text-xs font-semibold tracking-wider text-on-tertiary-fixed">FEATURED CURATION</div>
          </div>
          <div className="col-span-6 rounded-xl overflow-hidden bg-surface-container aspect-square mt-4">
            <img alt="Detail 1" className="w-full h-full object-cover" data-alt="Close up of lush green leaves textures" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvRo0M1D7au08Y7oH1jkSBqLPpeag1vDT63bhkUg-5f-japQOSKh_hJRD_I4GdrGNX1EC-BJY5KJvitOzeSsg3YtPhZKfPaBOj4uuX44X2KjG9YD4sb0c0AKCFgjc99ZCL0vUkHMDeeN1Ch8cQmsxR1GZloXT87cSJVTVs6yeuWVvKGKUUN9_X9NK0LwEYpM5Biri59HuwkEVIBnPe6eQn9f2PLOALPtI3S1B8lbUaPmvLzzmL42uQyMsu2mHCzkZxnDjWlCRKA4zX"/>
          </div>
          <div className="col-span-6 rounded-xl overflow-hidden bg-surface-container aspect-square -mt-8">
            <img alt="Detail 2" className="w-full h-full object-cover" data-alt="Plant lifestyle shot in airy room" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvcX3p3cX76FKcPUuO-Jvft5g7KLbbEQ17aWw0CgvMKVUFejjtq5mjqFCLEwuDEO1fNT0zRTbIvHhbFCYBy_Gy_cTDA9Dt3yXG2iaFG9h2byc82ayp4QmzqeB3n5KluNv059eJ3G2nhJeH-2VPhlA_AamZ457ktzV-uvGyXwihiFxQg9zxceyXdxBU0i2UbszbONUXjxYpaeCa6V090JuQwR7l77P8Br_e0-xSrXB0Grr1yr_3dCxl6dHRoRvQZf4Ax-XCsntHmmFM"/>
          </div>
          <div className="col-span-12 rounded-xl overflow-hidden bg-tertiary-fixed py-12 px-8 flex justify-center items-center mt-4">
            <div className="text-center max-w-sm">
              <span className="material-symbols-outlined text-4xl text-on-tertiary-fixed-variant mb-4">eco</span>
              <p className="font-headline text-lg text-on-tertiary-fixed italic">"Nature's architecture for the modern sanctuary."</p>
            </div>
          </div>
        </div>

        {/* Right: Product Info */}
        <aside className="w-full lg:w-[40%] lg:sticky lg:top-32">
          <div className="mb-4 text-secondary font-semibold text-xs tracking-[0.2em] uppercase">Limited Release</div>
          <h1 className="font-headline text-5xl text-primary leading-tight mb-4">Velvet Emerald Alocasia</h1>
          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl font-light text-on-surface-variant">$124.00</span>
            <span className="bg-surface-container-high px-3 py-1 rounded-lg text-xs font-medium text-secondary italic">In Stock</span>
          </div>
        <div className="space-y-6 mb-12">
            <p className="text-on-surface-variant leading-relaxed">
              A masterclass in organic geometry. The Velvet Emerald Alocasia features deep, iridescent foliage with silver veining that catches the morning light. Curated for the discerning collector seeking to anchor their space with living sculpture.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-surface-container-low border-b border-outline-variant/10">
                <div className="text-[10px] uppercase tracking-widest text-outline mb-1">Height</div>
                <div className="text-sm font-medium text-primary">24" - 28"</div>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low border-b border-outline-variant/10">
                <div className="text-[10px] uppercase tracking-widest text-outline mb-1">Light</div>
                <div className="text-sm font-medium text-primary">Bright Indirect</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <button className="w-full bg-primary-container text-on-primary py-5 px-6 rounded-xl font-medium text-sm flex items-center justify-center gap-3 transition-transform hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-primary/5">
              <span className="material-symbols-outlined text-lg" style={{fontVariationSettings: "'FILL' 1"}}>shopping_bag</span>
              Add to Cart
            </button>
            <button className="w-full bg-secondary-fixed-dim text-on-secondary-container py-5 px-6 rounded-xl font-medium text-sm transition-transform hover:scale-[1.01] active:scale-[0.99]">
              Ask a Question
            </button>
          </div>

          {/* Features Accordion/List */}
          <div className="mt-12 space-y-6">
            <div className="group border-b border-outline-variant/20 pb-4">
              <div className="flex justify-between items-center cursor-pointer">
                <span className="font-headline text-lg text-primary">Key Features</span>
                <span className="material-symbols-outlined text-outline">expand_more</span>
              </div>
              <div className="mt-4 text-sm text-on-surface-variant space-y-3">
                <div className="flex gap-3">
                  <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                  <span>Organic, non-toxic fertilizers used throughout growth.</span>
                </div>
                <div className="flex gap-3">
                  <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                  <span>Sustainably sourced terracotta vessel included.</span>
                </div>
                <div className="flex gap-3">
                  <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                  <span>Each plant is hand-selected by our lead curator.</span>
                </div>
              </div>
            </div>
            <div className="group border-b border-outline-variant/20 pb-4">
              <div className="flex justify-between items-center cursor-pointer opacity-60">
                <span className="font-headline text-lg text-primary">Shipping &amp; Care</span>
                <span className="material-symbols-outlined text-outline">add</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Curator's Note (Bento Section) */}
      <section className="bg-tertiary-fixed py-24 px-6 mb-20 mt-20 rounded-xl">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <h2 className="font-headline text-4xl text-primary mb-6">The Curator's Perspective</h2>
            <p className="text-on-tertiary-fixed-variant leading-loose mb-8">
              We believe spaces are canvases. This specific Alocasia variety was chosen for its dramatic verticality and the soft, tactile quality of its leaves. It doesn't just fill a corner; it commands it.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img alt="Curator" data-alt="Portrait of the botanical curator" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZWkheEyIvZCeYFFinaKULlB8jLEFFvFf11HVwK9phGajt7Kh_Oc1oyYgcFH7rn8evZg-nh7U6LN8CZIFZnFWrDQ7AYeYj-PV48J72uLOSFg8RTk7XP3NKB8DxjSQrORTuFMDl8-l5TMESNHSUXZ0TL5dctCwMlvMFxUkKGL4FqaCVoAdOMccccq8LqnbDhe9i6GD9Tk_LCYyOaNpvT-L4EAOJuJ_ZQl74vFPEN5SKsdQEKRe7psPSOm-1SIkqCTWqGR0M8kyNKP3C"/>
              </div>
              <div>
                <div className="text-sm font-bold text-primary">Julian Vance</div>
                <div className="text-xs text-on-tertiary-fixed-variant italic">Lead Botanist</div>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 gap-4">
            <div className="rounded-xl overflow-hidden h-64">
              <img className="w-full h-full object-cover" data-alt="Dense green foliage detail" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmz5CHqO6tr_X433YBJ0PlG88FmkzER2zlFrtKJUIOz7TTEdCRfnZNvO-4htDXy3zVMXNQfZlPJ6DyHbvJU8cEuJ6mHYGrM0bbLdL3kNvsXLP-gwCTkMyKaQXkNCTxOgPpmSKk2nZBlXVOtvbjP-oCgJIY5reNmXGAPoR60ms7LprxZ9-xBMVLGwJxlNTUUCd9MDYMJCkCx70kXXHgTMT4yWEnyrTxFQqxIzC1VJ_lwMFZ8XSTH1Qlg-u-GlolBqS8jYtorIBMFM6Y"/>
            </div>
            <div className="rounded-xl overflow-hidden h-80 -mt-12">
              <img className="w-full h-full object-cover" data-alt="Modern plant stand in studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfBQWR4yZyH-pO9XTRhtFSTFIww1ubH2OLCieQxCSd4ahuG65nwPhosOg4aULsCAJv4nfhyx3GJzjghVYXtsRARgELysRahrFEKLuqgn-DVS7DThwQvn2AlgSkJhoAKiQFrD36QwVB7WWd6RXCpaWEbuuC85yEOIshEbsw1Qan8j_HFm4tWafWUDHwRfYujFgiq1nW8wS7hdh8opSvZ7-rAK6ncdFhUsMvEQaVyuOglL2PoLDtreDKFbukTCQPCjGZ9y9pcTcFWDx9"/>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
