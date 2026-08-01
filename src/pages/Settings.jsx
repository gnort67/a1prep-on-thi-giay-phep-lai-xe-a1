import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Sun, Moon, Monitor, Bookmark, History, Trash2, Minus, Plus, Info } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import { useProgress } from '../context/ProgressContext'
import { useToast } from '../context/ToastContext'
import { ConfirmDialog } from '../components/ui/Modal'
import { cn } from '../utils/cn'

const THEME_OPTIONS = [
  { id: 'light', label: 'Sáng', icon: Sun },
  { id: 'dark', label: 'Tối', icon: Moon },
  { id: 'system', label: 'Hệ thống', icon: Monitor }
]

const FONT_STEPS = [0.9, 1, 1.1, 1.2]
const DURATION_OPTIONS = [15, 19, 22, 25]

export default function Settings() {
  const { settings, setTheme, setFontScale, setSetting } = useSettings()
  const { progress, clearAllProgress } = useProgress()
  const { toast } = useToast()
  const [confirmClear, setConfirmClear] = useState(false)

  function handleClear() {
    clearAllProgress()
    setConfirmClear(false)
    toast({ type: 'success', title: 'Đã xóa toàn bộ dữ liệu học tập' })
  }

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="text-xl font-extrabold text-ink-900 dark:text-white">Cài đặt</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Tùy chỉnh giao diện và trải nghiệm ôn luyện.</p>
      </div>

      <SectionCard title="Giao diện">
        <p className="mb-3 text-xs font-semibold text-ink-500 dark:text-ink-400">Chế độ hiển thị</p>
        <div className="grid grid-cols-3 gap-2.5">
          {THEME_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setTheme(opt.id)}
              className={cn(
                'focus-ring flex flex-col items-center gap-1.5 rounded-xl border py-3 text-xs font-semibold transition-colors',
                settings.theme === opt.id
                  ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400'
                  : 'border-ink-200 text-ink-500 hover:bg-ink-50 dark:border-ink-700 dark:text-ink-400 dark:hover:bg-ink-800'
              )}
            >
              <opt.icon size={18} />
              {opt.label}
            </button>
          ))}
        </div>

        <p className="mb-3 mt-5 text-xs font-semibold text-ink-500 dark:text-ink-400">Cỡ chữ</p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFontScale(FONT_STEPS[Math.max(0, FONT_STEPS.indexOf(settings.fontScale) - 1)])}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-600 hover:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800"
            aria-label="Giảm cỡ chữ"
          >
            <Minus size={16} />
          </button>
          <div className="flex flex-1 items-center justify-between gap-1">
            {FONT_STEPS.map((step) => (
              <div
                key={step}
                className={cn(
                  'h-1.5 flex-1 rounded-full mx-0.5',
                  settings.fontScale >= step ? 'bg-brand-500' : 'bg-ink-200 dark:bg-ink-800'
                )}
              />
            ))}
          </div>
          <button
            onClick={() => setFontScale(FONT_STEPS[Math.min(FONT_STEPS.length - 1, FONT_STEPS.indexOf(settings.fontScale) + 1)])}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-600 hover:bg-ink-50 dark:border-ink-700 dark:text-ink-300 dark:hover:bg-ink-800"
            aria-label="Tăng cỡ chữ"
          >
            <Plus size={16} />
          </button>
        </div>
        <p className="mt-3 text-sm text-ink-700 dark:text-ink-200" style={{ fontSize: `${settings.fontScale}rem` }}>
          Xem trước cỡ chữ hiện tại
        </p>
      </SectionCard>

      <SectionCard title="Thi thử">
        <p className="mb-3 text-xs font-semibold text-ink-500 dark:text-ink-400">Thời gian làm bài (phút)</p>
        <div className="grid grid-cols-4 gap-2.5">
          {DURATION_OPTIONS.map((d) => (
            <button
              key={d}
              onClick={() => setSetting('examDurationMin', d)}
              className={cn(
                'focus-ring rounded-xl border py-2.5 text-sm font-bold transition-colors',
                settings.examDurationMin === d
                  ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400'
                  : 'border-ink-200 text-ink-500 hover:bg-ink-50 dark:border-ink-700 dark:text-ink-400 dark:hover:bg-ink-800'
              )}
            >
              {d}
            </button>
          ))}
        </div>

        <ToggleRow
          className="mt-5"
          label="Âm thanh thông báo"
          desc="Phát âm thanh khi có thông báo trong ứng dụng"
          checked={settings.soundEnabled}
          onChange={(v) => setSetting('soundEnabled', v)}
        />
      </SectionCard>

      <SectionCard title="Dữ liệu của tôi">
        <div className="grid grid-cols-2 gap-2.5">
          <Link
            to="/bookmarks"
            className="focus-ring flex items-center gap-2.5 rounded-xl border border-ink-200 p-3 text-sm font-semibold text-ink-700 hover:bg-ink-50 dark:border-ink-700 dark:text-ink-200 dark:hover:bg-ink-800"
          >
            <Bookmark size={17} className="text-amber-500" /> {progress.bookmarks.length} câu đã lưu
          </Link>
          <Link
            to="/history"
            className="focus-ring flex items-center gap-2.5 rounded-xl border border-ink-200 p-3 text-sm font-semibold text-ink-700 hover:bg-ink-50 dark:border-ink-700 dark:text-ink-200 dark:hover:bg-ink-800"
          >
            <History size={17} className="text-brand-500" /> {progress.examHistory.length} lượt thi
          </Link>
        </div>

        <button
          onClick={() => setConfirmClear(true)}
          className="focus-ring mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 py-3 text-sm font-bold text-rose-600 hover:bg-rose-50 dark:border-rose-800/50 dark:text-rose-400 dark:hover:bg-rose-900/20"
        >
          <Trash2 size={16} /> Xóa toàn bộ dữ liệu học tập
        </button>
      </SectionCard>

      <div className="flex items-start gap-2.5 rounded-2xl border border-ink-200 bg-ink-50 p-4 text-xs text-ink-500 dark:border-ink-800 dark:bg-ink-900/50 dark:text-ink-400">
        <Info size={16} className="mt-0.5 shrink-0" />
        <p>Toàn bộ dữ liệu (câu đã lưu, lịch sử thi, cài đặt) được lưu trực tiếp trên thiết bị của bạn, không đăng nhập, không gửi lên máy chủ.</p>
      </div>

      <ConfirmDialog
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        onConfirm={handleClear}
        title="Xóa toàn bộ dữ liệu?"
        description="Câu đã lưu, thống kê và lịch sử thi thử sẽ bị xóa vĩnh viễn khỏi thiết bị này. Hành động không thể hoàn tác."
        confirmLabel="Xóa tất cả"
        danger
      />
    </div>
  )
}

function SectionCard({ title, children }) {
  return (
    <section className="rounded-2xl border border-ink-200 bg-white p-5 dark:border-ink-800 dark:bg-ink-900">
      <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-ink-500 dark:text-ink-400">{title}</h2>
      {children}
    </section>
  )
}

function ToggleRow({ label, desc, checked, onChange, className }) {
  return (
    <div className={cn('flex items-center justify-between gap-3', className)}>
      <div>
        <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">{label}</p>
        {desc && <p className="text-xs text-ink-500 dark:text-ink-400">{desc}</p>}
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'focus-ring relative h-7 w-12 shrink-0 rounded-full transition-colors',
          checked ? 'bg-brand-500' : 'bg-ink-300 dark:bg-ink-700'
        )}
      >
        <span
          className={cn(
            'absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform',
            checked ? 'translate-x-6' : 'translate-x-1'
          )}
        />
      </button>
    </div>
  )
}
