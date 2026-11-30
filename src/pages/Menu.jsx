import { useEffect, useRef, useState } from 'react'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.mjs'
import workerSrc from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'
import { useSearchParams } from 'react-router-dom'

GlobalWorkerOptions.workerSrc = workerSrc

const menuViews = [
  { id: 'lunch', label: 'Lunch', src: '/images/menu-page-03.jpg', alt: 'ランチメニュー' },
  { id: 'dinner', label: 'Dinner', src: '/images/menu-page-01.jpg', alt: 'ディナーメニュー' },
  { id: 'course', label: 'Course', src: '/images/menu-page-05.jpg', alt: 'コースメニュー' },
  {
    id: 'party',
    label: 'Party Plan',
    src: '/documents/875d96e0-2e7c-44a5-8803-56f926394ced.pdf',
    page: 5,
    alt: '飲み放題メニュー',
  },
  {
    id: 'drink',
    label: 'Drink',
    src: '/documents/DRINK_MENU-1-2.pdf',
    alt: 'ドリンクメニュー',
  },
  {
    id: 'dessert',
    label: 'Dessert',
    src: '/documents/7da9fe83-fe59-4832-82c4-03da373e3360.pdf',
    page: 1,
    alt: 'デザートメニュー',
  },
]

function PdfMenuImage({ src, page = 1, alt }) {
  const canvasRef = useRef(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    const loadingTask = getDocument(src)

    loadingTask.promise
      .then((pdf) => pdf.getPage(page))
      .then((pdfPage) => {
        if (cancelled || !canvasRef.current) return
        const baseViewport = pdfPage.getViewport({ scale: 1 })
        const scale = Math.min(2, Math.max(1, 900 / baseViewport.width))
        const viewport = pdfPage.getViewport({ scale })
        const canvas = canvasRef.current
        const context = canvas.getContext('2d')
        canvas.width = viewport.width
        canvas.height = viewport.height
        return pdfPage.render({ canvasContext: context, viewport }).promise
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })

    return () => {
      cancelled = true
      loadingTask.destroy()
    }
  }, [page, src])

  if (error) {
    return <p className="menu-document-error">メニューを表示できませんでした。</p>
  }

  return <canvas ref={canvasRef} className="menu-document menu-document-image" aria-label={alt} />
}

export default function Menu() {
  const [searchParams] = useSearchParams()
  const requestedId = searchParams.get('category')
  const initialId = menuViews.some((menu) => menu.id === requestedId) ? requestedId : 'lunch'
  const [activeId, setActiveId] = useState(initialId)
  const activeMenu = menuViews.find((menu) => menu.id === activeId) ?? menuViews[0]
  const isImageMenu = activeMenu.src.startsWith('/images/')

  useEffect(() => {
    if (requestedId && menuViews.some((menu) => menu.id === requestedId)) {
      setActiveId(requestedId)
    }
  }, [requestedId])

  return (
    <section className="page" id="page-menu">
      <section className="menu-document-page">
        <div className="menu-document-inner">
          {isImageMenu ? (
            <img
              key={activeMenu.src}
              className="menu-document menu-document-image"
              src={activeMenu.src}
              alt={activeMenu.alt}
              loading="eager"
            />
          ) : (
            <PdfMenuImage
              key={activeMenu.src}
              src={activeMenu.src}
              page={activeMenu.page}
              alt={activeMenu.alt}
            />
          )}
        </div>
      </section>
    </section>
  )
}
