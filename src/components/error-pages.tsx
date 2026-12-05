import type { ErrorComponentProps } from '@tanstack/react-router'

export function RouteErrorPage(_props: ErrorComponentProps) {
  return (
    <main style={{ maxWidth: 640, margin: '80px auto', padding: 20, textAlign: 'center' }}>
      <h1>This page couldn’t load</h1>
      <p style={{ margin: '12px 0 20px' }}>Something went wrong. Please try again in a moment.</p>
      <a className="btn btn-blue" href="/">
        Go home
      </a>
    </main>
  )
}

export function NotFoundPage() {
  return (
    <main style={{ maxWidth: 640, margin: '80px auto', padding: 20, textAlign: 'center' }}>
      <h1>पेज नहीं मिला / Page not found</h1>
      <p style={{ margin: '12px 0 20px' }}>The page you’re looking for doesn’t exist.</p>
      <a className="btn btn-blue" href="/">
        Go home
      </a>
    </main>
  )
}
