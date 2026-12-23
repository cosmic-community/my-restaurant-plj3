import { formatPrice, getList, getText } from '@/lib/cosmic'
import type { MenuItem } from '@/types'

export default function MenuItemCard({ item }: { item: MenuItem }) {
  const image = item.metadata?.image?.imgix_url
  const price = formatPrice(item.metadata?.price)
  const description = getText(item.metadata?.description)
  const tags = getList(item.metadata?.dietary_info)

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
      {image && (
        <img
          src={`${image}?w=800&h=600&fit=crop&auto=format,compress`}
          alt={item.title}
          width={400}
          height={300}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl font-semibold">{item.title}</h3>
          {price && <span className="font-semibold text-amber-400">{price}</span>}
        </div>
        {description && <p className="mt-3 text-sm leading-relaxed text-stone-400">{description}</p>}
        {tags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-4">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full bg-stone-800 px-3 py-1 text-xs text-stone-300">{tag}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}