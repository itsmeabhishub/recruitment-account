export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-outline-variant border-t-secondary" />
    </div>
  );
}
