// Skeleton Loader Components

export function SkeletonCard() {
  return (
    <div className="bg-bg-card rounded-2xl p-6 border border-purple-500/20 animate-pulse">
      <div className="h-4 bg-gray-700 rounded w-3/4 mb-4"></div>
      <div className="h-8 bg-gray-700 rounded w-1/2 mb-2"></div>
      <div className="h-4 bg-gray-700 rounded w-full"></div>
    </div>
  );
}

export function SkeletonMetricCard() {
  return (
    <div className="bg-gray-800/50 rounded-xl p-4 text-center animate-pulse">
      <div className="h-8 bg-gray-700 rounded w-24 mx-auto mb-2"></div>
      <div className="h-4 bg-gray-700 rounded w-32 mx-auto"></div>
    </div>
  );
}

export function SkeletonTable() {
  return (
    <div className="bg-bg-card rounded-2xl p-6 border border-purple-500/20 animate-pulse">
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex gap-4">
            <div className="h-4 bg-gray-700 rounded flex-1"></div>
            <div className="h-4 bg-gray-700 rounded w-24"></div>
            <div className="h-4 bg-gray-700 rounded w-24"></div>
          </div>
        ))}
      </div>
    </div>
  );
}



