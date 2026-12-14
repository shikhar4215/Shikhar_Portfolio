import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center">
      <p className="text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-2xl font-semibold">This page isn&apos;t in the dataset.</h1>
      <Link href="/" className="mt-8 inline-block rounded-lg bg-accent px-5 py-3 font-semibold text-on-accent">
        Back home
      </Link>
    </div>
  );
}
