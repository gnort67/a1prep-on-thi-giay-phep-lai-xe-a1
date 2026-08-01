export const CATEGORIES = [
  {
    id: 'quy-tac',
    name: 'Quy tắc giao thông',
    short: 'Quy tắc chung',
    description: 'Khái niệm và quy tắc tham gia giao thông đường bộ.',
    icon: 'ScrollText',
    color: 'blue'
  },
  {
    id: 'van-hoa',
    name: 'Văn hóa & đạo đức',
    short: 'Văn hóa giao thông',
    description: 'Văn hóa giao thông và đạo đức người lái xe.',
    icon: 'HeartHandshake',
    color: 'rose'
  },
  {
    id: 'ky-thuat',
    name: 'Kỹ thuật lái xe',
    short: 'Kỹ thuật lái xe',
    description: 'Cấu tạo, sửa chữa và kỹ thuật điều khiển xe mô tô, xe gắn máy.',
    icon: 'Wrench',
    color: 'emerald'
  },
  {
    id: 'bien-bao',
    name: 'Biển báo hiệu',
    short: 'Biển báo',
    description: 'Hệ thống biển báo, vạch kẻ đường và hiệu lệnh giao thông.',
    icon: 'Signpost',
    color: 'indigo'
  },
  {
    id: 'sa-hinh',
    name: 'Tình huống mất ATGT',
    short: 'Sa hình & tình huống',
    description: 'Giải thế sa hình và kỹ năng xử lý tình huống mất an toàn giao thông nghiêm trọng.',
    icon: 'TriangleAlert',
    color: 'amber'
  }
]

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]))
