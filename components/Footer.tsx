export default function Footer() {
  return (
    <footer className="bg-primary-container text-white px-6 pt-24 pb-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24 border-b border-on-primary-fixed-variant/30 pb-24">
          <div>
            <h2 className="font-headline text-4xl mb-4">Join Our Newsletter</h2>
            <p className="text-on-primary-container text-lg max-w-sm">Receive botanical updates and exclusive offers.</p>
          </div>
          <div>
            <form className="flex flex-col sm:flex-row gap-4">
              <input className="flex-1 bg-surface-container-high/10 border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-secondary text-white placeholder:text-on-primary-container/60" placeholder="Enter your email" type="email"/>
              <button type="button" className="bg-secondary-fixed-dim text-on-secondary-container px-8 py-4 rounded-xl font-bold hover:bg-secondary-fixed transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <span className="font-headline text-2xl mb-6 block">Velvet Botanical</span>
            <p className="text-on-primary-container text-sm leading-relaxed">
              Curating living art for refined spaces. Based in London, shipping worldwide to botanical enthusiasts and interior lovers.
            </p>
            <div className="flex gap-4 mt-8">
              <a className="p-2 bg-on-primary-fixed-variant/20 rounded-full hover:bg-secondary transition-colors" href="#">
                <span className="material-symbols-outlined text-sm" data-icon="public">public</span>
              </a>
              <a className="p-2 bg-on-primary-fixed-variant/20 rounded-full hover:bg-secondary transition-colors" href="#">
                <span className="material-symbols-outlined text-sm" data-icon="share">share</span>
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h4 className="font-medium text-secondary-fixed">Shop</h4>
              <ul className="space-y-2 text-on-primary-container text-sm">
                <li className="hover:text-white transition-colors cursor-pointer">Indoor Plants</li>
                <li className="hover:text-white transition-colors cursor-pointer">Vessels</li>
                <li className="hover:text-white transition-colors cursor-pointer">Care Kits</li>
                <li className="hover:text-white transition-colors cursor-pointer">Gift Cards</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-medium text-secondary-fixed">Support</h4>
              <ul className="space-y-2 text-on-primary-container text-sm">
                <li className="hover:text-white transition-colors cursor-pointer">Shipping</li>
                <li className="hover:text-white transition-colors cursor-pointer">Returns</li>
                <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
                <li className="hover:text-white transition-colors cursor-pointer">FAQ</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-medium text-secondary-fixed">Company</h4>
              <ul className="space-y-2 text-on-primary-container text-sm">
                <li className="hover:text-white transition-colors cursor-pointer">About Us</li>
                <li className="hover:text-white transition-colors cursor-pointer">Journal</li>
                <li className="hover:text-white transition-colors cursor-pointer">Partners</li>
                <li className="hover:text-white transition-colors cursor-pointer">Careers</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-24 pt-8 border-t border-on-primary-fixed-variant/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-on-primary-container/60">
          <p>© 2024 Velvet Botanical</p>
          <div className="flex gap-8">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-white transition-colors cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
