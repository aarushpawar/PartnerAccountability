import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary-600/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative">
        {/* Navigation */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-600/20 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-lg font-semibold text-neutral-200">
                Accountability
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/auth/login"
                className="px-4 py-2 text-sm text-neutral-400 font-medium hover:text-neutral-200 transition-colors"
              >
                Log In
              </Link>
              <Link
                href="/auth/signup"
                className="btn btn-primary text-sm"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center">
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-100 mb-6 tracking-tight leading-tight">
              Build better habits
              <br />
              <span className="text-neutral-400">with accountability</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg text-neutral-500 mb-12 max-w-xl mx-auto leading-relaxed">
              Track your progress with friends. Stay motivated together.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-20">
              <Link
                href="/auth/signup"
                className="btn btn-primary px-6"
              >
                Get Started
              </Link>
              <Link
                href="#features"
                className="btn btn-ghost px-6"
              >
                Learn More
              </Link>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="features">
              <div className="card p-6 text-left">
                <div className="w-10 h-10 bg-primary-600/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-neutral-200 mb-2">
                  Partner Up
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  Connect with friends to keep each other accountable
                </p>
              </div>

              <div className="card p-6 text-left">
                <div className="w-10 h-10 bg-secondary-600/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-neutral-200 mb-2">
                  Track Progress
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  Monitor tasks and habits with simple, clear tracking
                </p>
              </div>

              <div className="card p-6 text-left">
                <div className="w-10 h-10 bg-amber-600/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-neutral-200 mb-2">
                  Earn Rewards
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  Complete goals to earn points and unlock rewards
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-neutral-800/50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <p className="text-center text-neutral-600 text-sm">
              {new Date().getFullYear()} Accountability
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
