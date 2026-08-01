import { HashRouter, Routes, Route } from 'react-router-dom'
import { SettingsProvider } from './context/SettingsContext'
import { ProgressProvider } from './context/ProgressContext'
import { ToastProvider } from './context/ToastContext'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Practice from './pages/Practice'
import PracticeSession from './pages/PracticeSession'
import Exam from './pages/Exam'
import ExamSession from './pages/ExamSession'
import ExamResult from './pages/ExamResult'
import Signs from './pages/Signs'
import Bookmarks from './pages/Bookmarks'
import History from './pages/History'
import Statistics from './pages/Statistics'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <SettingsProvider>
      <ToastProvider>
        <ProgressProvider>
          <HashRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/practice" element={<Practice />} />
                <Route path="/practice/session" element={<PracticeSession />} />
                <Route path="/exam" element={<Exam />} />
                <Route path="/exam/session" element={<ExamSession />} />
                <Route path="/exam/result/:id" element={<ExamResult />} />
                <Route path="/signs" element={<Signs />} />
                <Route path="/bookmarks" element={<Bookmarks />} />
                <Route path="/history" element={<History />} />
                <Route path="/stats" element={<Statistics />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </HashRouter>
        </ProgressProvider>
      </ToastProvider>
    </SettingsProvider>
  )
}
