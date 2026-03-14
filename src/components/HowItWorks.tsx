const steps = [
  {
    number: "01",
    title: "Install on Your Child's Phone",
    description:
      "A quick, guided setup on your child's Android device. GuardianEye runs quietly in the background — no intrusive icons or constant notifications.",
  },
  {
    number: "02",
    title: "AI Scans for Harmful Content",
    description:
      "Our detection engine analyzes images received in messages for explicit, violent, or otherwise harmful content. Text messages are not read — only flagged images are reviewed.",
  },
  {
    number: "03",
    title: "You Get Alerted Instantly",
    description:
      "When something concerning is detected, you receive an immediate alert on your device with details. You decide what to do next — we just make sure you know.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-blue-600 uppercase tracking-wide mb-3">
            How It Works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Three steps to peace of mind
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="text-5xl font-bold text-slate-100 mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {step.title}
              </h3>
              <p className="text-slate-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
