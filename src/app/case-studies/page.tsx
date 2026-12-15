import Image from "next/image";

export default function CaseStudies() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-amber-500/30 selection:text-amber-800">
      
      {/* Absolute Gradient Ambient Backgrounds */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[600px] left-10 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950 px-6 py-4 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
          <a href="/" className="flex shrink-0 items-center gap-3">
            <img src="/new-sibko-logo-2026.svg?v=20260927" alt="Sibko Limited Logo" className="h-7 w-auto" />
            <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-slate-400 sm:inline">SIBKO Limited</span>
          </a>
          <nav className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400 sm:gap-7 sm:text-[11px] sm:tracking-[0.18em]">
            <a href="/" className="hover:text-amber-300 transition-colors">HOME</a>
            <a href="/about" className="hover:text-amber-300 transition-colors">ABOUT US</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-20 pb-24 relative">
        {/* Page Backlink & Intro */}
        <div className="mb-16">
          <a href="/" className="text-xs font-mono text-amber-500 hover:underline tracking-widest uppercase block mb-6">
            ← Back to Corporate Home
          </a>
          <span className="text-xs uppercase tracking-widest text-neutral-500 font-bold block">TECHNICAL DEPLOYMENTS</span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 mt-2">
            Engineering Case Studies
          </h1>
          <p className="text-neutral-600 font-light text-base md:text-lg max-w-3xl mt-4 leading-relaxed">
            Deep-dive technical reviews detailing how SIBKO Limited transforms complex industrial constraints into premium consumer hardware, custom tooling pipelines, and market-ready innovations.
          </p>
        </div>

        {/* Case Studies Grid Layout */}
        <div className="space-y-16">
          
          {/* Case Study 1 */}
          <div className="bg-neutral-200/40 border border-neutral-200 rounded-2xl p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-neutral-300/60 transition-all duration-300">
            <div className="lg:col-span-5 aspect-[16/10] w-full overflow-hidden bg-neutral-50 relative rounded-xl border border-neutral-200">
              <div className="relative h-full">
                <Image
                  src="/Shade%20Systems%20custom%20canopy.jpg"
                  alt="Custom architectural tensile canopy"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-contain opacity-70"
                />
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-between h-full">
              <div>
                <span className="text-[10px] font-mono tracking-wider text-amber-500 uppercase font-bold block mb-2">
                  Client: Shade Systems | Sector: Architectural Engineering
                </span>
                <h2 className="text-2xl font-bold text-neutral-900 tracking-tight mb-4">
                  Custom Architectural Tensile Canopy
                </h2>
                <p className="text-sm text-neutral-600 font-light leading-relaxed mb-4">
                  Complete structural and mechanical design of a bespoke architectural shade canopy, incorporating a curved steel support structure and purpose-designed membrane tensioning hardware.
                </p>
                <p className="text-sm text-neutral-600 font-light leading-relaxed mb-6">
                  The project demonstrates the integration of complex geometry, structural design and custom mechanical components to create a distinctive, functional architectural installation.
                </p>
                <p className="text-xs font-mono text-neutral-500 leading-relaxed">
                  <span className="font-bold text-neutral-700">Key Capabilities:</span> Structural Design · Mechanical Engineering · Tensile Membrane Systems · Custom Hardware Development
                </p>
              </div>
            </div>
          </div>

          {/* Case Study 2 */}
          <div className="bg-neutral-200/40 border border-neutral-200 rounded-2xl p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-neutral-300/60 transition-all duration-300">
            <div className="lg:col-span-5 aspect-[16/10] w-full overflow-hidden bg-neutral-50 relative rounded-xl border border-neutral-200">
              <div className="grid h-full grid-cols-2 grid-rows-2">
                <div className="relative">
                  <Image
                    src="/Shade%20Systems%2090kN%20complaince%20test.jpg"
                    alt="Shade Systems 90 kN compliance test"
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-contain opacity-70"
                  />
                </div>
                <div className="relative">
                  <Image
                    src="/Shade%20Systems%20Canopy%20hardware.jpg"
                    alt="Shade Systems canopy hardware"
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-contain opacity-70"
                  />
                </div>
                <div className="relative col-span-2">
                  <Image
                    src="/Shade%20Systems%20Tensioning%20hardware%20FEA.jpg"
                    alt="Shade Systems tensioning hardware FEA"
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-contain opacity-70"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-between h-full">
              <div>
                <span className="text-[10px] font-mono tracking-wider text-amber-500 uppercase font-bold block mb-2">
                  Sector: Tension Membrane Systems
                </span>
                <h2 className="text-2xl font-bold text-neutral-900 tracking-tight mb-4">
                  90 kN Modular Tensioning Hardware
                </h2>
                <p className="text-sm text-neutral-600 font-light leading-relaxed mb-6">
                  Designing and certifying modular 90kN tension membrane hardware, reducing welding time, parts reduction and higher load capacity for international application.
                </p>
              </div>
            </div>
          </div>

          {/* Case Study 3 */}
          <div className="bg-neutral-200/40 border border-neutral-200 rounded-2xl p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-neutral-300/60 transition-all duration-300">
            <div className="lg:col-span-5 aspect-[16/10] w-full overflow-hidden bg-neutral-50 relative rounded-xl border border-neutral-200">
              <div className="grid h-full grid-cols-2 grid-rows-2">
                <div className="relative col-span-2">
                  <Image
                    src="/SCA%20Polymeerruimte%20Rendering%201.jpg"
                    alt="SCA polymeerruimte rendering"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-contain opacity-70"
                  />
                </div>
                <div className="relative">
                  <Image
                    src="/SCA%20Polymeerruimte%20built%202.JPG"
                    alt="SCA polymeerruimte built"
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-contain opacity-70"
                  />
                </div>
                <div className="relative">
                  <Image
                    src="/SCA%20Polymeerruimte%20built%203.JPG"
                    alt="SCA polymeerruimte completed"
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-contain opacity-70"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-between h-full">
              <div>
                <span className="text-[10px] font-mono tracking-wider text-amber-500 uppercase font-bold block mb-2">
                  Sector: Industrial Manufacturing
                </span>
                <h2 className="text-2xl font-bold text-neutral-900 tracking-tight mb-4">
                  Polymer Processing Facility Design
                </h2>
                <p className="text-sm text-neutral-600 font-light leading-relaxed mb-6">
                  Designing new papermaking polymer area for capacity expansion. Providing maintenance access and necessary washdown requirements.
                </p>
              </div>
            </div>
          </div>

          {/* Case Study 4 */}
          <div className="bg-neutral-200/40 border border-neutral-200 rounded-2xl p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-neutral-300/60 transition-all duration-300">
            <div className="lg:col-span-5 aspect-[16/10] w-full overflow-hidden bg-neutral-50 relative rounded-xl border border-neutral-200">
              <div className="relative h-full">
                <div className="absolute inset-0">
                  <Image
                    src="/SCA%20BR11%20ombouw.JPG"
                    alt="SCA BR11 project"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-contain opacity-70"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-between h-full">
              <div>
                <span className="text-[10px] font-mono tracking-wider text-amber-500 uppercase font-bold block mb-2">
                  Sector: Industrial Equipment
                </span>
                <h2 className="text-2xl font-bold text-neutral-900 tracking-tight mb-4">
                  Industrial Converting Line Reconfiguration
                </h2>
                <p className="text-sm text-neutral-600 font-light leading-relaxed mb-6">
                  Rebuild of converting line including re-positioning of main pressurized lines, conveyor belts, access platforms. Working together with international equipment installation crew to rebuild a large section of the machinery park.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Corporate Footer */}
      <footer className="border-t border-neutral-200 bg-neutral-50/40 py-12 px-6 text-center text-xs text-neutral-500 font-light relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>SIBKO LIMITED — Corporate Headquarters &amp; Industrial Systems Lab. Contact: info@sibko.com</p>
          <p>© 2026 Sibko Limited. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
