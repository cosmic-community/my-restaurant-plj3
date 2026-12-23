import Link from 'next/link'

interface SectionHeadingProps {
  title: string
  eyebrow?: string
  subtitle?: string
  description?: string
  href?: string
  linkLabel?: string
}

export default function SectionHeading({
  title,
  eyebrow,
  subtitle,
  description,
  href,
  linkLabel = 'View all',
}: SectionHeadingProps) {
  const text = subtitle || description

  return (
    <div className="mb-10 text-center">
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
      {text && <p className="mx-auto mt-3 max-w-2xl opacity-75">{text}</p>}
      {href && (
        <Link href={href} className="mt-4 inline-block text-sm font-semibold text-amber-600 hover:underline">
          {linkLabel} →
        </Link>
      )}
    </div>
  )
}