export default function ShortLinkLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Opening short link"
      className="flex min-h-screen items-center justify-center px-5"
    >
      <p className="text-sm text-muted-foreground">Opening link...</p>
    </main>
  );
}
