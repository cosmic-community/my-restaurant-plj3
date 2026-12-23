'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-serif text-3xl">Something went wrong</h1>
      <button onClick={reset} className="rounded-full bg-amber-500 px-6 py-3 font-semibold text-stone-950 hover:bg-amber-400">
        Try again
      </button>
    </div>
  )
}