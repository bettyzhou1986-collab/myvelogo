import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/manufacturing-project-management')({
  component: ManufacturingProjectManagementPage,
})

function ManufacturingProjectManagementPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 md:p-16">
      <div className="max-w-5xl mx-auto">
        {/* 顶部标签与主标题 */}
        <div className="inline-block bg-cyan-500/10 text-cyan-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-cyan-500/20">
          End-to-End Workflow & Engineering Control
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
          Manufacturing Project Management
        </h1>
        <p className="text-xl text-slate-300 mb-8 leading-relaxed">
          Bridging international clients with Chinese manufacturing floors. We handle complex order dynamics, technical troubleshooting, and cross-functional synchronization to keep your production on schedule.
        </p>

        {/* 核心项目管理模块 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">Technical & Engineering Alignment</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Direct coordination of specifications, physical prototype development, and technical troubleshooting to match precise Western market requirements.
            </p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">Workflow & Order Control</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Seamless handling of order changes, shipping documentation, and IT/data synchronization between customs and finance systems.
            </p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold mb-3 text-cyan-400">Quality & Feedback Loop</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Rigorous tracking of quality standards and professional customer complaint handling to drive continuous product refinement.
            </p>
          </div>
        </div>

        {/* 底部行动号召 (CTA) */}
        <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 text-center">
          <h2 className="text-2xl font-bold mb-4">Optimize Your Manufacturing Workflow Today</h2>
          <p className="text-slate-300 mb-6">Partner with an experienced specialist to manage your production lifecycle smoothly.</p>
          <a
            href="mailto:contact@myvelogo.com"
            className="inline-block bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg shadow-cyan-900/30"
          >
            Discuss Your Project
          </a>
        </div>
      </div>
    </div>
  )
}