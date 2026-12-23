export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-stone-700 border-t-amber-500" />
      <span className="sr-only">Loading</span>
    </div>
  )
}