# A1Prep — Ôn thi giấy phép lái xe A1

Ứng dụng web ôn tập và thi thử lý thuyết giấy phép lái xe hạng A1, chạy hoàn toàn trên trình duyệt, **không cần đăng nhập**, hoạt động **offline** như một PWA (Progressive Web App).

## ✨ Tính năng chính

- **Ôn tập theo chủ đề**: 5 nhóm kiến thức (Quy tắc giao thông, Văn hóa & đạo đức, Kỹ thuật lái xe, Biển báo hiệu, Tình huống mất ATGT / điểm liệt).
- **Ôn tập thông minh**: ôn ngẫu nhiên toàn bộ ngân hàng câu hỏi, ôn riêng câu điểm liệt, ôn lại câu đang làm sai, ôn câu đã lưu (bookmark).
- **Thi thử mô phỏng thực tế**: đề 25 câu (24 câu thường + 1 câu điểm liệt), đếm ngược thời gian, tự động nộp bài khi hết giờ, chấm điểm và cảnh báo rớt điểm liệt.
- **Lịch sử & thống kê**: lưu toàn bộ lịch sử các lượt thi thử, thống kê độ chính xác theo từng chủ đề, biểu đồ tiến độ.
- **Thư viện biển báo**: tra cứu nhanh theo nhóm (cấm / nguy hiểm / hiệu lệnh / chỉ dẫn / phụ), tìm kiếm theo tên hoặc mã biển.
- **Xuất kết quả**: xuất bài ôn tập / kết quả thi thử ra file **Word (.docx)**, **PDF** và **CSV**, định dạng tiếng Việt có dấu, không lỗi font.
- **Cá nhân hóa giao diện**: chế độ sáng / tối / theo hệ thống, tùy chỉnh cỡ chữ, thời gian làm bài thi thử — tất cả được ghi nhớ qua `localStorage`.
- **Trải nghiệm mượt**: skeleton loading, toast thông báo, nút loading/disable khi xử lý, responsive đầy đủ cho mobile / tablet / laptop / PC.
- **Không cần server / database**: toàn bộ dữ liệu học tập (câu đã lưu, lịch sử thi, cài đặt) lưu cục bộ trên thiết bị người dùng.

## 🛠 Công nghệ sử dụng

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [react-router-dom](https://reactrouter.com/) (HashRouter — chạy tốt trên mọi static hosting, không cần cấu hình rewrite)
- [lucide-react](https://lucide.dev/) — bộ icon (không dùng emoji)
- [docx](https://www.npmjs.com/package/docx) — xuất file Word
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) — hỗ trợ PWA (manifest, service worker, cài đặt vào màn hình chính)
- Font [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro)

## 📦 Cài đặt & chạy dự án

Yêu cầu: Node.js >= 18.

```bash
# Cài đặt các gói phụ thuộc
npm install

# Chạy môi trường phát triển
npm run dev

# Build bản production (tạo thư mục dist/)
npm run build

# Xem thử bản production
npm run preview
```

Sau khi build, thư mục `dist/` có thể triển khai lên bất kỳ static hosting nào (Vercel, Netlify, GitHub Pages, Nginx...).

## 📁 Cấu trúc thư mục

```
src/
├── components/
│   ├── layout/      # Header, BottomNav, Layout khung trang
│   ├── ui/           # Button, Modal, Skeleton, ProgressRing...
│   ├── quiz/          # QuestionCard, OptionButton, Timer, ExamProgressBar
│   └── signs/         # SignCard, SignIcon (vẽ biển báo bằng SVG)
├── context/           # SettingsContext, ProgressContext, ToastContext
├── data/              # questions.js, signs.js, categories.js, examConfig.js
├── hooks/             # useLocalStorage
├── pages/             # Các trang: Home, Practice, Exam, Signs, Settings...
├── utils/             # exportCsv, exportDocx, exportPdf, shuffle, cn
├── App.jsx
└── main.jsx
```

## 📝 Ghi chú về ngân hàng câu hỏi

Bộ câu hỏi và biển báo trong ứng dụng được **biên soạn tham khảo**, bám sát cấu trúc 5 nhóm kiến thức và hình thức đề thi sát hạch lý thuyết A1 hiện hành (25 câu, có câu điểm liệt, yêu cầu đúng tối thiểu 21/25 câu). Đây là tài liệu hỗ trợ ôn luyện, không thay thế giáo trình chính thức của cơ quan sát hạch — người học nên đối chiếu thêm với tài liệu chính thức trước khi thi thật.

## 🔒 Quyền riêng tư

Ứng dụng không yêu cầu đăng nhập, không thu thập dữ liệu cá nhân, không gửi bất kỳ thông tin nào lên máy chủ. Toàn bộ tiến độ học tập được lưu bằng `localStorage` ngay trên trình duyệt của bạn.

## 📄 Giấy phép

Mã nguồn được cung cấp cho mục đích học tập, tham khảo và tùy biến tự do.
