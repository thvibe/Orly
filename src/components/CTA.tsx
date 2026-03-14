export default function CTA() {
  return (
    <section id="download" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl bg-slate-900 text-white px-8 py-16 md:px-16 md:py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Start protecting your child today
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg mb-10">
            Set up GuardianEye in under 5 minutes. Get real-time alerts when
            harmful content reaches your child&apos;s phone.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-full bg-white text-slate-900 px-8 py-3.5 font-medium hover:bg-slate-100 transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.523 2.237a.625.625 0 00-.803.368l-1.21 3.147a8.668 8.668 0 00-7.02 0L7.28 2.605a.625.625 0 10-1.17.435l1.145 2.978A8.685 8.685 0 003.5 12.75v.5h17v-.5a8.685 8.685 0 00-3.755-6.732l1.146-2.978a.625.625 0 00-.368-.803zM8.5 10.75a.75.75 0 110-1.5.75.75 0 010 1.5zm7 0a.75.75 0 110-1.5.75.75 0 010 1.5zM3.5 14.5v5.75A2.25 2.25 0 005.75 22.5h12.5a2.25 2.25 0 002.25-2.25V14.5h-17z" />
              </svg>
              Download for Android
            </a>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            iOS coming soon. Join the waitlist to be notified.
          </p>
        </div>
      </div>
    </section>
  );
}
