import { Navbar, Footer } from './components'
import { Hero, Romanzo, Traduzione, Edizioni, Autore, Viaggio, VideoTrailer, Reels, Press, Finale } from './sections'

export const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Romanzo />
        <Traduzione />
        <Edizioni />
        <Autore />
        <Viaggio />
        <VideoTrailer />
        <Reels />
        <Press />
        <Finale />
      </main>
      <Footer />
    </>
  )
}
