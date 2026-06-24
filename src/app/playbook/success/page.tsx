import Link from "next/link";

export default function PlaybookSuccessPage({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Welcome to the Playbook!</span>
          </h1>
          <p className="text-xl text-slate-400 mb-8">
            Thank you for your purchase! Your download link is on its way to your email.
          </p>

          <div className="glass-card rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-white">What's Next?</h2>
            <div className="text-left space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-indigo-400 font-bold">1.</span>
                <div>
                  <p className="text-white font-medium">Check your email</p>
                  <p className="text-sm text-slate-400">You'll receive your download link within 5 minutes.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-indigo-400 font-bold">2.</span>
                <div>
                  <p className="text-white font-medium">Download the playbook</p>
                  <p className="text-sm text-slate-400">Available in PDF and EPUB formats.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-indigo-400 font-bold">3.</span>
                <div>
                  <p className="text-white font-medium">Start building</p>
                  <p className="text-sm text-slate-400">Use the prompts and templates to launch your landing page today.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Link
              href="/generate"
              className="inline-block btn-primary px-8 py-4 rounded-xl font-semibold text-white"
            >
              Try PageForge AI Free
            </Link>
            <p className="text-slate-500 text-sm">
              Questions? Email us at{" "}
              <a href="mailto:hello@pageforge-ai.com" className="text-indigo-400 hover:text-indigo-300">
                hello@pageforge-ai.com
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
