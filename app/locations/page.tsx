import type { Metadata } from 'next'
import { getLocations } from '@/lib/cosmic'
import LocationCard from '@/components/LocationCard'

export const metadata: Metadata = { title: 'Locations & Reservations' }

export default async function LocationsPage() {
  const locations = await getLocations()

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-center font-serif text-5xl font-bold">Locations & Reservations</h1>
      <p className="mt-4 text-center text-stone-400">Choose a location to reserve your table.</p>
      {locations.length === 0 ? (
        <p className="mt-12 text-center text-stone-400">No locations are listed yet.</p>
      ) : (
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {locations.map((location) => (
            <LocationCard key={location.id} location={location} detailed />
          ))}
        </div>
      )}
    </div>
  )
}