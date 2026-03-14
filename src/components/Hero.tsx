export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-white -z-10" />

      <div className="mx-auto max-w-6xl px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm text-blue-600 font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
          </span>
          Android App Available Now
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-tight">
          Early Warning.
          <br />
          <span className="text-slate-400">Not Surveillance.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg md:text-xl text-slate-500 leading-relaxed">
          GuardianEye quietly monitors your child&apos;s messages for harmful
          images and content — then alerts you immediately. No snooping. No
          reading every text. Just protection when it matters.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#download"
            className="rounded-full bg-slate-900 px-8 py-3.5 text-white font-medium hover:bg-slate-800 transition-colors text-base"
          >
            Download for Android
          </a>
          <a
            href="#how-it-works"
            className="rounded-full border border-slate-200 px-8 py-3.5 text-slate-600 font-medium hover:bg-slate-50 transition-colors text-base"
          >
            See How It Works
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-xl mx-auto">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-slate-900">20+</div>
            <div className="mt-1 text-sm text-slate-400">Years in Cybersecurity</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-slate-900">&lt;3s</div>
            <div className="mt-1 text-sm text-slate-400">Alert Response Time</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-slate-900">100%</div>
            <div className="mt-1 text-sm text-slate-400">Privacy Focused</div>
          </div>
        </div>
      </div>
    </section>
  );
}
