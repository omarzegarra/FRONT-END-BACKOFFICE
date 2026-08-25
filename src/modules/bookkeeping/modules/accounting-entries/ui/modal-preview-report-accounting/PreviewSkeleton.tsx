export const PreviewSkeleton = () => (
  <div className="flex flex-col gap-4 animate-pulse">
    <div className="grid grid-cols-1 gap-4">
      <div className="h-14 bg-gray-200 rounded" />
    </div>
    <div className="h-56 bg-gray-200 rounded" />
    <div className="h-24 bg-gray-200 rounded" />
  </div>
);