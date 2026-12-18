export default function DashboardLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading your dashboard"
      className="mx-auto flex min-h-64 max-w-6xl items-center justify-center px-5"
    >
      <p className="text-sm text-muted-foreground">Loading your links...</p>
    </main>
  );
}
