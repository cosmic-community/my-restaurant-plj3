import { formatHours, getExternalUrl, getText } from '@/lib/cosmic'
import type { Location } from '@/types'

export default function LocationCard({ location }: { location: Location }) {
  const photo = location.metadata?.photo?.imgix_url
  const address = getText(location.metadata?.address)
  const phone = getText(location.metadata?.phone)
  const email = getText(location.metadata?.email)
  const hours = formatHours(location.metadata?.hours)
  const reservationUrl = getExternalUrl(location.metadata?.reservation_url)
  const reservationInfo = getText(location.metadata?.reservation_info)

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-amber-700/30">
      {photo && (
        <img
          src={`${photo}?w=1200&h=750&fit=crop&auto=format,compress`}
          alt={location.title}
          width={600}
          height={375}
          className="aspect-[16/10] w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-2xl font-semibold">{location.title}</h3>
        <div className="space-y-1 text-sm opacity-80">
          {address && <p>{address}</p>}
          {phone && (
            <p>
              <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hover:text-amber-600">
                {phone}
              </a>
            </p>
          )}
          {email && (
            <p>
              <a href={`mailto:${email}`} className="break-all hover:text-amber-600">
                {email}
              </a>
            </p>
          )}
        </div>
        {hours && (
          <div>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-widest text-amber-600">Hours</h4>
            <p className="whitespace-pre-line text-sm opacity-80">{hours}</p>
          </div>
        )}
        {reservationInfo && (
          <div>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-widest text-amber-600">Reservations</h4>
            <p className="text-sm opacity-80">{reservationInfo}</p>
          </div>
        )}
        {reservationUrl && (
          <a
            href={reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-block self-start rounded bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-800"
          >
            Reserve a Table
          </a>
        )}
      </div>
    </article>
  )
}