import { ShoppingBag } from 'lucide-react'

export default function FloatingCart({ count, total, onClick }: { count: number; total: number; onClick: () => void }) {
  if (count === 0) return null
  return (
    <button onClick={onClick}
      className="fixed bottom-4 left-1/2 z-30 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2.5 rounded-full bg-matcha px-4 py-3 text-cream shadow-2xl shadow-matcha/40 ring-1 ring-white/20 transition-all hover:bg-matcha-dark active:scale-95 animate-slide-up sm:bottom-5 sm:gap-3 sm:px-5 sm:py-3.5">
      <span className="flex items-center gap-2 text-sm font-semibold sm:text-base"><ShoppingBag size={18} className="shrink-0" />{count}</span>
      <span className="h-5 w-px shrink-0 bg-white/30" />
      <span className="price text-sm font-bold sm:text-base">₹{total.toFixed(0)}</span>
      <span className="hidden whitespace-nowrap text-cream/80 xs:inline">View cart →</span>
    </button>
  )
}
