import PackScene from '../components/home/PackScene.jsx'
import RouteScene from '../components/home/RouteScene.jsx'
import SeasonsScene from '../components/home/SeasonsScene.jsx'
import { Loading, LoadError } from '../components/States.jsx'
import { isPastEvent, usePlaces } from '../lib/places.js'

export default function Home() {
  const { places, error } = usePlaces()

  if (error || !places) {
    return <div className="mx-auto w-full max-w-6xl px-4 pt-20 md:px-8">{error ? <LoadError /> : <Loading />}</div>
  }

  const open = places.filter((p) => !p.needsCheck && !isPastEvent(p))
  // ستة أماكن من تصنيفات مختلفة تطير للشنطة.
  const featured = [...new Map(open.map((p) => [p.category, p])).values(), ...open]
    .filter((p, i, all) => all.indexOf(p) === i)
    .slice(0, 6)

  return (
    <>
      <PackScene places={featured} />
      <SeasonsScene places={open} />
      <RouteScene stops={featured.slice(0, 3)} />
    </>
  )
}
