import { ArrowRight, BarChart3, Code2, Video } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    title: "Practice Problems",
    description: "Sharpen coding and aptitude skills through structured daily sets.",
    icon: Code2
  },
  {
    title: "Mock Interviews",
    description: "Simulate interview rounds and improve your communication confidence.",
    icon: Video
  },
  {
    title: "Track Progress",
    description: "Measure readiness with insights on strengths and improvement areas.",
    icon: BarChart3
  }
];

function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16 md:px-10">
        <section className="rounded-2xl border border-indigo-100 bg-white px-8 py-14 shadow-sm">
          <p className="mb-4 inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            Placement Readiness Platform
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Ace Your Placement
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Practice, assess, and prepare for your dream job
          </p>
          <Link
            to="/dashboard"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Get Started
            <ArrowRight size={16} />
          </Link>
        </section>

        <section className="mt-14 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex rounded-lg bg-indigo-50 p-3 text-primary">
                  <Icon size={20} />
                </div>
                <h2 className="text-lg font-semibold text-slate-900">{feature.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
              </article>
            );
          })}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/70 px-6 py-6 text-center text-sm text-slate-500">
        Copyright {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.
      </footer>
    </div>
  );
}

export default LandingPage;
