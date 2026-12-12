import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { FoxyJumpscare } from './components/fun/FoxyJumpscare'
import { Home } from './pages/home/Home'

const Aleatoriedades = lazy(() =>
  import('./pages/aleatoriedades/Aleatoriedades').then((m) => ({ default: m.Aleatoriedades })),
)

export function App() {
  return (
    <>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="aleatoriedades" element={<Aleatoriedades />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </Suspense>
      <FoxyJumpscare />
    </>
  )
}
