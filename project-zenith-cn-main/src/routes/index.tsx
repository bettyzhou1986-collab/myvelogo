import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: IndexPage,
})

function IndexPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* 核心英雄区 (Hero Section) */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">
        <div className="inline-block bg-cyan-500/10 text-cyan-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-cyan-500/20">
          Over 15 Years of Excellence in Mobility Scooters & OEM Sourcing
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight max-w-4xl mx-auto leading-tight">
          Your Trusted Direct China Sourcing & Procurement Partner
        </h1>
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Bridging international markets with premier Chinese manufacturing. Specializing in end-to-end management for <strong className="text-white">mobility scooters</strong>, electric wheelchairs, and industrial hardware solutions.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/china-sourcing-agent"
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors shadow-lg shadow-cyan-950/50"
          >
            Explore Our Services
          </Link>
          <a
            href="mailto:contact@myvelogo.com"
            className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-8 py-3.5 rounded-xl border border-slate-700 transition-colors"
          >
            Direct Inquire
          </a>
        </div>
      </section>

      {/* 核心品类标签栏 (SEO Keywords) */}
      <section className="border-y border-slate-800 bg-slate-950/50 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-3 md:gap-6 text-sm text-slate-300">
          <span className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700 text-cyan-300 font-medium">Mobility Scooters (Core)</span>
          <span className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700">Electric Wheelchairs</span>
          <span className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700">Line-side Material Carts</span>
          <span className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700">Heavy-duty Dollies</span>
          <span className="bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700">Industrial Casters</span>
        </div>
      </section>

      {/* 核心服务网格引导 (Service Cards) */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Supply Chain Solutions</h2>
          <p className="text-slate-400 max-w-xl mx-auto">From factory audits to project execution, we manage every critical step of your manufacturing lifecycle.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 卡片 1 */}
          <div className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700/80 hover:border-cyan-500/50 transition-all flex flex-col justify-between">
            <div>
              <div className="text-cyan-400 font-mono text-sm mb-2">01 / SOURCING</div>
              <h3 className="text-2xl font-bold mb-3">China Sourcing Agent</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                15+ years of expertise in mobility scooters and industrial hardware. Providing expert export management, cost-effective freight solutions, and professional customer complaint handling.
              </p>
            </div>
            <Link to="/china-sourcing-agent" className="text-cyan-400 font-semibold text-sm hover:underline inline-flex items-center gap-1">
              Learn more &rarr;
            </Link>
          </div>

          {/* 卡片 2 */}
          <div className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700/80 hover:border-cyan-500/50 transition-all flex flex-col justify-between">
            <div>
              <div className="text-cyan-400 font-mono text-sm mb-2">02 / QUALITY</div>
              <h3 className="text-2xl font-bold mb-3">Factory Audit & Inspection</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Mitigate overseas risks with independent on-site factory vetting, pre-production audits, production monitoring, and strict AQL pre-shipment inspections.
              </p>
            </div>
            <Link to="/factory-inspection" className="text-cyan-400 font-semibold text-sm hover:underline inline-flex items-center gap-1">
              Learn more &rarr;
            </Link>
          </div>

          {/* 卡片 3 */}
          <div className="bg-slate-800/60 p-8 rounded-2xl border border-slate-700/80 hover:border-cyan-500/50 transition-all flex flex-col justify-between">
            <div>
              <div className="text-cyan-400 font-mono text-sm mb-2">03 / CONTROL</div>
              <h3 className="text-2xl font-bold mb-3">Project Management</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Direct technical alignment, physical prototype tracking, order change workflows, and seamless customs-finance data synchronization.
              </p>
            </div>
            <Link to="/manufacturing-project-management" className="text-cyan-400 font-semibold text-sm hover:underline inline-flex items-center gap-1">
              Learn more &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
