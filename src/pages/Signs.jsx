import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { SIGNS, SIGN_GROUPS } from '../data/signs'
import SignCard from '../components/signs/SignCard'
import SignIcon from '../components/signs/SignIcon'
import { Modal } from '../components/ui/Modal'
import { cn } from '../utils/cn'

export default function Signs() {
  const [query, setQuery] = useState('')
  const [activeGroup, setActiveGroup] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SIGNS.filter((s) => {
      const matchGroup = activeGroup === 'all' || s.group === activeGroup
      const matchQuery = !q || s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
      return matchGroup && matchQuery
    })
  }, [query, activeGroup])

  return (
    <div className="space-y-5 pb-4">
      <div>
        <h1 className="text-xl font-extrabold text-ink-900 dark:text-white">Thư viện biển báo</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Tra cứu nhanh {SIGNS.length} biển báo thường gặp trong đề thi A1.</p>
      </div>

      <div className="relative">
        <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm theo tên hoặc mã biển, ví dụ: P.102, cấm rẽ trái..."
          className="focus-ring w-full rounded-xl border border-ink-200 bg-white py-3 pl-10 pr-3 text-sm text-ink-800 placeholder:text-ink-400 dark:border-ink-800 dark:bg-ink-900 dark:text-ink-100"
        />
      </div>

      <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <FilterChip active={activeGroup === 'all'} onClick={() => setActiveGroup('all')}>
          Tất cả ({SIGNS.length})
        </FilterChip>
        {SIGN_GROUPS.map((g) => (
          <FilterChip key={g.id} active={activeGroup === g.id} onClick={() => setActiveGroup(g.id)}>
            {g.name} ({SIGNS.filter((s) => s.group === g.id).length})
          </FilterChip>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-ink-500 dark:text-ink-400">Không tìm thấy biển báo phù hợp.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {filtered.map((sign) => (
            <SignCard key={sign.id} sign={sign} onClick={setSelected} />
          ))}
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.code}>
        {selected && (
          <div className="flex flex-col items-center gap-3 text-center">
            <SignIcon group={selected.group} size={88} />
            <p className="text-base font-bold text-ink-900 dark:text-white">{selected.name}</p>
            <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">{selected.desc}</p>
          </div>
        )}
      </Modal>
    </div>
  )
}

function FilterChip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'focus-ring shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
        active
          ? 'border-brand-500 bg-brand-500 text-white'
          : 'border-ink-200 bg-white text-ink-600 hover:bg-ink-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:bg-ink-800'
      )}
    >
      {children}
    </button>
  )
}
