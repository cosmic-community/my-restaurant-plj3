'use client'

import { useEffect, useState } from 'react'

export default function CosmicBadge({ bucketSlug = '' }: { bucketSlug?: string }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (localStorage.getItem('cosmic-badge-dismissed')) return
    const timer = setTimeout(() => setIsVisible(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    localStorage.setItem('cosmic-badge-dismissed', 'true')
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-5 right-5 z-50" style={{ position: 'fixed', width: '180px' }}>
      <a
        href={`https://www.cosmicjs.com?utm_source=bucket_${bucketSlug}&utm_medium=referral&utm_campaign=app_badge&utm_content=built_with_cosmic`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center gap-2 rounded-lg bg-[#11171A] px-4 py-3 text-sm font-medium text-white no-underline transition-colors duration-200 hover:bg-[#1a2326]"
        style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)' }}
      >
        <img
          src="https://cdn.cosmicjs.com/b67de7d0-c810-11ed-b01d-23d7b265c299-logo508x500.svg"
          alt="Cosmic Logo"
          className="h-5 w-5"
        />
        Built with Cosmic
      </a>
      <button
        type="button"
        onClick={handleDismiss}
        className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-gray-500 text-sm font-bold text-white transition-colors duration-200 hover:bg-gray-700"
        aria-label="Dismiss badge"
      >
        ×
      </button>
    </div>
  )
}