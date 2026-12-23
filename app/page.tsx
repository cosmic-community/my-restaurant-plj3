import Link from 'next/link'
import { getLocations, getMenuItems, getReviews, isTrue } from '@/lib/cosmic'
import MenuItemCard from '@/components/MenuItemCard'
import ReviewCard from '@/components/ReviewCard'
import LocationCard from '@/components/LocationCard'
import SectionHeading from '@/components/SectionHeading'
import ReserveBanner from '@/components/ReserveBanner'

export default async function HomePage() {
  const [items, reviews, locations] = await Promise.all([
    getMenuItems(),
    getReviews(),
    getLocations(),
  ])
  const featured = items.filter((item) => isTrue(item.metadata?.featured)).slice(0, 6)
  const heroImage =
    locations.find((l) => l.metadata?.photo?.imgix_url)?.metadata?.photo?.imgix_url ||
    featured.find((i) => i.metadata?.image?.imgix_url)?.metadata?.image?.imgix_url

  return (
    <>
      <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden">
        {heroImage && (
          <img
            src={`${heroImage}?w=2400&h=1600&fit=crop&auto=format,compress`}
            alt="My Restaurant"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/55 to-stone-950" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
          <h1 className="font-serif text-5xl font-bold tracking-tight sm:text-7xl">My Restaurant</h1>
          <p className="mt-6 text-lg text-stone-300">Explore the menu and reserve your table.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/locations" className="rounded-full bg-amber-500 px-8 py-3 font-semibold text-stone-950 transition hover:bg-amber-400">
              Reserve a Table
            </Link>
            <Link href="/menu" className="rounded-full border border-stone-400 px-8 py-3 font-semibold transition hover:border-amber-400 hover:text-amber-400">
              View Menu
            </Link>
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading title="Featured Dishes" href="/menu" linkLabel="Full menu" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => <MenuItemCard key={item.id} item={item} />)}
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="bg-stone-900/60 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading title="Guest Reviews" href="/reviews" linkLabel="All reviews" />
            <div className="grid gap-6 md:grid-cols-3">
              {reviews.slice(0, 3).map((review) => <ReviewCard key={review.id} review={review} />)}
            </div>
          </div>
        </section>
      )}

      {locations.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading title="Our Locations" href="/locations" linkLabel="All locations" />
          <div className="grid gap-8 md:grid-cols-2">
            {locations.map((location) => <LocationCard key={location.id} location={location} />)}
          </div>
        </section>
      )}

      <ReserveBanner />
    </>
  )
}