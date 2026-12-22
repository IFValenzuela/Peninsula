import ZoneImage from '../components/ZoneImage'
import BookButton from '../components/BookButton'
import Link from '../components/TransitionLink'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFoundPage() {
  usePageMeta('Página no encontrada | Península OC')
  return (
    <div className="page-top on-dark"><ZoneImage zone="tobillo" eager /><div className="wrap page-top-copy">
      <h1 className="t-display max-w-[9em]">Esta página no existe</h1>
      <p className="t-lead mt-6">Puede que el enlace esté mal escrito o que la hayamos movido.</p>
      <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
        <Link to="/" className="btn btn-white">Ir al inicio</Link>
        <BookButton className="btn-glass" />
      </div>
    </div></div>
  )
}
