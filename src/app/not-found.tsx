import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 pt-28 text-center">
      <p className="cap text-muted">404</p>
      <h1 className="heading mt-4 text-2xl">This page could not be found</h1>
      <p className="verse mt-6 text-lg">“Seek, and ye shall find.”</p>
      <p className="cap mt-2 text-muted">Matthew 7:7</p>
      <Link href="/shop" className="btn mt-10">Shop the collection</Link>
    </div>
  );
}
