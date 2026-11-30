export default function NotFound() {
  return (
    <main className="section-container min-h-screen pt-36">
      <div className="premium-card max-w-2xl">
        <h1 className="text-4xl font-bold mb-3">Page not found</h1>
        <p className="mb-6">The page you requested is unavailable.</p>
        <a href="/" className="btn-primary inline-flex">Back to home</a>
      </div>
    </main>
  );
}
