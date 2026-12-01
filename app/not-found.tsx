import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <h1 className="text-heading text-4xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 text-neutral-400">That page doesn’t exist or has moved.</p>
      <div className="mt-8 flex gap-6 text-sm">
        <Link href="/" className="link-underline text-white">
          ← Back to home
        </Link>
        <Link href="/archive" className="link-underline text-white">
          Project archive
        </Link>
      </div>
    </div>
  );
}
