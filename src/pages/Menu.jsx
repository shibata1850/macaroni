import { useEffect, useRef, useState } from 'react'
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import workerSrc from 'pdfjs-dist/legacy/build/pdf.worker.mjs?url'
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
    alt: 'パーティープランメニュー',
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

function PdfMenuImage({ src, page, alt }) {
  const canvasRefs = useRef([])
  const [pdfDocument, setPdfDocument] = useState(null)
  const [pageNumbers, setPageNumbers] = useState([])
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false
    let loadedDocument = null
    setPdfDocument(null)
    setPageNumbers([])
    setError(false)
    canvasRefs.current = []

    const loadingTask = getDocument({ url: src })
    loadingTask.promise
      .then((pdf) => {
        loadedDocument = pdf
        if (cancelled) return
        const pages = page ? [page] : Array.from({ length: pdf.numPages }, (_, index) => index + 1)
        setPageNumbers(pages)
        setPdfDocument(pdf)
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })

    return () => {
      cancelled = true
      loadingTask.destroy()
      loadedDocument?.destroy()
    }
  }, [page, src])

  useEffect(() => {
    if (!pdfDocument || pageNumbers.length === 0) return undefined
    let cancelled = false

    Promise.all(
      pageNumbers.map(async (pageNumber, index) => {
        const pdfPage = await pdfDocument.getPage(pageNumber)
        if (cancelled) return
        const baseViewport = pdfPage.getViewport({ scale: 1 })
        const scale = Math.min(2, Math.max(1, 900 / baseViewport.width))
        const viewport = pdfPage.getViewport({ scale })
        const canvas = canvasRefs.current[index]
        if (!canvas) return
        const context = canvas.getContext('2d')
        canvas.width = viewport.width
        canvas.height = viewport.height
        await pdfPage.render({ canvasContext: context, viewport }).promise
      }),
    ).catch(() => {
      if (!cancelled) setError(true)
    })

    return () => {
      cancelled = true
    }
  }, [pageNumbers, pdfDocument])

  if (error) {
    return <p className="menu-document-error">メニューを表示できませんでした。</p>
  }

  if (pageNumbers.length === 0) {
    return <p className="menu-document-loading">メニューを読み込んでいます。</p>
  }

  return (
    <div className="menu-document-pdf-pages" aria-label={alt}>
      {pageNumbers.map((pageNumber, index) => (
        <canvas
          key={pageNumber}
          ref={(canvas) => {
            canvasRefs.current[index] = canvas
          }}
          className="menu-document menu-document-pdf"
          aria-label={`${alt} ${pageNumber}ページ`}
        />
      ))}
    </div>
  )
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
