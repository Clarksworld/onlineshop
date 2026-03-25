export default function Catalog() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      {/* Hero Editorial Section */}
      <section className="mb-20 grid grid-cols-12 gap-8 items-center pt-16">
        <div className="col-span-12 lg:col-span-5 pr-8">
          <span className="text-secondary font-medium tracking-widest uppercase text-xs mb-4 block">New Season Arrival</span>
          <h2 className="text-6xl text-primary leading-tight mb-6">Curating Nature's Finest Textures</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed mb-8 opacity-90">Experience the intersection of organic growth and editorial design. Our winter collection brings the resilience of the forest into your living space.</p>
          <div className="flex gap-4">
            <button className="bg-primary-container text-on-primary px-8 py-4 rounded-xl font-medium hover:opacity-90 transition-opacity">Browse Catalog</button>
            <button className="border border-outline-variant/30 text-primary px-8 py-4 rounded-xl font-medium hover:bg-surface-container transition-colors">Our Story</button>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-4 relative h-[500px]">
          <div className="rounded-xl overflow-hidden h-[80%] mt-auto bg-tertiary-fixed shadow-sm">
            <img alt="Exotic leafy plant in ceramic pot" className="w-full h-full object-cover mix-blend-multiply opacity-80" data-alt="Deep green monstera leaves against a neutral wall" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEVGt-gBibkDOnjk-j98cvLKDOwzIrDhUr65F82SQxmF8GFrgfnQHywkrpWgJtWSxAz5saCFXbsdbSRP0kwWRX9dgGb797BeP0-d1Pc7hsARH846qUWNx_YCZNshHM2sJ6jKq0bx21t3GMqUsy77LDYyMtErcHdYlqwh6IYVRGIdpmWXcwZAbMrQu4k5Purbt_AjhPS9i3Um-bXHnl-7AdOrceP9PF4fjm5-rn79waZyjepRV2hcgiyjI00RnRIBDCRDQY9AMSMSnK"/>
          </div>
          <div className="rounded-xl overflow-hidden h-[90%] bg-secondary-fixed-dim shadow-sm -mt-6">
            <img alt="Cactus variety" className="w-full h-full object-cover mix-blend-multiply opacity-80" data-alt="Collection of varied cacti in terracotta pots" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADkP71eBMtsnLr9hf-0LK2JNJvn_rRE0ocuIcAt_xlJC1Hn18cn_1YB2bQM_bfZRK_Du8l3vCRCGeG7e06arOTEfBzLOcNig6TPkrA6VjQQIfQhk9i4ZTLiWfl0_f59ojbYo_o4UnzlSfj9gfE13job3Jfs3OF1sI3z49adFnl_rHQcgxequYjst2-kmVcZMj-2kTDL0iSpcmggZiK3wqvSjgII-gejqrGiTeyq5cwtCENZqN8CJYJOcYIsg5Vztxx9ulps2MM9p1I"/>
          </div>
        </div>
      </section>

      {/* Product Grid Controls */}
      <div className="flex justify-between items-end mb-12 border-b border-outline-variant/10 pb-6">
        <div>
          <h3 className="text-3xl text-primary mb-2">Botanical Collection</h3>
          <p className="text-on-surface-variant text-sm">Showing 12 of 48 specimens</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-lg text-sm font-medium text-on-secondary-container hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined text-lg">filter_list</span>
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-lg text-sm font-medium text-on-secondary-container hover:bg-surface-container-high transition-colors">
            Sort: Featured
            <span className="material-symbols-outlined text-lg">expand_more</span>
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
        {/* Card 1 */}
        <div className="group cursor-pointer">
          <div className="relative aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
            <img alt="Minimalist Fern" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" data-alt="Delicate fern leaves in a sculptural chocolate vase" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEFKY48VcAld1ssxYhDKYnQCw4XF-tkCvzP1FVOkyoMwvthICtopzY7IVpCm3Kh5HqYdKrAQxGFXkB3gELifsFZoFdDg28LThWI0QbUqSXtASKQ0hbIdqwE_5767qOs8aEhZ5wy2O0zIneRH5KxLnI2ez7bR2yXKn1DM_mfhzjDBjodPHY8Akk_Qr3pqaP4apeoH3E9MYahHIQEVG7ZTRm5G5JI8wqtOzrXX8ciof-_r7WltN1XuNPEq6qa12rQSL51kwxxMGTKkI2"/>
            <button className="absolute top-4 right-4 w-10 h-10 bg-surface/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-xl">favorite</span>
            </button>
          </div>
          <div className="space-y-1">
            <h4 className="text-xl text-primary font-medium">Silver Satin Pothos</h4>
            <p className="text-on-surface-variant text-sm font-medium tracking-wide">$42.00</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="group cursor-pointer translate-y-8">
          <div className="relative aspect-[4/5] bg-tertiary-fixed rounded-xl overflow-hidden mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
            <img alt="Ruby Ficus" className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:opacity-100 transition-opacity" data-alt="Large ficus plant with reddish leaves in sunlight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1kuwIIal0nD9c7-T0xrTXsE1aWrhUA1wb9V9N5GqLkVSnInEHgfd3t2rbH_fN0UpBMkV7MSMWouIBEZ-bczbcB-e5mqT_L1rlWN2HftX9nnSfrupRUDOEI6R1tETetst8Zn05dVOeZGdaZnjCvE0ZWpHSzy-p4MGKPGcPGpNFn1HoA9_fyH8r1XqpOEk_hdIHF67gGuw-NBJ-vA72s2zxIKKUtaaGE9_94e5pBz9p4tS1fn1BOMdX3L7O8mqW6U-wL9DktUEdtmzh"/>
            <button className="absolute top-4 right-4 w-10 h-10 bg-surface/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-xl">favorite</span>
            </button>
          </div>
          <div className="space-y-1">
            <h4 className="text-xl text-primary font-medium">Velvet Burgundy Ficus</h4>
            <p className="text-on-surface-variant text-sm font-medium tracking-wide">$68.00</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="group cursor-pointer">
          <div className="relative aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
            <img alt="Snake Plant" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" data-alt="Tall structural snake plant in modern vessel" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_OokAu5vekl_9kNalCzDT87EJIIkuluK2D9D0ojA8IQOp7CakZtXH8aLHI-bTcV9Q20Lbz4F5o67o-dt250VPw39LQCvIBSLu9CoI0eYc5egUsL680ihV0J5yCA_zeJ0w-X-r_MQxNulQBnnX86TZ_BjBmj7b196_snNKq32Fd7P-4754XDLzmWKHPH_Lg5uYnu--nMXFxuwRiNo94jf3offjhv5QudF0EGrCxhpg7vlK0gx_e4yHsQvz2jNPjs8s6xqP-lHfzhrN"/>
            <button className="absolute top-4 right-4 w-10 h-10 bg-surface/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-xl">favorite</span>
            </button>
          </div>
          <div className="space-y-1">
            <h4 className="text-xl text-primary font-medium">Structural Sansevieria</h4>
            <p className="text-on-surface-variant text-sm font-medium tracking-wide">$35.00</p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="group cursor-pointer translate-y-8">
          <div className="relative aspect-[4/5] bg-secondary-fixed-dim/30 rounded-xl overflow-hidden mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
            <img alt="Olive Tree" className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:opacity-100 transition-opacity" data-alt="Miniature olive tree with dusty green leaves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBV0jhTPniNMzNPfg1rNr39hIlZ3XwDTUaM0_5s4TJiow7lIdZI25K_qII7XnCPd5Z87utQ87IHPkg1jLkpty8OLiV508-ZiRb9g5cdJzwr8tivw7wZEyDeg2nqMq-3X92zeSyhEPCT9WaVI0fJ_gubklx4W9cupz0LSYQsD0sfph9IA8TCBiwgrMTUvE9nRs3lZiIAF6UH7iUiovWloR68CPC6ZstJiz03SqjPbWP0R3Ysr9T1r3oIBYBsCw-zOpj0jQ0Y2t0PjAvQ"/>
            <button className="absolute top-4 right-4 w-10 h-10 bg-surface/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-xl">favorite</span>
            </button>
          </div>
          <div className="space-y-1">
            <h4 className="text-xl text-primary font-medium">Petite Tuscan Olive</h4>
            <p className="text-on-surface-variant text-sm font-medium tracking-wide">$85.00</p>
          </div>
        </div>

        {/* Row 2 */}
        {/* Card 5 */}
        <div className="group cursor-pointer">
          <div className="relative aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
            <img alt="Succulent" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" data-alt="Small desktop succulent in a pastel pink pot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvUTTNLhHTgSSjmz-PNZCXvlEW3-sHiV9D6G4kI-uNK1xlvzd2ZKjcjBE7fZEtQw5_Xlr3EiehkoMapG3wpTSTc-G20HMR5kgZmRlJRPYmxrlJYX2VWqC28wH4NMAAUjj65yD6MlDBRL78fjubgPWf23gssjZWC6wEEzoH3DP3USnZx3izs55cxSNWE7NuNw9XrCsMGMhXQStUNOjU_xsmYaGEExJac6Li8lw2VWqjMX1sySdarSsCwd2t34DuxWoSUqJPQZx7g4c2"/>
            <button className="absolute top-4 right-4 w-10 h-10 bg-surface/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-xl">favorite</span>
            </button>
          </div>
          <div className="space-y-1">
            <h4 className="text-xl text-primary font-medium">Marble Queen Succulent</h4>
            <p className="text-on-surface-variant text-sm font-medium tracking-wide">$18.00</p>
          </div>
        </div>

        {/* Card 6 */}
        <div className="group cursor-pointer translate-y-8">
          <div className="relative aspect-[4/5] bg-surface-container-high rounded-xl overflow-hidden mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
            <img alt="Calathea" className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal transition-all" data-alt="Calathea plant with striking patterned leaves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2Oh-YmObINl9LCEyPJaBri27DbUtwoS82hJs9gIsQKJNRykvXAJADgJ99XG4_IVSn7IJgHrEw_u2JapBzZX1uFNXtgtRE2OvNDzZ0t4JU9U62yYeZU3zF9WY4Kb9wbl8ET8vc4my21exXImKViHGMMcgdc10k9tubq3UWeD1C5aINkWb_0LYYPeXbJ2z1YVQFpPLm7h-Eh3cDC1EdHrvI8YI2dARbl3kNWEAoHD8AcmCoUA6xBsuc2Imt4YjwbgrqSHIG0RLLd96x"/>
            <button className="absolute top-4 right-4 w-10 h-10 bg-surface/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-xl">favorite</span>
            </button>
          </div>
          <div className="space-y-1">
            <h4 className="text-xl text-primary font-medium">Patterned Calathea</h4>
            <p className="text-on-surface-variant text-sm font-medium tracking-wide">$55.00</p>
          </div>
        </div>

        {/* Card 7 */}
        <div className="group cursor-pointer">
          <div className="relative aspect-[4/5] bg-tertiary-fixed rounded-xl overflow-hidden mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
            <img alt="Eucalyptus" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" data-alt="Dried eucalyptus branches in a glass vase" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbrnF3IQzJFL1Q9emWrlFBPw42c7Nl5VCdpC4f3LDkC2ZF-hVxjRuvqfVluMe2t2eVPKK4SY_zGOZKb16CIJV0JVM2gcOUXqLcAfoavrlNVlFYBHiFbZ_jVyQAhlwDPMZtd7ruybs9Nmbk1RV5jE0_VR1iydxcSR1Ad77HGQ2Uz46zpzu3wkBmKFYcLITOxCeCr7MD1417Od2AVp-sITGKh2UBz-YCbornxd6QktwnV6qrYuPgOw098h5odVRLUv6eO-L_VSu5IoB5"/>
            <button className="absolute top-4 right-4 w-10 h-10 bg-surface/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-xl">favorite</span>
            </button>
          </div>
          <div className="space-y-1">
            <h4 className="text-xl text-primary font-medium">Preserved Eucalyptus</h4>
            <p className="text-on-surface-variant text-sm font-medium tracking-wide">$24.00</p>
          </div>
        </div>

        {/* Card 8 */}
        <div className="group cursor-pointer translate-y-8">
          <div className="relative aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
            <img alt="Peace Lily" className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" data-alt="Elegant white peace lily flower and leaves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcOfeIZf_ja6E_De1-MdwupdLA1gcl7nCcDzYhuwGKhZ_o4gNryrzw40y92lABra3mGxkXwZ8mw7K51EjUOylshAr3F8XxdlFs4YwJ3xmJbViaPC87TNEpVBFmhUYagdyMMHTQgjuSz6ZGXBDnBTS-7qfqZx-tTlJLdqSQOaYDpnISazL30f5ufI6ry0QQQTYpOpZkmlH-f_SsDK8oWR5DztJoKuws0GPXWyN_b3DggN3S7m3OX2QceSRBDqEX02MDQSHLz9vUmUjy"/>
            <button className="absolute top-4 right-4 w-10 h-10 bg-surface/80 backdrop-blur-md rounded-full flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-xl">favorite</span>
            </button>
          </div>
          <div className="space-y-1">
            <h4 className="text-xl text-primary font-medium">Classic Peace Lily</h4>
            <p className="text-on-surface-variant text-sm font-medium tracking-wide">$49.00</p>
          </div>
        </div>
      </div>

      {/* Load More Section */}
      <div className="mt-32 text-center">
        <button className="group relative px-12 py-4 text-primary font-medium overflow-hidden border border-outline-variant/30 rounded-xl hover:border-primary transition-colors">
          Explore More Specimens
        </button>
      </div>
    </main>
  );
}
