export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 md:px-6">
      <div className="skeleton h-10 w-64" />
      <div className="skeleton h-5 w-96 max-w-full" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="skeleton h-64" />
        <div className="skeleton h-64" />
        <div className="skeleton h-64" />
        <div className="skeleton h-64" />
      </div>
    </div>
  );
}
