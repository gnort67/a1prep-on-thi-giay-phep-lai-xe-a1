// Dữ liệu thư viện biển báo giao thông đường bộ Việt Nam (tóm lược, phục vụ ôn tập).
// shape: 'circle' | 'triangle' | 'square' | 'octagon'
// tone: 'prohibition' (đỏ/trắng) | 'warning' (vàng/đỏ) | 'mandatory' (xanh lam/trắng) | 'guide' (xanh lam vuông) | 'priority'

export const SIGN_GROUPS = [
  { id: 'cam', name: 'Biển báo cấm', tone: 'prohibition', shape: 'circle', desc: 'Hình tròn, viền đỏ, nền trắng — thể hiện điều bị cấm hoặc hạn chế.' },
  { id: 'nguy-hiem', name: 'Biển báo nguy hiểm', tone: 'warning', shape: 'triangle', desc: 'Hình tam giác đều, viền đỏ, nền vàng — cảnh báo nguy hiểm phía trước.' },
  { id: 'hieu-lenh', name: 'Biển hiệu lệnh', tone: 'mandatory', shape: 'circle-blue', desc: 'Hình tròn, nền xanh lam, hình vẽ trắng — báo điều bắt buộc phải chấp hành.' },
  { id: 'chi-dan', name: 'Biển chỉ dẫn', tone: 'guide', shape: 'square', desc: 'Hình vuông/chữ nhật, nền xanh lam — chỉ dẫn hướng đi, thông tin hữu ích.' },
  { id: 'phu', name: 'Biển phụ', tone: 'sub', shape: 'square-white', desc: 'Hình chữ nhật, nền trắng — bổ sung, thuyết minh cho biển chính.' }
]

export const SIGNS = [
  { id: 'p101', group: 'cam', code: 'P.101', name: 'Đường cấm', desc: 'Cấm tất cả các loại xe cơ giới và thô sơ đi vào đoạn đường đặt biển, trừ xe được ưu tiên theo quy định.' },
  { id: 'p102', group: 'cam', code: 'P.102', name: 'Cấm đi ngược chiều', desc: 'Cấm mọi loại xe đi vào theo chiều đặt biển, trừ trường hợp có quy định riêng.' },
  { id: 'p103a', group: 'cam', code: 'P.103a', name: 'Cấm xe ô tô', desc: 'Cấm các loại xe ô tô đi vào, trừ xe máy hai bánh và xe gắn máy.' },
  { id: 'p104', group: 'cam', code: 'P.104', name: 'Cấm xe máy', desc: 'Cấm xe mô tô hai bánh và xe gắn máy đi vào đoạn đường đặt biển.' },
  { id: 'p105', group: 'cam', code: 'P.105', name: 'Cấm xe ô tô và xe máy', desc: 'Cấm cả xe ô tô và xe mô tô, xe gắn máy đi vào đoạn đường đặt biển.' },
  { id: 'p106a', group: 'cam', code: 'P.106a', name: 'Cấm xe tải', desc: 'Cấm các loại xe tải (trừ xe được quy định riêng) đi vào đoạn đường đặt biển.' },
  { id: 'p107', group: 'cam', code: 'P.107', name: 'Cấm xe khách', desc: 'Cấm xe chở khách đi vào đoạn đường đặt biển.' },
  { id: 'p112', group: 'cam', code: 'P.112', name: 'Cấm người đi bộ', desc: 'Cấm người đi bộ đi vào đoạn đường đặt biển.' },
  { id: 'p115', group: 'cam', code: 'P.115', name: 'Hạn chế tải trọng toàn bộ xe', desc: 'Cấm các xe (kể cả hàng hóa) có tổng trọng lượng vượt quá trị số ghi trên biển.' },
  { id: 'p117', group: 'cam', code: 'P.117', name: 'Hạn chế chiều cao', desc: 'Cấm xe có chiều cao (kể cả hàng hóa) vượt quá trị số ghi trên biển đi qua.' },
  { id: 'p123a', group: 'cam', code: 'P.123a', name: 'Cấm rẽ trái', desc: 'Cấm các loại xe rẽ trái ở vị trí đặt biển (trừ trường hợp có báo hiệu phụ cho phép).' },
  { id: 'p123b', group: 'cam', code: 'P.123b', name: 'Cấm rẽ phải', desc: 'Cấm các loại xe rẽ phải ở vị trí đặt biển.' },
  { id: 'p124a', group: 'cam', code: 'P.124a', name: 'Cấm quay đầu xe', desc: 'Cấm các loại xe quay đầu (theo kiểu chữ U) ở vị trí đặt biển.' },
  { id: 'p125', group: 'cam', code: 'P.125', name: 'Cấm vượt', desc: 'Cấm các loại xe vượt nhau trên đoạn đường đặt biển, trừ xe ưu tiên.' },
  { id: 'p127', group: 'cam', code: 'P.127', name: 'Tốc độ tối đa cho phép', desc: 'Quy định tốc độ tối đa mà các xe (trừ xe ưu tiên) không được vượt quá khi đi trên đoạn đường đặt biển.' },
  { id: 'p130', group: 'cam', code: 'P.130', name: 'Cấm dừng xe và đỗ xe', desc: 'Cấm các loại xe dừng và đỗ ở phía đường có đặt biển, trừ xe ưu tiên đang làm nhiệm vụ.' },
  { id: 'p131a', group: 'cam', code: 'P.131a', name: 'Cấm đỗ xe', desc: 'Cấm các loại xe đỗ ở phía đường có đặt biển (vẫn được dừng trong thời gian ngắn).' },
  { id: 'p124e', group: 'cam', code: 'P.124e', name: 'Cấm ô tô quay đầu xe', desc: 'Cấm các loại xe ô tô quay đầu xe (được rẽ trái) ở vị trí đặt biển.' },

  { id: 'w201a', group: 'nguy-hiem', code: 'W.201a', name: 'Chỗ ngoặt nguy hiểm vòng bên trái', desc: 'Báo trước sắp đến một chỗ ngoặt nguy hiểm, vòng bên trái, cần giảm tốc độ.' },
  { id: 'w201b', group: 'nguy-hiem', code: 'W.201b', name: 'Chỗ ngoặt nguy hiểm vòng bên phải', desc: 'Báo trước sắp đến một chỗ ngoặt nguy hiểm, vòng bên phải, cần giảm tốc độ.' },
  { id: 'w202a', group: 'nguy-hiem', code: 'W.202a', name: 'Nhiều chỗ ngoặt nguy hiểm liên tiếp', desc: 'Báo trước sắp đến hai hoặc nhiều chỗ ngoặt nguy hiểm liên tiếp, ngoặt đầu tiên bên trái.' },
  { id: 'w203b', group: 'nguy-hiem', code: 'W.203b', name: 'Đường bị thu hẹp cả hai bên', desc: 'Báo trước đoạn đường sắp bị thu hẹp cả hai bên, cần giảm tốc độ, chú ý quan sát.' },
  { id: 'w205a', group: 'nguy-hiem', code: 'W.205a', name: 'Đường giao nhau (ngã tư)', desc: 'Báo trước sắp đến nơi đường giao nhau cùng mức dạng ngã tư.' },
  { id: 'w205d', group: 'nguy-hiem', code: 'W.205d', name: 'Đường giao nhau dạng chữ T', desc: 'Báo trước sắp đến nơi đường giao nhau cùng mức dạng chữ T.' },
  { id: 'w207a', group: 'nguy-hiem', code: 'W.207a', name: 'Giao nhau với đường ưu tiên', desc: 'Báo trước sắp đến nơi giao nhau với đường ưu tiên, xe trên đường không ưu tiên phải nhường đường.' },
  { id: 'w208', group: 'nguy-hiem', code: 'W.208', name: 'Giao nhau với đường không ưu tiên', desc: 'Báo trước nơi giao nhau mà xe đi trên đường đang đi là đường ưu tiên.' },
  { id: 'w209', group: 'nguy-hiem', code: 'W.209', name: 'Giao nhau có tín hiệu đèn', desc: 'Báo trước nơi giao nhau có lắp đặt tín hiệu đèn giao thông, cần chuẩn bị quan sát và tuân thủ.' },
  { id: 'w210', group: 'nguy-hiem', code: 'W.210', name: 'Giao nhau với đường sắt có rào chắn', desc: 'Báo trước phía trước có đường sắt giao cắt với đường bộ, có rào chắn hoặc cần chắn.' },
  { id: 'w211a', group: 'nguy-hiem', code: 'W.211a', name: 'Giao nhau với đường sắt không có rào chắn', desc: 'Báo trước phía trước có đường sắt giao cắt cùng mức, không có rào chắn, cần đặc biệt chú ý.' },
  { id: 'w224', group: 'nguy-hiem', code: 'W.224', name: 'Đường người đi bộ cắt ngang', desc: 'Báo trước phía trước có đoạn đường dành cho người đi bộ cắt ngang qua đường.' },
  { id: 'w225', group: 'nguy-hiem', code: 'W.225', name: 'Trẻ em', desc: 'Báo trước gần khu vực thường có trẻ em qua lại đột ngột (gần trường học, khu vui chơi).' },
  { id: 'w227', group: 'nguy-hiem', code: 'W.227', name: 'Công trường', desc: 'Báo trước phía trước có công trường đang thi công trên đường.' },
  { id: 'w233', group: 'nguy-hiem', code: 'W.233', name: 'Nguy hiểm khác', desc: 'Báo trước các nguy hiểm khác trên đường chưa được quy định biển báo cụ thể, kèm biển phụ thuyết minh.' },
  { id: 'w239', group: 'nguy-hiem', code: 'W.239', name: 'Đường trơn trượt', desc: 'Báo trước đoạn đường phía trước dễ trơn trượt, đặc biệt khi trời mưa, cần giảm tốc độ.' },

  { id: 'r301c', group: 'hieu-lenh', code: 'R.301c', name: 'Hướng đi phải theo', desc: 'Báo hiệu các hướng đi mà xe bắt buộc phải theo tại nơi đặt biển.' },
  { id: 'r302a', group: 'hieu-lenh', code: 'R.302a', name: 'Hướng vòng chướng ngại vật (vòng sang phải)', desc: 'Báo hiệu xe phải đi vòng sang bên phải để tránh chướng ngại vật.' },
  { id: 'r303', group: 'hieu-lenh', code: 'R.303', name: 'Nơi giao nhau chạy theo vòng xuyến', desc: 'Báo hiệu nơi giao nhau, xe phải chạy vòng theo đảo an toàn theo chiều mũi tên.' },
  { id: 'r304', group: 'hieu-lenh', code: 'R.304', name: 'Đường dành cho xe thô sơ', desc: 'Báo hiệu đoạn đường dành riêng cho xe thô sơ (kể cả xe đạp) và người đi bộ.' },
  { id: 'r305', group: 'hieu-lenh', code: 'R.305', name: 'Đường dành cho người đi bộ', desc: 'Báo hiệu đoạn đường dành riêng cho người đi bộ.' },
  { id: 'r306', group: 'hieu-lenh', code: 'R.306', name: 'Tốc độ tối thiểu cho phép', desc: 'Báo hiệu tốc độ tối thiểu mà các xe phải chạy khi đi trên đoạn đường đặt biển.' },
  { id: 'r407a', group: 'hieu-lenh', code: 'R.407a', name: 'Đường một chiều', desc: 'Báo hiệu đoạn đường phía trước chỉ được đi theo một chiều nhất định.' },

  { id: 'i408', group: 'chi-dan', code: 'I.408', name: 'Nơi đỗ xe', desc: 'Chỉ dẫn vị trí được phép đỗ xe theo quy định.' },
  { id: 'i409', group: 'chi-dan', code: 'I.409', name: 'Chỗ quay xe', desc: 'Chỉ dẫn vị trí được phép quay đầu xe an toàn.' },
  { id: 'i414', group: 'chi-dan', code: 'I.414', name: 'Chỉ hướng đường', desc: 'Chỉ dẫn hướng đi đến các địa danh, tuyến đường phía trước.' },
  { id: 'i423a', group: 'chi-dan', code: 'I.423a', name: 'Đường người đi bộ sang ngang', desc: 'Chỉ dẫn vị trí dành cho người đi bộ sang ngang đường, xe phải nhường đường.' },
  { id: 'i434', group: 'chi-dan', code: 'I.434', name: 'Bến xe buýt', desc: 'Chỉ dẫn vị trí điểm dừng, đỗ dành cho xe buýt đón trả khách.' },
  { id: 'i443', group: 'chi-dan', code: 'I.443', name: 'Đường cao tốc', desc: 'Chỉ dẫn bắt đầu đoạn đường cao tốc; xe mô tô, xe gắn máy không được phép đi vào.' },
  { id: 'i446', group: 'chi-dan', code: 'I.446', name: 'Bệnh viện', desc: 'Chỉ dẫn hướng đến bệnh viện hoặc cơ sở y tế gần nhất.' },

  { id: 's501', group: 'phu', code: 'S.501', name: 'Phạm vi tác dụng của biển', desc: 'Biển phụ thuyết minh chiều dài đoạn đường chịu ảnh hưởng của biển chính phía trước.' },
  { id: 's502', group: 'phu', code: 'S.502', name: 'Khoảng cách đến đối tượng báo hiệu', desc: 'Biển phụ thuyết minh khoảng cách thực tế từ vị trí đặt biển đến đối tượng báo hiệu.' },
  { id: 's509a', group: 'phu', code: 'S.509a', name: 'Chiều cao an toàn', desc: 'Biển phụ thuyết minh chiều cao tĩnh không thực tế của công trình phía trên đường.' }
]
