import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-slate-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-xl font-bold tracking-tight">
          stay<span className="text-yellow-600">easy</span>
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 font-medium hover:bg-white"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-lg bg-orange-600 px-4 py-2 font-semibold text-white hover:bg-orange-700"
          >
            Sign up
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-4 font-semibold uppercase tracking-widest text-orange-700">
            Your next adventure starts here
          </p>
          <h1 className="text-5xl font-bold leading-tight md:text-6xl">
            Find a place
            <br />
            to feel at home.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            Discover welcoming hostels, meet fellow travelers, and make every
            trip count.
          </p>

          <Link
            href="/signup"
            className="mt-8 inline-block rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
          >
            Get started
          </Link>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-orange-100 p-8">
          <div className="max-w-sm rounded-2xl bg-white p-8 shadow-lg">
            <p className="text-sm font-semibold text-orange-700">TRAVEL MORE</p>
            <p className="mt-3 text-3xl font-bold">Stay curious.</p>
            <p className="mt-3 leading-7 text-slate-600">
              Great places and new friends are just around the corner.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}