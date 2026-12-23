import Link from 'next/link'

export default function ReserveBanner() {
  return (
    <section className="bg-amber-900 px-6 py-16 text-center text-white">
      <h2 className="text-3xl font-bold md:text-4xl">Reserve Your Table</h2>
      <p className="mx-auto mt-3 max-w-xl text-amber-100">
        Find your nearest location, check our hours, and plan your next steak dinner.
      </p>
      <Link
        href="/locations"
        className="mt-6 inline-block rounded bg-white px-6 py-3 font-semibold text-amber-900 transition-colors hover:bg-amber-100"
      >
        Locations &amp; Reservations
      </Link>
    </section>
  )
}