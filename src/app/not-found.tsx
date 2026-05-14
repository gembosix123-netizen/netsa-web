import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="ms">
      <body className="flex min-h-dvh flex-col items-center justify-center bg-[#020617] px-6 text-center text-white">
        <p className="text-sm text-white/60">404</p>
        <h1 className="mt-2 font-semibold">Halaman tidak dijumpai</h1>
        <Link
          href="/ms"
          className="mt-6 rounded-full border border-white/15 px-5 py-2 text-sm text-white/90 hover:bg-white/10"
        >
          Ke laman utama
        </Link>
      </body>
    </html>
  );
}
