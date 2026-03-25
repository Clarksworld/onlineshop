export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Velvet Botanical Hero" className="w-full h-full object-cover" data-alt="Lush green botanical garden with soft sunlight filtering through leaves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfAf2ssv7Q5qMEAlQVmXK7IHbjQOB8Q1BkJ3rn-KuPie3Mdy7O2WdyXGaD_mx7FWMfYcNeO_RRF0PvhshH4g3fEFpKJ8rGm6APbjp0Gi2e__Q-L8u1pZ0E6ejbq9uYolt-uonb-02E1ZaYmIJIz4R5qVL5CgDR4FuAGi7vv3LYsUV8xFUn7zB3MnIJew2kXQnBZnsvnF6pzV_qA3Nd8wVKfmLqQGEATDl-3TMZz2n1jVJp_cmBzboD7OKu4hN5UQgIw7OETH9p6GBd"/>
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="font-headline text-6xl md:text-8xl text-white leading-[1.1] tracking-tight">
              Cultivated <br/><span className="italic font-normal">Stillness.</span>
            </h1>
            <p className="text-white/90 text-lg max-w-md leading-relaxed">
              An editorial collection of rare botanicals and curated vessels designed to transform your living space into a sanctuary.
            </p>
            <div className="flex items-center gap-4">
              <button className="bg-surface-container-lowest text-primary px-8 py-4 rounded-xl font-medium hover:bg-surface-bright transition-all shadow-xl shadow-primary/10">
                Shop Now
              </button>
              <button className="text-white border-b-2 border-white/30 py-4 px-2 hover:border-white transition-all font-medium">
                Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Bento Grid */}
      <section className="py-24 bg-surface px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-secondary font-medium tracking-widest uppercase text-xs">Curated Selection</span>
              <h2 className="font-headline text-4xl md:text-5xl mt-4 text-primary">Seasonal Highlights</h2>
            </div>
            <p className="text-on-surface-variant max-w-sm">Explore our hand-picked favorites, from architectural ferns to handcrafted terracotta.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]">
            {/* Large Feature */}
            <div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-tertiary-fixed">
              <img alt="Feature Plant" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Architectural indoor plant in a minimalist clay pot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1EIe4G8fEuimIfGXUcEwscK3ivniNgL0TvQZ6lt6arTREv-ehtJiJ-CAt8aV03JkCCMz96sLFp8hsdt0SolR1i1O_S343Twd6cdGzcRSMkdsviIXcujDR5_naCNKOixmP85If5goVloS-BDJAlmEnfcVOiU1ZabTbjGXvVUF_wxCaqUjr9yUBfrBP9FpU6GkP5TU7qgt0XWuvHX3xpFh2HdD7Z2UiaONU5s4nLk5dcBZiEqNFm_Orgtz9ZcLCZnJaO2UMt4rwOU85"/>
              <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black/40 to-transparent text-white">
                <h3 className="font-headline text-3xl">The Architectural Monstera</h3>
                <p className="mt-2 opacity-90 font-light">Limited edition specimen</p>
              </div>
            </div>
            {/* Small Feature 1 */}
            <div className="md:col-span-4 group relative overflow-hidden rounded-xl bg-secondary-fixed-dim">
              <img alt="Succulent" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Close up of a perfect geometric succulent plant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmojK3r15QwdLMf6ZQbuQHDX-HjvZ4tuIP2-0AEkz641gDAJqyJyeX-gw8HDSFo2IPHbaJMKvFyLuYYKLn48jVlmAzrensq4OGBiPYXG20rzW5eb1VRncBoKhIcx5QfZf2-_Kmvhh1DwMk6fpksVUjlM49xOhXU8Yk8dJU2xXnDfXbQvuMKuieQkFz0Ya4DGo8Tb8GfKNm8MDgBqWVbJEha0UMkH7IEZc_HebmNQzk8uTP1R6c1O3-0SVOFA9A5PElVLhGU1-7dA8i"/>
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="bg-white text-primary px-6 py-2 rounded-full font-medium">View Details</button>
              </div>
            </div>
            {/* Small Feature 2 */}
            <div className="md:col-span-4 group relative overflow-hidden rounded-xl bg-surface-container-high">
              <div className="p-8 flex flex-col h-full justify-between">
                <div>
                  <span className="material-symbols-outlined text-secondary text-4xl" data-icon="eco">eco</span>
                  <h3 className="font-headline text-2xl mt-4 text-primary">Sustainable Sourcing</h3>
                  <p className="text-on-surface-variant mt-2 text-sm leading-relaxed">Every plant is ethically grown in our local partner nurseries using organic methods.</p>
                </div>
                <a className="text-secondary font-semibold text-sm underline underline-offset-4" href="#">Learn more</a>
              </div>
            </div>
            {/* Small Feature 3 */}
            <div className="md:col-span-4 group relative overflow-hidden rounded-xl">
              <img alt="Vessel" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="Modern minimalist white ceramic flower vase" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsMHVSdA3XH5cb4cLZQCOjtJl1t96JLQAbHsmmrNuxzV_dgqtHqrGyfPc6-kD1cD_SZn6DRr-h1TGUpcOV_EhfcxUkFjuq-SIZT-LnR3M7p4jvx8IeSzHoWDLn3QND-a0N77xJaljoK5x7ErNvIs3LNLBY1P8EtAXGcYnvnTdAqC4y9z2JzGkepROD6_XxEjHHr1VTOh124lxw1OVEcG4i4KTv5rbLLchFRDnp-IwIj7kw_JyJ4ameqF4FPK71bmWZGE6S3T7lfD6x"/>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-surface-container-low px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-headline text-3xl text-primary">Shop Collection</h2>
            <div className="flex gap-2">
              <button className="p-2 border border-outline-variant/30 rounded-full hover:bg-white transition-colors">
                <span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
              </button>
              <button className="p-2 border border-outline-variant/30 rounded-full hover:bg-white transition-colors">
                <span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Product 1 */}
            <div className="group">
              <div className="aspect-[4/5] bg-surface-container-lowest rounded-xl overflow-hidden mb-4 transition-all duration-500 group-hover:translate-y-[-8px]">
                <img alt="Product" className="w-full h-full object-cover" data-alt="Emerald green leafy plant in a textured chocolate brown pot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLsKPY6jHPyT43qUbiktvRFmmT8DgfhprjUyac846WvnlG3mYKCIIXe4uDEOtblnFEyUR8xwxKcKrTLst7HbN5mGGuKxzQHPAcVgsfu_Q8KyEDECySQ-_BovXz6yJp6QvayuJ6IEH4CStUw7dhcJrOJWcalaoMNxKyjrHOVmvOhYhrCti6q7REayTkcCGBHlkp_RYAl-cLboqXInv3NbUaCo4OwWjApSOHwuuB1H888jJg7WqxR381XYpZ5AZhhHOq0g3ODkJmbYkO"/>
              </div>
              <h4 className="font-headline text-lg text-primary">Velvet Alocasia</h4>
              <p className="text-on-surface-variant text-sm mt-1">$48.00</p>
            </div>
            {/* Product 2 */}
            <div className="group">
              <div className="aspect-[4/5] bg-surface-container-lowest rounded-xl overflow-hidden mb-4 transition-all duration-500 group-hover:translate-y-[-8px]">
                <img alt="Product" className="w-full h-full object-cover" data-alt="Dainty pink flowered plant on a marble surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEfuDHv8clGKqNUeROKfM6gdS1G3PIMSDPt8obQnwbPrxXhZHmN23C_2sTaaAWfRvB0fzaFHoXy2chwcOpEqSPC2OB3OylI60MLIczU27eDzLOxKpDkZ3SWzRuVZ3MYz2fLrrzE11_uxsu6c4_xJD_814woGFcetIamrk2EPJLNXzA1SA8SXICB7Ef6hQzaJhweQ6yPFQfnxorAwQP8ffkLBZX37P3RNCCeszc46Hhb_I6gvJwuOUUyagkGy1bnv7I_aa5z2Y8JLUg"/>
              </div>
              <h4 className="font-headline text-lg text-primary">Dusty Rose Fern</h4>
              <p className="text-on-surface-variant text-sm mt-1">$34.00</p>
            </div>
            {/* Product 3 */}
            <div className="group">
              <div className="aspect-[4/5] bg-surface-container-lowest rounded-xl overflow-hidden mb-4 transition-all duration-500 group-hover:translate-y-[-8px]">
                <img alt="Product" className="w-full h-full object-cover" data-alt="Tall snake plant in a modern concrete vessel" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU-NllH33msMGLX6q2iNvfzMw1iewb_OSCFyjSuI5GZflqDhNXHWGJW2tNhFDoyZigJa_dpPAN-FncDQrPN9P72nvXFrBOOViN_TOdBR8mCdpyLpzfdfF-qNlm_VM7cQ5clXDN4ALJUymP1n6BA35S4-RyR8cHtawn3N267DpPT7Pmjy1NSh6UbEukNViQvJ7qxNb2yykxVMNuLcaeoV0nNPueTETZqrVNWE2Agz1PZVs99TqiWKYLygz6aDH_Rsldoc1obxn7URpS"/>
              </div>
              <h4 className="font-headline text-lg text-primary">Columnar Snake Plant</h4>
              <p className="text-on-surface-variant text-sm mt-1">$62.00</p>
            </div>
            {/* Product 4 */}
            <div className="group">
              <div className="aspect-[4/5] bg-surface-container-lowest rounded-xl overflow-hidden mb-4 transition-all duration-500 group-hover:translate-y-[-8px]">
                <img alt="Product" className="w-full h-full object-cover" data-alt="Small desktop succulent arrangement in a stone bowl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ4ZedYfliY7IBFYRB2kYjWEO3iDXqFSZDWk-PEUUh3TjW4sIwvU_Alu0CFYq0CADhkgW3XrLLRathy1Brm3TZ8p7adLrl3FRU6hFf7XuEUyd38hSlWDuSWisJE1GUdvann0Rrx3YWoz2g0IZO6v8Rw-htGkNlyDUEr0HOjT1ADtmvYh0MNx0d97ANzWTY69TlUeMA8rSVwRW-oNansxfI4yFvMb5LzKF6WnQ6CTTSGKj-iLOIC2SAFerj1DYYrYpxFIyuRibmMRAM"/>
              </div>
              <h4 className="font-headline text-lg text-primary">Obsidian Succulent</h4>
              <p className="text-on-surface-variant text-sm mt-1">$28.00</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Experience Section */}
      <section className="py-24 bg-tertiary-fixed px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 relative">
            <div className="aspect-square rounded-xl overflow-hidden rotate-2 bg-surface-container-high translate-x-4">
              <img alt="Botanical Care" className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000" data-alt="Hands gently pruning a plant leaf with vintage shears" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgSOe_WZC7fkZ82nkEIfwYxJyfKfRxKYe10bio7GoKR8w1NSoOLNQNObqa8V_nP7dCOHO5uwbW9C2Xz0gqSMzMgI1xhsIW0xDaFTIWpdkMX28MbD5Xb6Gen9yUyBiGHYNteDincefFjjjiwSfmvb694BvE1wNjEDFWIbVOAudPDX_FWgdX_R30baMLMZJLfL_g6jfCzwj5ukWuCbG1FZVEmxhgfn4SQj_tU0kCIm9raUQkjUsH2_zihDPdZSIsUQcHdqfniXL-ytPC"/>
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 rounded-xl overflow-hidden -rotate-3 border-[12px] border-tertiary-fixed shadow-2xl hidden md:block">
              <img alt="Pottery" className="w-full h-full object-cover" data-alt="Row of clay pots drying in a sunny window" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9aXcUPKXZIagDpUIzKka9urokfS3vQOrjKhsCohzU-XjyWfwSLobqo1SPbjNAFM_lV_yQEK5gRhpYKDE6UZTmP3-wUZZ7lG0sj-mAfDnvP90ssUABecftbPt66RkSHZe5Ziiu39uV66bJKaoNrGX-IhSx3jkGrqaEIQdblIeylRSTFRh4ut0-Zn3bTSern0KN9JMGuEFXP6VO8omlrBMG7VTJNIplLPFQGST-0Dgg6MXgibcgdfP_TguyD5x1qB1WI19AG5VMZAun"/>
            </div>
          </div>
          <div className="md:w-1/2 space-y-6">
            <span className="text-secondary font-medium tracking-widest uppercase text-xs">Our Philosophy</span>
            <h2 className="font-headline text-5xl text-primary leading-tight">Crafted for the <br/>Modern Home</h2>
            <p className="text-on-surface-variant leading-relaxed text-lg">
              We believe that living with plants should be a sensory journey. From the velvety texture of a leaf to the earthy scent of fresh terracotta, each element is selected for its ability to foster a deeper connection to nature.
            </p>
            <div className="pt-4">
              <button className="bg-primary text-white px-8 py-3 rounded-xl hover:opacity-90 transition-opacity">Read the Journal</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
