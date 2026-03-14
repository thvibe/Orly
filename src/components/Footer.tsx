export default function Footer() {
  return (
    <footer className="border-t border-slate-100 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xl font-semibold tracking-tight text-slate-900">
            Guardian<span className="text-blue-600">Eye</span>
          </div>

          <nav className="flex items-center gap-6 text-sm text-slate-500">
            <a href="#how-it-works" className="hover:text-slate-700 transition-colors">
              How It Works
            </a>
            <a href="#features" className="hover:text-slate-700 transition-colors">
              Features
            </a>
            <a href="#about" className="hover:text-slate-700 transition-colors">
              About
            </a>
            <a href="#faq" className="hover:text-slate-700 transition-colors">
              FAQ
            </a>
          </nav>

          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} GuardianEye. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
