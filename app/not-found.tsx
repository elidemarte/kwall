import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-4 font-serif text-5xl tracking-tight">That page isn’t here.</h1>
      <Link href="/" className="btn btn-solid mt-10">
        Back to the home page
      </Link>
    </div>
  );
}
