import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/factory-inspection')({
  component: FactoryInspectionPage,
})

function FactoryInspectionPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 md:p-16">
      <div className="max-w-5xl mx-auto">
        {/* 顶部标签与主标题 */}
        <div className="inline-block bg-cyan-500/10 text-cyan-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-cyan-500/20">
          On-Site Quality Assurance & Risk Mitigation
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
          Factory Audit & Inspection Services
        </h1>
        <p className="text-xl text-slate-300 mb-8 leading-relaxed">
          Eliminate overseas manufacturing risks before mass production begins. We provide rigorous, independent on-site evaluations across primary production hubs in China, specializing in <strong className="text-white">mobility scooters</strong> and industrial hardware.
        </p>

        {/* 验货核心亮点 / 优势模块 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">Pre-Production Audit (IPA)</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Comprehensive facility checks covering production line capacity, machinery status, workforce technical proficiency, and raw material quality systems to ensure the supplier is fully qualified.
            </p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">During Production Check (DUPRO)</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Monitoring active assembly runs for mobility scooters and metal hardware to catch deviations early, ensuring consistent craftsmanship and strict adherence to specifications.
            </p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">Pre-Shipment Inspection (PSI)</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              AQL (Acceptable Quality Limit) standard final random sampling, functional testing, dimension checks, and package drops to guarantee products meet Western import criteria.
            </p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">Detailed Photo & Video Reports</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Transparent, data-backed reporting delivered within 24 hours of inspection, offering clear evidence so you can make informed shipment sign-off decisions.
            </p>
          </div>
        </div>

        {/* 底部行动号召 (CTA) */}
        <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 text-center">
          <h2 className="text-2xl font-bold mb-4">Secure Your Next Production Batch</h2>
          <p className="text-slate-300 mb-6">Schedule an on-site audit or pre-shipment inspection with a trusted expert on the ground.</p>
          <a
            href="mailto:contact@myvelogo.com"
            className="inline-block bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg shadow-cyan-900/30"
          >
            Request an Inspection
          </a>
        </div>
      </div>
    </div>
  )
}