import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic } from '@/lib/cosmic-preview'
import type { Location, MenuCategory, MenuItem, Review } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

async function findObjects<T>(type: string): Promise<T[]> {
  try {
    const { cosmic: client, previewToken } = await getCosmic()
    const query = client.objects
      .find({ type })
      .props(['id', 'title', 'slug', 'metadata', 'created_at'])
      .depth(1)
    const response = previewToken ? await query.status('any') : await query
    return response.objects as T[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error(`Failed to fetch ${type}`)
  }
}

function orderValue(category: MenuCategory): number {
  const raw = getMetafieldValue(category.metadata?.display_order)
  const value = raw === '' ? NaN : Number(raw)
  return Number.isNaN(value) ? Number.MAX_SAFE_INTEGER : value
}

export async function getMenuCategories(): Promise<MenuCategory[]> {
  const categories = await findObjects<MenuCategory>('menu-categories')
  return categories.sort((a, b) => orderValue(a) - orderValue(b))
}

export function getMenuItems(): Promise<MenuItem[]> {
  return findObjects<MenuItem>('menu-items')
}

export function getLocations(): Promise<Location[]> {
  return findObjects<Location>('locations')
}

export async function getReviews(): Promise<Review[]> {
  const reviews = await findObjects<Review>('reviews')
  const time = (r: Review) => {
    const value = Date.parse(r.metadata?.visit_date || r.created_at || '')
    return Number.isNaN(value) ? 0 : value
  }
  return reviews.sort((a, b) => time(b) - time(a))
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function getText(field: unknown): string {
  return getMetafieldValue(field)
    .replace(/<\/(p|li|div|h\d)>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .trim()
}

export function getList(field: unknown): string[] {
  const values = Array.isArray(field)
    ? field.map(getMetafieldValue)
    : getMetafieldValue(field).split(',')
  return values.map((v) => v.trim()).filter(Boolean)
}

export function isTrue(field: unknown): boolean {
  return ['true', 'yes'].includes(getMetafieldValue(field).toLowerCase())
}

export function formatPrice(field: unknown): string {
  const raw = getMetafieldValue(field).trim()
  if (!raw) return ''
  const value = Number(raw)
  if (Number.isNaN(value)) return raw
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value)
}

export function getRating(field: unknown): number {
  const value = parseFloat(getMetafieldValue(field))
  return Number.isNaN(value) ? 0 : Math.min(5, Math.max(0, value))
}

export function formatDate(field: unknown): string {
  const raw = getMetafieldValue(field)
  const time = Date.parse(raw)
  if (Number.isNaN(time)) return raw
  return new Date(time).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function formatHours(field: unknown): string {
  if (Array.isArray(field)) return field.map(formatHours).join('\n')
  if (typeof field === 'object' && field !== null && !('value' in field)) {
    return Object.entries(field)
      .map(([key, value]) => `${key}: ${getMetafieldValue(value)}`)
      .join('\n')
  }
  return getText(field)
}

export function getExternalUrl(field: unknown): string {
  const raw = getMetafieldValue(field).trim()
  if (!raw) return ''
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`
}