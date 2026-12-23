export interface CosmicFile {
  url?: string
  imgix_url?: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  created_at?: string
}

export interface MenuCategory extends CosmicObject {
  metadata?: {
    description?: string
    display_order?: number | string
  }
}

export interface MenuItem extends CosmicObject {
  metadata?: {
    description?: string
    price?: number | string
    image?: CosmicFile
    category?: MenuCategory | string
    dietary_info?: unknown
    featured?: unknown
  }
}

export interface Location extends CosmicObject {
  metadata?: {
    photo?: CosmicFile
    address?: string
    phone?: string
    email?: string
    hours?: unknown
    reservation_url?: string
    reservation_info?: string
  }
}

export interface Review extends CosmicObject {
  metadata?: {
    rating?: unknown
    review?: string
    visit_date?: string
    location?: Location | string
  }
}