// app/loading.tsx
export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 h-7 w-48 rounded bg-gray-200 animate-pulse" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-3 h-5 w-24 rounded-full bg-gray-200 animate-pulse" />
              <div className="mb-2 h-6 w-3/4 rounded bg-gray-200 animate-pulse" />
              <div className="mb-4 space-y-2">
                <div className="h-3 w-full rounded bg-gray-200 animate-pulse" />
                <div className="h-3 w-5/6 rounded bg-gray-200 animate-pulse" />
                <div className="h-3 w-2/3 rounded bg-gray-200 animate-pulse" />
              </div>
              <div className="flex items-center justify-between">
                <div className="h-7 w-24 rounded bg-gray-200 animate-pulse" />
                <div className="h-3 w-24 rounded bg-gray-200 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
