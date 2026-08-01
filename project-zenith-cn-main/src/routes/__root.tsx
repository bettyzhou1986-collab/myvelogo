import { createRootRoute, Outlet, Link } from '@tanstack/react-router'
export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      {/* 全局顶部导航栏 */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="text-cyan-400">MyVeloGo</span>.com
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <Link to="/" className="hover:text-cyan-400 transition-colors [&.active]:text-cyan-400">
              Home
            </Link>
            <Link to="/china-sourcing-agent" className="hover:text-cyan-400 transition-colors [&.active]:text-cyan-400">
              Sourcing Agent
            </Link>
            <Link to="/factory-inspection" className="hover:text-cyan-400 transition-colors [&.active]:text-cyan-400">
              Factory Inspection
            </Link>
            <Link to="/manufacturing-project-management" className="hover:text-cyan-400 transition-colors [&.active]:text-cyan-400">
              Project Management
            </Link>
          </nav>
          <div>
            <a
              href="mailto:contact@myvelogo.com"
              className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
            >
              Contact Us
            </a>
          </div>
        </div>
      </header>

      {/* 页面主体内容渲染区 */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* 全局底部栏 */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} MyVeloGo.com. All rights reserved. Professional Mobility Scooters & Hardware Sourcing.</p>
      </footer>
    </div>
  )
}