import { useEffect, useRef, useState } from 'react'

// Implement infinite scroll
// Load more data when user scrolls to bottom

const PAGE_SIZE = 20
const MAX_ITEMS = 200

const InfiniteScroll = () => {
  const [items, setItems] = useState<string[]>([])
  const [page, setPage] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const loaderRef = useRef<HTMLDivElement | null>(null)

  // Simulate fetching data
  const fetchPage = async (nextPage: number) => {
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 400))
    const start = nextPage * PAGE_SIZE
    const end = start + PAGE_SIZE
    const newItems = Array.from({ length: PAGE_SIZE }, (_, i) => `Item ${start + i + 1}`)
    setItems((prev) => [...prev, ...newItems])
    setIsLoading(false)
    if (end >= MAX_ITEMS) setHasMore(false)
  }

  // Initial load
  useEffect(() => {
    fetchPage(0)
    setPage(1)
  }, [])

  // IntersectionObserver to load more
  useEffect(() => {
    const node = loaderRef.current
    if (!node) return
    const observer = new IntersectionObserver((entries) => {
      const first = entries[0]
      if (first.isIntersecting && !isLoading && hasMore) {
        fetchPage(page)
        setPage((p) => p + 1)
      }
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [page, isLoading, hasMore])

  return (
    <div style={{ maxHeight: '70vh', overflowY: 'auto', border: '1px solid #e2e8f0', borderRadius: 8, padding: 12 }}>
      {items.map((item) => (
        <div key={item} style={{ padding: '10px 6px', borderBottom: '1px solid #edf2f7' }}>{item}</div>
      ))}
      {isLoading && <div style={{ padding: 12 }}>Loading…</div>}
      {!hasMore && <div style={{ padding: 12, color: '#718096' }}>No more items</div>}
      <div ref={loaderRef} />
    </div>
  )
}

export default InfiniteScroll
