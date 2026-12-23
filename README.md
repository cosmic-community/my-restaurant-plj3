# My Restaurant

![App Preview](https://imgix.cosmicjs.com/0bc29d30-fe6d-11f1-8674-79a889a19eea-autopilot-photo-1517248135467-4c7edcad34c4-1797987972726.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A responsive restaurant website built with Next.js 16 and [Cosmic](https://www.cosmicjs.com).

## Features
- Hero, featured menu items, guest reviews and locations on the home page
- Menu grouped by category, with photos, prices and dietary tags
- Locations with address, phone, email, hours and reservation details
- Reviews with ratings, visit dates and locations
- Mobile-friendly navigation and reservation calls to action

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b2b1e59b0e276571ba27e52&clone_repository=6b2b1f2a3c3174007dce9f04)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a restaurant website with menu items (including images, pricing, and dietary info), menu categories, locations, and customer reviews.
>
> User instructions: A steak restaurant site with menu items grouped by category, hours, locations, and reservation info"

### Code Generation Prompt

> "Build a Next.js application for a company website called "My Restaurant". The content is managed in Cosmic CMS with the following object types: menu-categories, menu-items, locations, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A polished, mobile-friendly restaurant website powered by the existing Cosmic content types. Home page with hero, featured menu items, guest reviews and locations. Menu page grouped by menu category (sorted by display_order) showing photos, descriptions, prices and dietary tags. Locations page with photo, address, phone, email, hours, and reservation link/info. Reviews page with ratings, visit date and location. Clear call to action to reserve a table. Do not invent content that is not in the CMS."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies
- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS
- [Cosmic SDK](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites
- [Bun](https://bun.sh)
- A Cosmic bucket with the `menu-categories`, `menu-items`, `locations` and `reviews` object types

### Installation
```bash
bun install
bun run dev
```

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in your environment. The draft preview helper (`lib/cosmic-preview.ts`) is added automatically at deploy time.

## Cosmic SDK Examples
```typescript
const { objects } = await cosmic.objects
  .find({ type: 'menu-items' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration
| Object type | Used on |
|---|---|
| `menu-categories` | Menu |
| `menu-items` | Home, Menu |
| `locations` | Home, Locations, footer |
| `reviews` | Home, Reviews |

## Deployment Options
- **Vercel:** import the repository and add the environment variables.
- **Netlify:** use `bun run build` and add the same variables.
<!-- README_END -->