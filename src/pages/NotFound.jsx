import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="pt-40 md:pt-48 pb-24 min-h-[70vh]">
      <div className="container-accu max-w-3xl">
        <div className="eyebrow mb-6">404</div>
        <h1 className="hl-xl">Page <span className="grad-text italic">not found.</span></h1>
        <p className="body-lg mt-8 mb-10">That address doesn't match anything on this site.</p>
        <Link to="/" className="btn-primary">Back to the home page</Link>
      </div>
    </div>
  )
}
