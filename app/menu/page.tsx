import type { Metadata } from 'next'
import { getMenuCategories, getMenuItems, getText } from '@/lib/cosmic'
import MenuItemCard from '@/components/MenuItemCard'
import ReserveBanner from '@/components/ReserveBanner'
import type { MenuCategory, MenuItem } from '@/types'

export const metadata: Metadata = { title: 'Menu' }

function belongsTo(item: MenuItem, category: MenuCategory): boolean {
  const ref = item.metadata?.category
  if (!ref) return false
  if (typeof ref === 'string') return ref === category.id || ref === category.slug
  return ref.id === category.id
}

export default async function MenuPage() {
  const [categories, items] = await Promise.all([getMenuCategories(), getMenuItems()])

  const groups = categories
    .map((category) => ({
      id: category.slug,
      title: category.title,
      description: getText(category.metadata?.description),
      items: items.filter((item) => belongsTo(item, category)),
    }))
    .filter((group) => group.items.length > 0)

  const other = items.filter((item) => !categories.some((c) => belongsTo(item, c)))
  if (other.length > 0) {
    groups.push({ id: 'more', title: 'More', description: '', items: other })
  }

  return (
    <>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-center font-serif text-5xl font-bold">Our Menu</h1>

        {groups.length === 0 ? (
          <p className="mt-12 text-center text-stone-400">No menu items are available yet.</p>
        ) : (
          <nav aria-label="Menu categories" className="mt-10 flex flex-wrap justify-center gap-3">
            {groups.map((group) => (
              <a key={group.id} href={`#${group.id}`} className="rounded-full border border-stone-700 px-4 py-2 text-sm transition hover:border-amber-400 hover:text-amber-400">
                {group.title}
              </a>
            ))}
          </nav>
        )}

        {groups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24 pt-20">
            <h2 className="font-serif text-3xl font-semibold text-amber-400">{group.title}</h2>
            {group.description && <p className="mt-2 max-w-2xl text-stone-400">{group.description}</p>}
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => <MenuItemCard key={item.id} item={item} />)}
            </div>
          </section>
        ))}
      </div>
      <ReserveBanner />
    </>
  )
}