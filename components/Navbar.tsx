export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-nav rounded-full px-6 py-3 border border-outline-variant/10 shadow-sm">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
            <span className="material-symbols-outlined text-primary" data-icon="menu">menu</span>
          </button>
          <span className="font-headline text-xl font-bold text-primary tracking-tight">Velvet Botanical</span>
        </div>
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm" data-icon="search">search</span>
            <input className="w-full bg-surface-container-high border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/60" placeholder="Search botanical collection..." type="text"/>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-surface-container-high rounded-full transition-colors relative">
            <span className="material-symbols-outlined text-primary" data-icon="shopping_cart">shopping_cart</span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
