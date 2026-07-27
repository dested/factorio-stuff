import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom'

// Root ErrorBoundary. React Router renders this instead of the layout when a
// render throws or no route matches; entry-server.tsx turns the router's
// statusCode into the real HTTP status, so a 404 is a 404.
export function RouteErrorBoundary() {
  const error = useRouteError()
  const isNotFound = isRouteErrorResponse(error) && error.status === 404

  const title = isNotFound ? '404' : 'Belt jam'
  const message = isNotFound
    ? 'Nothing is routed to this address.'
    : isRouteErrorResponse(error)
      ? `${error.status} ${error.statusText}`
      : error instanceof Error
        ? error.message
        : 'An unexpected error occurred.'

  return (
    <main className="relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col items-start justify-center gap-5 px-6">
      <p className="label">Factorio / dested</p>
      <h1 className="font-mono text-6xl font-semibold tracking-tight">{title}</h1>
      <p className="text-muted">{message}</p>
      <Link
        to="/"
        className="border-line hover:border-signal hover:text-signal border px-4 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-colors">
        Back to the factory
      </Link>
    </main>
  )
}
