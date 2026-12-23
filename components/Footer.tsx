import { getLocations, getMetafieldValue } from '@/lib/cosmic'

export default async function Footer() {
  const locations = await getLocations()

  return (
    <footer className="border-t border-stone-800 px-6 pb-24 pt-12">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <p className="font-serif text-2xl font-bold">My Restaurant</p>
        {locations.map((location) => (
          <div key={location.id} className="text-sm text-stone-400">
            <p className="font-semibold text-stone-100">{location.title}</p>
            <p className="mt-2 whitespace-pre-line">{getMetafieldValue(location.metadata?.address)}</p>
            <p>{getMetafieldValue(location.metadata?.phone)}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-stone-500">© {new Date().getFullYear()} My Restaurant</p>
    </footer>
  )
}