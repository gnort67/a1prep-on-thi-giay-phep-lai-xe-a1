import { Link } from 'react-router-dom'
import { Home, CircleAlert } from 'lucide-react'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <CircleAlert size={40} className="text-ink-300 dark:text-ink-600" />
      <div>
        <h1 className="text-lg font-extrabold text-ink-900 dark:text-white">Không tìm thấy trang</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">Trang bạn tìm không tồn tại hoặc đã được di chuyển.</p>
      </div>
      <Link to="/">
        <Button icon={Home}>Về trang chủ</Button>
      </Link>
    </div>
  )
}
