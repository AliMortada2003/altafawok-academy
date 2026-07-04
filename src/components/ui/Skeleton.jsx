export const Skeleton = ({ className = '', ...props }) => (
  <div className={`skeleton ${className}`} {...props} />
)

export const SkeletonCard = () => (
  <div className="card p-5 space-y-3">
    <Skeleton className="h-4 w-1/2" />
    <Skeleton className="h-8 w-2/3" />
    <Skeleton className="h-3 w-full" />
  </div>
)

export const SkeletonList = ({ count = 4 }) => (
  <div className="space-y-3">
    {Array.from({ length: count }).map((_, i) => (
      <Skeleton key={i} className="h-14 w-full" />
    ))}
  </div>
)
