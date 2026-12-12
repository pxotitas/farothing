import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { FoxyJumpscare } from './components/fun/FoxyJumpscare'
import { Home } from './pages/home/Home'

const Aleatoriedades = lazy(() =>
  import('./pages/aleatoriedades/Aleatoriedades').then((m) => ({ default: m.Aleatoriedades })),
)
const BlogList = lazy(() => import('./pages/blog/BlogList').then((m) => ({ default: m.BlogList })))
const BlogPost = lazy(() => import('./pages/blog/BlogPost').then((m) => ({ default: m.BlogPost })))
const BlogDocs = lazy(() => import('./pages/blog/BlogDocs').then((m) => ({ default: m.BlogDocs })))
const BlogEditor = lazy(() => import('./pages/blog/editor/BlogEditor').then((m) => ({ default: m.BlogEditor })))
const Wallpapers = lazy(() => import('./pages/wallpapers/Wallpapers').then((m) => ({ default: m.Wallpapers })))
const Secret = lazy(() => import('./pages/secret/Secret').then((m) => ({ default: m.Secret })))

export function App() {
  return (
    <>
      <Suspense fallback={null}>
        <Routes>
          <Route path="vai-passar-mal" element={<Secret />} />
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="aleatoriedades" element={<Aleatoriedades />} />
            <Route path="blog" element={<BlogList />} />
            <Route path="blog/como-postar" element={<BlogDocs />} />
            <Route path="blog/editor" element={<BlogEditor />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="wallpapers" element={<Wallpapers />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </Suspense>
      <FoxyJumpscare />
    </>
  )
}
