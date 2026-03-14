export default function Trust() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — founder story */}
          <div>
            <p className="text-sm font-medium text-blue-600 uppercase tracking-wide mb-3">
              Why GuardianEye Exists
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Built by a parent who spent 20&nbsp;years protecting systems —
              now protecting kids.
            </h2>
            <div className="space-y-4 text-slate-500 leading-relaxed">
              <p>
                After two decades in cybersecurity — protecting enterprises,
                governments, and critical infrastructure — the founder of
                GuardianEye turned attention to the most important network of
                all: the family.
              </p>
              <p>
                The reality is simple. Kids are getting smartphones younger.
                Predators, explicit content, and cyberbullying are reaching them
                through everyday messaging apps. Most parents have no idea
                what&apos;s coming through until it&apos;s too late.
              </p>
              <p>
                GuardianEye was built to change that. Not by reading every
                message or tracking every move — but by using the same threat
                detection principles used in enterprise security to flag harmful
                images the moment they arrive.
              </p>
              <p className="font-medium text-slate-700">
                This is early warning. Not surveillance.
              </p>
            </div>
          </div>

          {/* Right — trust signals */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-100 bg-white p-8">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Our Commitment to You
              </h3>
              <ul className="space-y-4">
                {[
                  "We never read, store, or share your child's text messages.",
                  "Image analysis happens on-device — nothing is sent to the cloud.",
                  "You control the app. You can pause or remove it at any time.",
                  "No data is sold. Ever. Your family is not a product.",
                  "Built on 20+ years of professional security experience.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    <span className="text-slate-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-slate-900 text-white p-8">
              <blockquote className="text-lg leading-relaxed">
                &ldquo;I&apos;ve spent my career finding threats before they
                cause damage. GuardianEye brings that same mindset to the people
                who matter most — our children.&rdquo;
              </blockquote>
              <p className="mt-4 text-slate-400 text-sm">
                — Founder, GuardianEye
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
