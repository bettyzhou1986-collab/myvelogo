import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/china-sourcing-agent')({
  component: ChinaSourcingAgentPage,
})

function ChinaSourcingAgentPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 md:p-16">
      <div className="max-w-5xl mx-auto">
        {/* 核心信任背书与主标题 */}
        <div className="inline-block bg-cyan-500/10 text-cyan-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-cyan-500/20">
          Over 15 Years of Excellence in Mobility Scooters & OEM Sourcing
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
          China Sourcing & Procurement Agency Services
        </h1>
        <p className="text-xl text-slate-300 mb-8 leading-relaxed">
          Your trusted boots-on-the-ground partner based in China. Specializing in end-to-end manufacturing coordination, engineering alignment, and export management for <strong className="text-white">mobility scooters</strong>, alongside expanded industrial hardware solutions.
        </p>

        {/* 品类标签栏 (SEO 关键词矩阵) */}
        <div className="flex flex-wrap gap-3 mb-12">
          <span className="bg-slate-800 text-cyan-300 text-sm px-3.5 py-1.5 rounded-lg border border-slate-700">Mobility Scooters (Core)</span>
          <span className="bg-slate-800 text-slate-300 text-sm px-3.5 py-1.5 rounded-lg border border-slate-700">Electric Wheelchairs</span>
          <span className="bg-slate-800 text-slate-300 text-sm px-3.5 py-1.5 rounded-lg border border-slate-700">Line-side Material Carts</span>
          <span className="bg-slate-800 text-slate-300 text-sm px-3.5 py-1.5 rounded-lg border border-slate-700">Heavy-duty Dollies</span>
          <span className="bg-slate-800 text-slate-300 text-sm px-3.5 py-1.5 rounded-lg border border-slate-700">Industrial Casters</span>
        </div>

        {/* 三大核心服务模块 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">01. Factory Audit & Vetting</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Rigorous on-site evaluation of tier-1 manufacturing capabilities, quality control systems, and compliance standards across primary production hubs.
            </p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">02. Engineering & Technical Alignment</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Direct coordination of technical specs, physical prototype development, and professional customer complaint handling to meet strict Western market standards.
            </p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">03. Professional Export & Logistics</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Expert import/export services paired with cost-effective freight forwarders and logistics providers, ensuring secure and optimized global shipping.
            </p>
          </div>
        </div>

        {/* 底部行动号召 (CTA) */}
        <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Streamline Your Mobility & Hardware Sourcing?</h2>
          <p className="text-slate-300 mb-6">Connect directly with a dedicated specialist in China to fast-track your supply chain operations.</p>
          <a
            href="mailto:contact@myvelogo.com"
            className="inline-block bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg shadow-cyan-900/30"
          >
            Inquire via Email
          </a>
        </div>
      </div>
    </div>
  )
}