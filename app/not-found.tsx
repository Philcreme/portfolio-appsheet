import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0B0C] flex items-center justify-center px-6 text-center">
      <div>
        <div className="font-display text-8xl font-bold text-gradient-blue mb-4">404</div>
        <h1 className="font-display text-3xl font-bold text-white mb-3">Page not found</h1>
        <p className="text-[#8888A0] mb-8">This workflow doesn&apos;t exist (yet).</p>
        <Link href="/" className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:scale-105 transition-all duration-300">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
