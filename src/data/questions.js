// Ngân hàng câu hỏi ôn thi lý thuyết A1 (nội dung biên soạn tham khảo,
// bám sát cấu trúc 5 nhóm kiến thức theo quy định hiện hành).
// critical = true: câu hỏi thuộc nhóm "điểm liệt" (trả lời sai là không đạt).

let uid = 0
const q = (cat, question, options, answer, critical, note) => ({
  id: `q${++uid}`,
  cat,
  question,
  options,
  answer,
  critical: !!critical,
  note
})

export const QUESTIONS = [
  // ===== NHÓM 1: QUY TẮC GIAO THÔNG ĐƯỜNG BỘ =====
  q('quy-tac', 'Người điều khiển xe mô tô, xe gắn máy khi tham gia giao thông có bắt buộc đội mũ bảo hiểm cài quai đúng quy cách không?', [
    'Chỉ bắt buộc khi đi trên quốc lộ',
    'Bắt buộc ở mọi tuyến đường, mọi lúc điều khiển xe',
    'Chỉ bắt buộc với người ngồi sau',
    'Không bắt buộc nếu đi quãng đường ngắn'
  ], 1, false, 'Đội mũ bảo hiểm đạt chuẩn và cài quai đúng cách là quy định bắt buộc với cả người lái và người ngồi trên xe mô tô, xe gắn máy, xe đạp điện.'),
  q('quy-tac', 'Khi đến gần đường giao nhau không có tín hiệu đèn, biển báo hay người điều khiển giao thông, thứ tự ưu tiên nào sau đây là đúng?', [
    'Xe nào đến trước đi trước; xe nào đến sau nhường xe đến trước',
    'Xe to nhường xe nhỏ',
    'Xe bên trái luôn được đi trước',
    'Xe đi nhanh hơn được ưu tiên'
  ], 0, false, 'Tại nơi giao nhau không có biển báo hiệu, xe đến trước được đi trước; nếu đến cùng lúc thì nhường đường theo hướng từ bên phải.'),
  q('quy-tac', 'Người lái xe mô tô được phép chở tối đa bao nhiêu người, không kể trẻ em dưới 7 tuổi (trừ trường hợp đặc biệt được phép)?', [
    'Không được chở thêm người nào',
    '01 người',
    '02 người',
    '03 người'
  ], 1, false, 'Xe mô tô hai bánh chỉ được chở tối đa 01 người ngồi sau, trừ các trường hợp chở người bệnh đi cấp cứu, trẻ em dưới 14 tuổi, áp giải người vi phạm.'),
  q('quy-tac', 'Khi muốn chuyển hướng, người điều khiển xe phải làm gì?', [
    'Giảm tốc độ và có tín hiệu báo hướng rẽ',
    'Bấm còi thật to để cảnh báo',
    'Chuyển hướng ngay khi thấy an toàn cho bản thân, không cần báo hiệu',
    'Chỉ cần quan sát gương chiếu hậu'
  ], 0, false, 'Trước khi chuyển hướng, người lái phải giảm tốc độ và có tín hiệu báo hướng rẽ (xi-nhan) để các phương tiện khác nhận biết.'),
  q('quy-tac', 'Trong khu vực đông dân cư, tốc độ tối đa cho xe gắn máy (dưới 50cm3) thường được quy định là bao nhiêu?', [
    '30 km/h',
    '40 km/h',
    '50 km/h',
    '60 km/h'
  ], 2, false, 'Trong khu vực đông dân cư, tốc độ tối đa cho phép với xe gắn máy phổ biến là 50 km/h theo quy chuẩn hiện hành, trừ khi có biển báo khác.'),
  q('quy-tac', 'Khi tránh xe đi ngược chiều tại nơi đường hẹp, xe nào phải nhường đường?', [
    'Xe xuống dốc phải nhường đường cho xe lên dốc',
    'Xe lên dốc phải nhường đường cho xe xuống dốc',
    'Xe nào đến trước được đi trước',
    'Xe nhỏ luôn phải nhường xe lớn'
  ], 0, false, 'Trên đường hẹp, dốc, xe xuống dốc phải nhường đường cho xe đang lên dốc vì xe lên dốc khó dừng và khởi động lại hơn.'),
  q('quy-tac', 'Khoảng cách an toàn tối thiểu giữa hai xe khi chạy trên cùng một làn đường dùng để làm gì?', [
    'Chỉ để trang trí đội hình đoàn xe',
    'Đảm bảo đủ thời gian, không gian xử lý khi xe trước phanh gấp',
    'Không có ý nghĩa gì đặc biệt',
    'Chỉ áp dụng cho ô tô, không áp dụng cho xe máy'
  ], 1, false, 'Giữ khoảng cách an toàn giúp người lái đủ thời gian phản ứng và phanh xe an toàn khi xe phía trước giảm tốc hoặc dừng đột ngột.'),
  q('quy-tac', 'Khi gặp xe ưu tiên (cứu hỏa, cứu thương, công an) đang phát tín hiệu, người lái xe phải làm gì?', [
    'Tăng tốc vượt lên trước cho nhanh',
    'Giảm tốc độ, tránh hoặc dừng lại sát lề bên phải để nhường đường',
    'Đi tiếp bình thường vì không liên quan',
    'Dừng lại giữa làn đường'
  ], 1, false, 'Người tham gia giao thông phải nhanh chóng giảm tốc độ, tránh hoặc dừng lại sát lề đường bên phải để nhường đường cho xe được quyền ưu tiên.'),
  q('quy-tac', 'Người điều khiển xe mô tô được quay đầu xe ở nơi nào sau đây?', [
    'Trên cầu, gầm cầu vượt',
    'Nơi đường bộ giao nhau cùng mức với đường sắt',
    'Nơi có đủ tầm nhìn, không bị che khuất và không có biển cấm quay đầu',
    'Trên đường cao tốc bất kỳ vị trí nào'
  ], 2, false, 'Chỉ được quay đầu xe ở nơi tầm nhìn thông thoáng, không bị che khuất, không có biển báo cấm quay đầu và không thuộc các vị trí nguy hiểm bị cấm.'),
  q('quy-tac', 'Khi điều khiển xe trên đường vòng, khuất tầm nhìn, người lái nên xử lý như thế nào?', [
    'Tăng tốc để nhanh qua khúc cua',
    'Bấm còi liên tục và vượt ẩu',
    'Giảm tốc độ, đi sát về bên phải phần đường, chú ý quan sát',
    'Đi vào giữa đường để dễ quan sát cả hai bên'
  ], 2, false, 'Ở đoạn đường vòng, khuất tầm nhìn cần giảm tốc độ, đi đúng phần đường bên phải và tăng cường quan sát để xử lý kịp thời tình huống bất ngờ.'),
  q('quy-tac', 'Người ngồi trên xe mô tô, xe gắn máy khi tham gia giao thông không được làm việc gì sau đây?', [
    'Ngồi ổn định trên yên xe',
    'Sử dụng ô (dù), điện thoại di động, thiết bị nghe nhạc trong khi lái xe',
    'Đội mũ bảo hiểm',
    'Quan sát gương chiếu hậu'
  ], 1, false, 'Người lái xe mô tô, xe máy không được sử dụng ô, điện thoại di động cầm tay, thiết bị âm thanh (trừ thiết bị trợ thính) khi đang điều khiển xe vì gây mất tập trung, nguy hiểm.'),
  q('quy-tac', 'Khi vượt xe khác, người lái xe phải thực hiện thế nào cho đúng quy tắc?', [
    'Vượt bên phải ở bất kỳ đoạn đường nào',
    'Có tín hiệu báo trước, chỉ vượt khi bảo đảm an toàn và vượt về bên trái (trừ trường hợp được vượt phải)',
    'Bấm còi rồi vượt ngay lập tức',
    'Không cần báo hiệu, chỉ cần tăng tốc'
  ], 1, false, 'Xe muốn vượt phải có tín hiệu báo trước, chỉ được vượt khi không có chướng ngại vật, xe chạy ngược chiều và bảo đảm an toàn; vượt về bên trái trừ các trường hợp được phép vượt phải.'),
  q('quy-tac', 'Tại nơi có vạch kẻ đường dành cho người đi bộ, người lái xe phải làm gì?', [
    'Tăng tốc để nhường chỗ nhanh',
    'Giảm tốc độ và nhường đường cho người đi bộ, xe lăn của người khuyết tật đang qua đường',
    'Bấm còi để người đi bộ tránh',
    'Chỉ nhường đường nếu là ô tô, xe máy không cần'
  ], 1, false, 'Tại nơi có vạch kẻ dành cho người đi bộ, mọi phương tiện phải giảm tốc độ, nhường đường cho người đi bộ và người khuyết tật.'),
  q('quy-tac', 'Người điều khiển xe mô tô hai bánh có được dàn hàng ngang từ 2 xe trở lên khi đi trên đường không?', [
    'Được phép nếu đường rộng',
    'Không được dàn hàng ngang từ 2 xe trở lên (trừ đường có nhiều làn đường phù hợp)',
    'Được phép vào ban đêm',
    'Chỉ cấm trên đường cao tốc'
  ], 1, false, 'Người điều khiển xe mô tô, xe gắn máy không được dàn hàng ngang từ 2 xe trở lên, gây cản trở và mất an toàn cho các phương tiện khác.'),
  q('quy-tac', 'Khi đi qua nơi đường bộ giao nhau với đường sắt không có rào chắn, người lái xe phải làm gì?', [
    'Tăng tốc vượt qua nhanh trước khi tàu đến',
    'Quan sát cả hai phía, nếu thấy tàu hỏa đang đến gần thì dừng lại cách đường ray một khoảng an toàn',
    'Đi bình thường không cần chú ý',
    'Chỉ cần nghe còi tàu là đủ, không cần quan sát'
  ], 1, false, 'Nơi giao cắt đường sắt không có rào chắn tiềm ẩn nguy hiểm cao; phải quan sát kỹ, nhường đường cho phương tiện đường sắt và dừng lại an toàn nếu tàu đang đến.'),
  q('quy-tac', 'Xe mô tô đang đi trên đường ưu tiên gặp xe khác đi từ đường không ưu tiên ra, ai được đi trước?', [
    'Xe trên đường không ưu tiên được đi trước',
    'Xe trên đường ưu tiên được đi trước',
    'Cả hai xe cùng dừng lại chờ',
    'Xe nào bấm còi trước được đi trước'
  ], 1, false, 'Tại nơi giao nhau giữa đường ưu tiên và đường không ưu tiên, xe đi trên đường ưu tiên hoặc đường chính được đi trước.'),
  q('quy-tac', 'Người say rượu, bia có nồng độ cồn trong máu hoặc hơi thở vượt mức 0 có được phép điều khiển xe mô tô không?', [
    'Được phép nếu đi chậm',
    'Tuyệt đối không được điều khiển xe khi trong máu hoặc hơi thở có nồng độ cồn',
    'Chỉ cấm khi nồng độ cồn vượt mức rất cao',
    'Được phép nếu đi quãng đường ngắn, quen đường'
  ], 1, true, 'Pháp luật hiện hành quy định đã điều khiển phương tiện giao thông thì nồng độ cồn trong máu và hơi thở phải bằng 0. Đây là hành vi tuyệt đối cấm vì mức độ nguy hiểm nghiêm trọng.'),
  q('quy-tac', 'Trên đường có nhiều làn đường cho xe đi cùng chiều được phân biệt bằng vạch kẻ, người lái xe phải đi như thế nào?', [
    'Đi vào bất kỳ làn nào tùy thích, đổi làn liên tục không cần tín hiệu',
    'Cho xe đi trong một làn phù hợp và chỉ chuyển làn ở nơi cho phép, có tín hiệu báo trước',
    'Luôn đi ở làn ngoài cùng bên trái',
    'Đi đè lên vạch phân làn cho dễ quan sát'
  ], 1, false, 'Người lái xe phải đi đúng làn đường phù hợp với tốc độ, loại xe; khi chuyển làn phải có tín hiệu báo trước và bảo đảm an toàn.'),
  q('quy-tac', 'Người điều khiển xe mô tô khi đến nơi giao nhau có báo hiệu đi theo vòng xuyến phải nhường đường như thế nào?', [
    'Nhường đường cho xe đi từ bên trái',
    'Nhường đường cho xe đi từ bên phải',
    'Không phải nhường ai, cứ đi thẳng',
    'Chỉ nhường xe ô tô, không nhường xe máy'
  ], 1, false, 'Tại nơi giao nhau có vòng xuyến, nếu không có biển báo khác, người lái xe phải nhường đường cho xe đi đến từ bên phải.'),
  q('quy-tac', 'Khi điều khiển xe mô tô trong điều kiện sương mù, tầm nhìn hạn chế, người lái nên làm gì?', [
    'Đi sát xe phía trước để bám đường',
    'Bật đèn chiếu sáng phù hợp, giảm tốc độ và giữ khoảng cách an toàn lớn hơn bình thường',
    'Tắt hết đèn để tránh chói mắt xe khác',
    'Giữ nguyên tốc độ như bình thường'
  ], 1, false, 'Trong điều kiện thời tiết xấu, cần bật đèn phù hợp, giảm tốc độ, tăng khoảng cách an toàn để có đủ thời gian xử lý tình huống.'),
  q('quy-tac', 'Người điều khiển xe mô tô có được sử dụng xe để kéo, đẩy xe khác hoặc vật kéo lê trên đường không?', [
    'Được phép nếu đường vắng',
    'Không được phép, trừ trường hợp cứu hộ, cứu nạn',
    'Được phép nếu tốc độ chậm',
    'Được phép vào ban đêm'
  ], 1, false, 'Xe mô tô, xe gắn máy không được sử dụng để kéo, đẩy xe khác, vật khác trên đường (trừ trường hợp xe làm nhiệm vụ cứu hộ, cứu nạn), do dễ gây mất kiểm soát, tai nạn.'),
  q('quy-tac', 'Người lái xe mô tô phải giảm tốc độ khi gặp trường hợp nào sau đây?', [
    'Đường thẳng, vắng xe, tầm nhìn tốt',
    'Đi qua nơi đường giao nhau, đông người, trường học, khúc cua khuất tầm nhìn',
    'Đường cao tốc thông thoáng',
    'Chỉ khi có công an giao thông đứng gần'
  ], 1, false, 'Người lái phải chủ động giảm tốc độ khi qua nơi đường giao nhau, khu vực đông người, trường học, khúc cua khuất tầm nhìn và các nơi tiềm ẩn nguy cơ mất an toàn.'),
  q('quy-tac', 'Trẻ em dưới 7 tuổi có được ngồi trên xe mô tô do người lớn điều khiển không?', [
    'Không được phép trong mọi trường hợp',
    'Được phép nếu có người lớn khác ngồi giữa bế trẻ',
    'Được phép và không tính vào số người được chở tối đa',
    'Chỉ được phép vào ban đêm'
  ], 2, false, 'Trẻ em dưới 7 tuổi được chở trên xe mô tô, xe gắn máy và không tính vào số người được chở theo quy định, nhưng người lớn vẫn phải bảo đảm an toàn cho trẻ.'),
  q('quy-tac', 'Người điều khiển xe mô tô có được đi vào đường cao tốc không?', [
    'Được phép nếu đường vắng',
    'Không được đi vào đường cao tốc, trừ người, phương tiện làm nhiệm vụ được phép',
    'Được phép nếu đi vào làn trong cùng',
    'Được phép nếu tốc độ tối thiểu 60 km/h'
  ], 1, false, 'Xe mô tô, xe gắn máy không được phép đi vào đường cao tốc vì tốc độ thiết kế cao và nguy cơ mất an toàn rất lớn cho loại phương tiện này.'),
  q('quy-tac', 'Khi xe hỏng phải dừng, đỗ trên đường, người lái cần làm gì để cảnh báo?', [
    'Không cần làm gì, để nguyên vị trí',
    'Đặt biển báo hoặc bật đèn cảnh báo, đưa xe vào sát lề đường nếu có thể',
    'Đứng chắn giữa đường vẫy tay',
    'Bỏ xe lại và rời đi ngay'
  ], 1, false, 'Khi xe gặp sự cố, cần nhanh chóng đưa xe ra khỏi phần đường xe chạy, đặt biển báo hoặc bật đèn cảnh báo để các phương tiện khác nhận biết, tránh va chạm.'),
  q('quy-tac', 'Người điều khiển xe mô tô chuyển làn đường ở nơi có vạch liền thì được phép không?', [
    'Được phép nếu quan sát thấy an toàn',
    'Không được phép chuyển làn qua vạch kẻ liền',
    'Được phép nếu đi chậm',
    'Được phép vào giờ thấp điểm'
  ], 1, false, 'Vạch kẻ liền phân chia làn đường thể hiện không được chuyển làn, đè hoặc lấn qua vạch, chỉ được chuyển làn ở đoạn có vạch đứt nét cho phép.'),
  q('quy-tac', 'Tại nơi đường giao nhau có báo hiệu đèn tín hiệu, khi đèn vàng bật sáng người lái xe phải làm gì?', [
    'Tăng tốc để vượt qua nhanh',
    'Phải dừng lại trước vạch dừng, trừ trường hợp đã đi quá vạch dừng thì được đi tiếp',
    'Đi bình thường như đèn xanh',
    'Dừng lại giữa nơi giao nhau'
  ], 1, false, 'Tín hiệu vàng báo hiệu sự thay đổi, người điều khiển phải dừng trước vạch dừng; nếu đã tiến sát hoặc vượt qua vạch thì được đi tiếp để tránh dừng đột ngột gây nguy hiểm.'),

  // ===== NHÓM 2: VĂN HÓA GIAO THÔNG, ĐẠO ĐỨC NGƯỜI LÁI XE =====
  q('van-hoa', 'Văn hóa giao thông thể hiện rõ nhất qua hành vi nào sau đây?', [
    'Phóng nhanh, vượt ẩu để tiết kiệm thời gian',
    'Tự giác chấp hành pháp luật, nhường nhịn và giúp đỡ người khác khi tham gia giao thông',
    'Bấm còi inh ỏi khi tắc đường',
    'Tranh giành đường với người đi bộ'
  ], 1, false, 'Văn hóa giao thông thể hiện qua ý thức tự giác chấp hành pháp luật, ứng xử văn minh, nhường nhịn, giúp đỡ người già, trẻ em, người khuyết tật khi tham gia giao thông.'),
  q('van-hoa', 'Khi xảy ra va chạm giao thông nhẹ, người lái xe có đạo đức nên xử sự như thế nào?', [
    'Bỏ đi ngay để tránh phiền phức',
    'Bình tĩnh, giữ nguyên hiện trường (nếu cần), hỏi thăm và phối hợp giải quyết trên tinh thần thượng tôn pháp luật',
    'Lớn tiếng, dùng bạo lực để giải quyết',
    'Đổ lỗi hoàn toàn cho người khác trước khi tìm hiểu'
  ], 1, false, 'Người lái xe có đạo đức cần bình tĩnh, thể hiện trách nhiệm, hỗ trợ người bị nạn (nếu có) và giải quyết va chạm trên tinh thần văn minh, đúng pháp luật.'),
  q('van-hoa', 'Gặp người đi bộ cao tuổi, trẻ em qua đường không đúng nơi quy định, người lái xe nên làm gì?', [
    'Bấm còi thúc giục, tăng tốc đi qua trước',
    'Chủ động giảm tốc độ, quan sát và nhường đường bảo đảm an toàn cho họ',
    'Phớt lờ vì họ đi sai',
    'Dừng xe quát mắng người đi bộ'
  ], 1, false, 'Dù người đi bộ có thể đi chưa đúng nơi quy định, người lái xe có văn hóa vẫn cần chủ động nhường đường, bảo đảm an toàn cho người yếu thế.'),
  q('van-hoa', 'Hành vi nào sau đây thể hiện sự thiếu văn hóa và vi phạm đạo đức người lái xe?', [
    'Nhường đường cho xe cứu thương',
    'Bật đèn xi-nhan khi chuyển hướng',
    'Lạng lách, đánh võng, gây rối trật tự công cộng',
    'Đội mũ bảo hiểm khi đi xe máy'
  ], 2, false, 'Lạng lách, đánh võng, đua xe trái phép là hành vi vi phạm pháp luật nghiêm trọng, thể hiện sự thiếu ý thức và đạo đức của người lái xe.'),
  q('van-hoa', 'Khi phát hiện xe khác gặp sự cố, hỏng hóc giữa đường, người lái xe có văn hóa nên làm gì nếu điều kiện cho phép?', [
    'Bỏ qua vì không phải trách nhiệm của mình',
    'Dừng lại hỗ trợ hoặc báo cho lực lượng chức năng nếu cần thiết',
    'Tranh thủ vượt lên nhanh trước khi bị ùn tắc',
    'Chụp ảnh đăng mạng xã hội rồi đi tiếp'
  ], 1, false, 'Tinh thần tương trợ, giúp đỡ người gặp khó khăn khi tham gia giao thông là biểu hiện của văn hóa giao thông và đạo đức người lái xe.'),
  q('van-hoa', 'Người lái xe có trách nhiệm với cộng đồng nên ứng xử ra sao khi bị xử phạt vi phạm giao thông?', [
    'Cãi lại, chống đối lực lượng chức năng',
    'Chấp hành nghiêm việc kiểm tra, xử lý và rút kinh nghiệm để không tái phạm',
    'Bỏ chạy để tránh bị phạt',
    'Hối lộ để không bị lập biên bản'
  ], 1, false, 'Chấp hành hiệu lệnh, quyết định xử lý của lực lượng chức năng và tự giác sửa đổi hành vi là biểu hiện của người lái xe có trách nhiệm, thượng tôn pháp luật.'),
  q('van-hoa', 'Việc rú ga, bấm còi liên tục vào ban đêm tại khu dân cư thể hiện điều gì?', [
    'Sự văn minh khi tham gia giao thông',
    'Hành vi thiếu ý thức, gây ảnh hưởng đến người xung quanh, vi phạm quy tắc giao thông',
    'Là quy định bắt buộc cần thực hiện',
    'Giúp cảnh báo an toàn hiệu quả nhất'
  ], 1, false, 'Rú ga, bấm còi to, sử dụng còi hơi trong khu dân cư, giờ nghỉ ngơi là hành vi gây ảnh hưởng xấu đến cộng đồng và bị nghiêm cấm.'),
  q('van-hoa', 'Đạo đức người lái xe được thể hiện quan trọng nhất trong tình huống nào?', [
    'Khi có lực lượng chức năng giám sát',
    'Trong mọi tình huống, kể cả khi không có ai giám sát, luôn đặt an toàn của mình và người khác lên hàng đầu',
    'Chỉ khi lái xe chở khách',
    'Chỉ khi tham gia thi lấy giấy phép lái xe'
  ], 1, false, 'Đạo đức người lái xe là sự tự giác chấp hành quy tắc an toàn giao thông một cách nhất quán, không phụ thuộc vào việc có bị giám sát hay không.'),

  // ===== NHÓM 3: KỸ THUẬT LÁI XE =====
  q('ky-thuat', 'Trước khi khởi hành, người lái xe mô tô nên kiểm tra những gì?', [
    'Không cần kiểm tra gì, cứ khởi động máy rồi đi',
    'Phanh, lốp, đèn, còi, gương chiếu hậu và nhiên liệu',
    'Chỉ cần kiểm tra còi xe',
    'Chỉ cần kiểm tra màu sơn xe'
  ], 1, false, 'Kiểm tra hệ thống phanh, lốp, đèn chiếu sáng, còi, gương chiếu hậu và nhiên liệu trước khi khởi hành giúp bảo đảm an toàn trong suốt hành trình.'),
  q('ky-thuat', 'Khi phanh xe mô tô trong điều kiện đường trơn trượt, người lái nên làm gì để tránh trượt bánh?', [
    'Bóp phanh trước thật mạnh và đột ngột',
    'Phanh nhẹ nhàng, kết hợp cả phanh trước và sau, giảm tốc độ từ từ',
    'Chỉ sử dụng phanh sau, bóp gấp',
    'Không phanh mà chỉ về số thấp đột ngột'
  ], 1, false, 'Trên đường trơn trượt, cần phanh nhẹ nhàng, phối hợp cả phanh trước và sau một cách hợp lý để tránh bó cứng bánh gây trượt ngã.'),
  q('ky-thuat', 'Áp suất lốp xe không đúng tiêu chuẩn (quá non hoặc quá căng) gây ảnh hưởng gì khi vận hành?', [
    'Không ảnh hưởng gì đến an toàn',
    'Giảm độ bám đường, tăng nguy cơ mất lái, nổ lốp, hao nhiên liệu bất thường',
    'Giúp xe chạy êm hơn',
    'Giúp tiết kiệm nhiên liệu tối đa'
  ], 1, false, 'Lốp non hơi làm giảm độ bám và dễ hư hỏng, lốp quá căng làm giảm độ êm và độ bám đường, cả hai đều tiềm ẩn nguy cơ mất an toàn.'),
  q('ky-thuat', 'Khi xe mô tô bị trượt bánh sau (rê đuôi) ở khúc cua, người lái nên xử lý thế nào?', [
    'Bóp phanh gấp cả hai phanh',
    'Giữ bình tĩnh, nhả ga từ từ, giữ thăng bằng tay lái, không phanh gấp',
    'Đánh lái ngược gấp về phía đối diện',
    'Tăng ga để thoát nhanh khỏi khúc cua'
  ], 1, false, 'Khi trượt bánh sau, cần bình tĩnh nhả ga từ từ, giữ ổn định tay lái, tránh phanh gấp hoặc đánh lái đột ngột vì có thể khiến xe đổ.'),
  q('ky-thuat', 'Hệ thống đèn chiếu sáng của xe mô tô có vai trò gì khi lái xe vào ban đêm?', [
    'Chỉ để trang trí cho xe đẹp hơn',
    'Giúp người lái quan sát đường và giúp các phương tiện khác nhận biết vị trí xe mình',
    'Không có tác dụng thực tế',
    'Chỉ cần bật khi có công an kiểm tra'
  ], 1, false, 'Đèn chiếu sáng giúp người lái quan sát rõ đường phía trước và giúp các phương tiện khác nhận diện được xe, giảm nguy cơ va chạm khi trời tối.'),
  q('ky-thuat', 'Khi xuống dốc dài, người lái xe mô tô nên sử dụng biện pháp nào để kiểm soát tốc độ an toàn?', [
    'Về số thấp kết hợp phanh hợp lý, tránh rà phanh liên tục',
    'Tắt máy, thả trôi tự do để tiết kiệm xăng',
    'Chỉ dùng phanh trước tối đa',
    'Tăng ga để xuống dốc nhanh hơn'
  ], 0, false, 'Về số thấp giúp tận dụng lực hãm của động cơ, kết hợp phanh hợp lý sẽ kiểm soát tốc độ tốt hơn và tránh làm nóng, mất tác dụng phanh khi rà phanh liên tục.'),
  q('ky-thuat', 'Vì sao không nên chở hàng hóa cồng kềnh, vượt quá quy định trên xe mô tô?', [
    'Vì làm xe mất thẩm mỹ',
    'Vì gây mất cân bằng, che khuất tầm nhìn, cản trở người khác và mất an toàn khi vận hành',
    'Vì tốn thêm nhiên liệu',
    'Không có ảnh hưởng nào đáng kể'
  ], 1, false, 'Chở hàng cồng kềnh, quá khổ, quá tải làm xe mất cân bằng, che khuất tầm nhìn của người lái và người khác, dễ gây tai nạn.'),
  q('ky-thuat', 'Khi phát hiện tiếng động lạ hoặc có dấu hiệu bất thường ở xe trong lúc đang chạy, người lái nên làm gì?', [
    'Tiếp tục chạy bình thường, kệ tiếng động',
    'Tăng tốc để về đích nhanh hơn trước khi xe hỏng',
    'Giảm tốc độ, tìm nơi an toàn để dừng xe và kiểm tra',
    'Đạp mạnh chân ga (vặn ga) để thử xe'
  ], 2, false, 'Khi có dấu hiệu bất thường, cần giảm tốc độ và tìm nơi an toàn để dừng, kiểm tra nhằm tránh sự cố nghiêm trọng hơn khi đang di chuyển.'),
  q('ky-thuat', 'Việc bảo dưỡng định kỳ xe mô tô (thay dầu, kiểm tra phanh, lốp...) có ý nghĩa gì?', [
    'Không cần thiết nếu xe còn chạy được',
    'Giúp xe vận hành ổn định, phát hiện sớm hư hỏng, bảo đảm an toàn khi tham gia giao thông',
    'Chỉ để xe trông mới hơn',
    'Chỉ cần thiết với xe cũ trên 10 năm'
  ], 1, false, 'Bảo dưỡng định kỳ giúp phát hiện sớm các hư hỏng tiềm ẩn, duy trì hiệu năng của phanh, lốp, đèn... bảo đảm an toàn khi vận hành.'),

  // ===== NHÓM 4: BIỂN BÁO HIỆU ĐƯỜNG BỘ (kèm dữ liệu biển trong signs.js) =====
  q('bien-bao', 'Biển báo có dạng hình tròn, viền đỏ, nền trắng, hình vẽ màu đen thuộc nhóm biển nào?', [
    'Biển báo cấm',
    'Biển báo nguy hiểm',
    'Biển hiệu lệnh',
    'Biển chỉ dẫn'
  ], 0, false, 'Biển báo cấm thường có dạng hình tròn, viền đỏ, nền trắng, hình vẽ màu đen đặc trưng cho điều bị cấm, thể hiện điều cấm hoặc hạn chế.'),
  q('bien-bao', 'Biển báo hình tam giác đều, viền đỏ, nền vàng, hình vẽ màu đen thuộc nhóm nào?', [
    'Biển báo cấm',
    'Biển báo nguy hiểm và cảnh báo',
    'Biển hiệu lệnh',
    'Biển phụ'
  ], 1, false, 'Biển báo nguy hiểm và cảnh báo có dạng hình tam giác đều, viền đỏ, nền vàng, dùng để báo trước tính chất nguy hiểm trên đường.'),
  q('bien-bao', 'Biển báo hình tròn, nền xanh lam, hình vẽ màu trắng thuộc nhóm biển nào?', [
    'Biển báo cấm',
    'Biển báo nguy hiểm',
    'Biển hiệu lệnh',
    'Biển chỉ dẫn'
  ], 2, false, 'Biển hiệu lệnh có dạng hình tròn, nền xanh lam, hình vẽ màu trắng, báo cho người tham gia giao thông biết điều bắt buộc phải chấp hành.'),
  q('bien-bao', 'Biển báo hình chữ nhật hoặc hình vuông, nền xanh lam, hình vẽ màu trắng thường thuộc nhóm nào?', [
    'Biển báo cấm',
    'Biển chỉ dẫn',
    'Biển báo nguy hiểm',
    'Biển hiệu lệnh'
  ], 1, false, 'Biển chỉ dẫn có dạng hình chữ nhật hoặc hình vuông, nền xanh lam, dùng để chỉ dẫn hướng đi hoặc các thông tin hữu ích cho người tham gia giao thông.'),
  q('bien-bao', 'Vạch kẻ đường màu vàng nét liền đôi có ý nghĩa gì?', [
    'Được phép vượt và đè lên vạch',
    'Phân chia hai chiều xe chạy, nghiêm cấm xe vượt qua hoặc đè lên vạch',
    'Chỉ dùng để trang trí mặt đường',
    'Cho phép dừng, đỗ xe tùy ý'
  ], 1, false, 'Vạch vàng nét liền đôi phân chia hai chiều xe chạy ngược nhau, xe không được vượt qua hoặc đè lên vạch ở cả hai phía.'),
  q('bien-bao', 'Vạch kẻ đường màu trắng nét đứt dùng để phân chia các làn xe cùng chiều có ý nghĩa gì?', [
    'Cấm tuyệt đối việc chuyển làn',
    'Cho phép xe chuyển làn khi bảo đảm an toàn',
    'Chỉ dành cho người đi bộ',
    'Là ranh giới của phần đường dành cho xe thô sơ'
  ], 1, false, 'Vạch trắng nét đứt phân chia làn cùng chiều cho phép xe được chuyển làn đường khi cần thiết và bảo đảm an toàn.'),
  q('bien-bao', 'Người điều khiển giao thông (cảnh sát giao thông) đưa hai tay giang ngang có ý nghĩa gì?', [
    'Cho phép các phương tiện ở phía trước và phía sau người điều khiển được đi thẳng, rẽ phải, rẽ trái',
    'Yêu cầu tất cả các phương tiện dừng lại',
    'Cho phép các phương tiện phía trước và phía sau đi, các phương tiện ở hai bên phải dừng lại',
    'Không có ý nghĩa gì'
  ], 2, false, 'Khi người điều khiển giao thông giang hai tay ngang, người tham gia giao thông ở phía trước và phía sau người đó phải dừng lại; người tham gia giao thông ở phía bên trái và bên phải được đi.'),
  q('bien-bao', 'Đèn tín hiệu giao thông màu đỏ có ý nghĩa gì?', [
    'Được đi nhưng phải chú ý',
    'Cấm đi, người và phương tiện phải dừng lại trước vạch dừng',
    'Chuẩn bị dừng lại',
    'Chỉ áp dụng cho ô tô'
  ], 1, false, 'Tín hiệu đèn đỏ báo hiệu cấm đi; người và phương tiện phải dừng lại trước vạch dừng, trừ trường hợp được phép rẽ theo biển báo phụ.'),
  q('bien-bao', 'Biển báo "Đường người đi bộ cắt ngang" thuộc nhóm biển báo nào và có ý nghĩa gì?', [
    'Biển hiệu lệnh, yêu cầu người đi bộ phải đi nhanh',
    'Biển báo nguy hiểm, cảnh báo phía trước có đoạn đường người đi bộ cắt ngang, cần giảm tốc độ và chú ý quan sát',
    'Biển báo cấm, cấm người đi bộ qua đường',
    'Biển chỉ dẫn nơi đỗ xe'
  ], 1, false, 'Đây là biển báo nguy hiểm, cảnh báo trước cho người lái xe biết phía trước có đoạn đường dành cho người đi bộ cắt ngang để chủ động giảm tốc độ, nhường đường.'),
  q('bien-bao', 'Biển báo hình tròn có nền trắng, viền đỏ, gạch chéo đỏ từ trên xuống thể hiện điều gì?', [
    'Biển báo "Cấm đi ngược chiều"',
    'Biển báo hết mọi lệnh cấm',
    'Biển báo tốc độ tối thiểu',
    'Biển chỉ dẫn đường một chiều'
  ], 0, false, 'Biển tròn nền đỏ có gạch trắng ngang thể hiện "Cấm đi ngược chiều" – báo hiệu đường cấm các loại xe đi vào theo chiều đặt biển.'),
  q('bien-bao', 'Biển báo có số giới hạn tốc độ (ví dụ 40) trong hình tròn viền đỏ, nền trắng có ý nghĩa gì?', [
    'Tốc độ tối thiểu phải đi là 40 km/h',
    'Tốc độ tối đa cho phép các xe đi qua đoạn đường đó là 40 km/h',
    'Chiều dài đoạn đường là 40m',
    'Số lượng làn đường là 40'
  ], 1, false, 'Biển báo hạn chế tốc độ tối đa quy định tốc độ lớn nhất mà các loại xe được phép chạy trên đoạn đường đặt biển.'),
  q('bien-bao', 'Khi gặp biển báo "Chỗ giao nhau với đường ưu tiên" người lái xe không đi trên đường ưu tiên cần làm gì?', [
    'Đi bình thường không cần chú ý ai',
    'Nhường đường cho các phương tiện đang đi trên đường ưu tiên',
    'Tăng tốc để vượt qua trước',
    'Bấm còi để xin vượt trước'
  ], 1, false, 'Xe đi từ đường không ưu tiên khi gặp biển báo chỗ giao nhau với đường ưu tiên phải quan sát, nhường đường cho các phương tiện lưu thông trên đường ưu tiên.'),
  q('bien-bao', 'Vạch kẻ đường màu vàng dạng răng cưa (mắt võng) gần nơi giao nhau có ý nghĩa gì?', [
    'Vị trí được phép dừng, đỗ xe tự do',
    'Vị trí cấm dừng xe trong phạm vi phần mặt đường có vạch để tránh ùn tắc',
    'Chỉ dùng để trang trí',
    'Vị trí dành riêng cho xe đạp'
  ], 1, false, 'Vạch mắt võng (vàng dạng lưới) cảnh báo cấm dừng xe trong khu vực có vạch để tránh gây ùn tắc tại nơi giao nhau hoặc khu vực cần lưu thông thông suốt.'),
  q('bien-bao', 'Biển báo hình vuông nền xanh, có hình chữ "P" thể hiện điều gì?', [
    'Nơi cấm đỗ xe',
    'Nơi được phép đỗ xe',
    'Bến xe buýt',
    'Trạm thu phí'
  ], 1, false, 'Biển chữ "P" trên nền xanh là biển chỉ dẫn "Nơi đỗ xe" cho phép các phương tiện dừng, đỗ theo quy định tại vị trí đó.'),
  q('bien-bao', 'Khi thấy biển báo "Cấm mô tô" (hình tròn, viền đỏ, có hình xe mô tô gạch chéo), người điều khiển xe mô tô phải làm gì?', [
    'Vẫn được đi vào nếu đường vắng',
    'Không được điều khiển xe mô tô đi vào đoạn đường có đặt biển báo này',
    'Chỉ cấm vào giờ cao điểm',
    'Chỉ cấm với xe mô tô phân khối lớn'
  ], 1, false, 'Biển báo cấm mô tô nghiêm cấm xe mô tô đi vào đoạn đường đặt biển, người lái xe phải tuân thủ tuyệt đối.'),

  // ===== NHÓM 5: SA HÌNH & XỬ LÝ TÌNH HUỐNG MẤT AN TOÀN GIAO THÔNG NGHIÊM TRỌNG (điểm liệt) =====
  q('sa-hinh', 'Bạn đang điều khiển xe mô tô, phía trước có một em nhỏ bất ngờ chạy ra đường để nhặt bóng. Bạn xử lý như thế nào để bảo đảm an toàn?', [
    'Bấm còi thật to và giữ nguyên tốc độ',
    'Giảm tốc độ hoặc dừng xe ngay, sẵn sàng xử lý tình huống, ưu tiên an toàn cho em nhỏ',
    'Tăng tốc vượt qua trước khi em nhỏ tới gần',
    'Đánh lái gấp sang làn bên cạnh mà không quan sát'
  ], 1, true, 'Trẻ em là đối tượng dễ bị tổn thương và khó lường trước hành vi; phải giảm tốc độ tối đa hoặc dừng lại ngay để bảo đảm an toàn tuyệt đối, tránh gây tai nạn nghiêm trọng.'),
  q('sa-hinh', 'Khi phát hiện phía trước có xe khác bất ngờ mất lái, lao sang làn đường của mình, bạn cần xử lý ra sao?', [
    'Giữ nguyên tốc độ và hướng đi, phó mặc cho may rủi',
    'Nhanh chóng quan sát, giảm tốc độ tối đa, tìm hướng tránh an toàn nhất có thể (lề đường, khoảng trống)',
    'Tăng tốc vượt qua thật nhanh',
    'Bấm còi liên tục và nhắm mắt lại'
  ], 1, true, 'Trong tình huống nguy hiểm bất ngờ, người lái phải bình tĩnh quan sát, giảm tốc độ tối đa và chủ động tìm hướng tránh an toàn để hạn chế thấp nhất hậu quả tai nạn.'),
  q('sa-hinh', 'Bạn điều khiển xe mô tô xuống dốc dài và phát hiện phanh có dấu hiệu mất tác dụng. Bạn nên xử lý thế nào?', [
    'Tiếp tục tăng tốc để nhanh xuống hết dốc',
    'Về số thấp, sử dụng phanh động cơ, tìm vật cản mềm hoặc đường lánh nạn để giảm tốc an toàn',
    'Nhảy khỏi xe ngay lập tức bất kể tốc độ',
    'Đánh lái liên tục sang hai bên để giảm tốc'
  ], 1, true, 'Khi mất phanh khi xuống dốc, cần bình tĩnh về số thấp tận dụng lực hãm động cơ, tìm đường lánh nạn hoặc vật cản mềm để giảm tốc độ an toàn, tuyệt đối không tăng tốc.'),
  q('sa-hinh', 'Khi lưu thông qua đoạn đường ngập nước sâu, chảy xiết, bạn nên xử lý như thế nào để bảo đảm an toàn tuyệt đối?', [
    'Cố gắng vượt qua thật nhanh để không bị chết máy',
    'Không cố vượt qua nếu không chắc chắn về độ sâu và dòng chảy; tìm đường khác hoặc chờ nước rút, hỏi người có kinh nghiệm',
    'Đi qua bình thường như đường khô ráo',
    'Rú ga thật to để tạo lực đẩy'
  ], 1, true, 'Đoạn đường ngập sâu, nước chảy xiết tiềm ẩn nguy cơ chết máy, trơn trượt, cuốn trôi xe và người; tuyệt đối không liều lĩnh vượt qua mà cần tìm phương án an toàn khác.'),
  q('sa-hinh', 'Bạn phát hiện xe đi ngược chiều lấn sang làn đường của mình trên đoạn đường hai chiều không có dải phân cách. Bạn xử lý như thế nào?', [
    'Giữ nguyên làn đường và tăng tốc để "nhường" đối phương tự tránh',
    'Giảm tốc độ ngay, tránh sát về bên phải phần đường của mình, sẵn sàng dừng lại nếu cần',
    'Bấm còi và đi thẳng vào giữa đường',
    'Đánh lái sang làn ngược chiều để tránh'
  ], 1, true, 'Khi gặp xe đi ngược chiều lấn làn, cần chủ động giảm tốc độ, đi sát về phần đường bên phải của mình và sẵn sàng dừng hẳn nếu cần để tránh va chạm trực diện nguy hiểm.'),
  q('sa-hinh', 'Khi chở người bị tai nạn đi cấp cứu bằng xe mô tô, bạn cần lưu ý điều gì quan trọng nhất về an toàn?', [
    'Chạy với tốc độ tối đa bất chấp luật giao thông',
    'Đi với tốc độ hợp lý, an toàn, tuân thủ tín hiệu giao thông, có thể xin nhường đường nhưng không liều lĩnh gây thêm tai nạn',
    'Đi ngược chiều để rút ngắn quãng đường',
    'Không đội mũ bảo hiểm cho nhanh'
  ], 1, true, 'Dù trong tình huống khẩn cấp, người lái xe vẫn phải bảo đảm an toàn giao thông, đi với tốc độ hợp lý và tuân thủ quy tắc để tránh gây ra một vụ tai nạn khác nghiêm trọng hơn.'),
  q('sa-hinh', 'Bạn điều khiển xe vào ban đêm và bị xe ngược chiều bật đèn pha (đèn chiếu xa) làm chói mắt. Bạn xử lý thế nào?', [
    'Nhắm mắt lại một lúc cho đỡ chói',
    'Giảm tốc độ, nháy đèn báo hiệu cho xe kia và giữ hướng lái ổn định về bên phải phần đường của mình',
    'Bật pha đáp trả và tăng tốc',
    'Đánh lái sang trái để tránh ánh sáng'
  ], 1, true, 'Khi bị chói mắt do đèn pha ngược chiều, cần giảm tốc độ, có thể nháy đèn báo hiệu và giữ ổn định hướng lái về phần đường bên phải để tránh mất phương hướng gây tai nạn.'),
  q('sa-hinh', 'Khi phát hiện phía trước xảy ra tai nạn giao thông nghiêm trọng, có người bị thương, bạn cần làm gì?', [
    'Đi tiếp, không dừng lại vì sợ liên quan trách nhiệm',
    'Dừng lại (nếu an toàn), giúp đỡ, sơ cứu người bị nạn và báo ngay cho cơ quan công an, y tế gần nhất',
    'Dừng lại quay video, chụp ảnh rồi đi tiếp',
    'Tăng tốc vượt qua thật nhanh để tránh tắc đường'
  ], 1, true, 'Người lái xe có trách nhiệm dừng lại giúp đỡ, sơ cứu nạn nhân trong khả năng và báo ngay cho cơ quan chức năng; đây là nghĩa vụ đạo đức và pháp lý khi gặp tai nạn giao thông.'),
  q('sa-hinh', 'Đang điều khiển xe trên đường, bạn phát hiện lốp trước bất ngờ bị nổ. Bạn nên xử lý ra sao để tránh ngã xe?', [
    'Bóp chặt phanh trước ngay lập tức',
    'Giữ chặt tay lái, bình tĩnh giảm ga từ từ, không phanh gấp, để xe tự giảm tốc rồi tấp vào lề an toàn',
    'Tăng ga để giữ thăng bằng',
    'Nhảy khỏi xe ngay khi cảm nhận nổ lốp'
  ], 1, true, 'Khi nổ lốp, tuyệt đối không được phanh gấp (đặc biệt phanh trước) vì dễ gây mất lái, ngã xe; cần giữ chặt tay lái, giảm ga từ từ và đưa xe vào lề an toàn.'),
  q('sa-hinh', 'Bạn đang đi trên đường và thấy phía trước có đoàn xe đưa tang hoặc đoàn người diễu hành đi chậm. Bạn xử lý thế nào?', [
    'Bấm còi liên tục yêu cầu tránh đường',
    'Giảm tốc độ, kiên nhẫn đi theo hoặc tìm cách vượt an toàn khi đủ điều kiện, không chen lấn',
    'Vượt ẩu bất chấp an toàn',
    'Dừng hẳn lại chắn ngang đường'
  ], 1, true, 'Cần tôn trọng và giảm tốc độ, không chen lấn, chỉ vượt khi bảo đảm an toàn tuyệt đối và có đủ điều kiện, tránh gây nguy hiểm hoặc mất trật tự.'),
  q('sa-hinh', 'Khi điều khiển xe qua khu vực đang thi công, có rào chắn và biển cảnh báo, bạn cần làm gì?', [
    'Đi nhanh qua để tránh bị bụi',
    'Giảm tốc độ tối đa, quan sát kỹ, tuân thủ chỉ dẫn của biển báo, rào chắn và người điều khiển giao thông (nếu có)',
    'Phớt lờ biển báo vì cho rằng không ảnh hưởng đến mình',
    'Đi vào phần đường đang thi công để tránh đông xe'
  ], 1, true, 'Khu vực thi công tiềm ẩn nhiều nguy hiểm (vật liệu, hố sâu, máy móc); cần giảm tốc độ tối đa và tuân thủ nghiêm ngặt chỉ dẫn để bảo đảm an toàn.'),
  q('sa-hinh', 'Bạn phát hiện có vật cản lớn (đá, gỗ...) rơi giữa đường ngay khi đang chạy với tốc độ cao. Xử lý đúng là gì?', [
    'Nhắm mắt lao thẳng qua vật cản',
    'Bình tĩnh giảm tốc độ nhanh nhưng không phanh gấp, quan sát và điều khiển xe tránh vật cản một cách an toàn',
    'Đánh lái đột ngột gấp mà không quan sát xe xung quanh',
    'Giữ nguyên tốc độ và hướng đi'
  ], 1, true, 'Gặp vật cản bất ngờ, cần bình tĩnh giảm tốc độ có kiểm soát, quan sát xung quanh trước khi đánh lái tránh để không gây va chạm với phương tiện khác.'),
  q('sa-hinh', 'Bạn đang chạy xe và cảm thấy buồn ngủ, mất tập trung nghiêm trọng. Bạn nên làm gì?', [
    'Cố gắng chạy tiếp cho kịp giờ, mở nhạc to để tỉnh táo',
    'Tấp vào nơi an toàn để dừng nghỉ ngơi cho tỉnh táo hẳn rồi mới tiếp tục lái xe',
    'Tăng tốc để nhanh về đến nơi',
    'Vừa lái xe vừa nhắm mắt vài giây cho đỡ mỏi'
  ], 1, true, 'Buồn ngủ khi lái xe là nguyên nhân gây ra nhiều vụ tai nạn nghiêm trọng; cần dừng xe ở nơi an toàn để nghỉ ngơi cho tỉnh táo hoàn toàn trước khi tiếp tục điều khiển xe.'),
  q('sa-hinh', 'Khi phát hiện xe của mình đang bốc khói hoặc có dấu hiệu cháy khi đang chạy, bạn xử lý như thế nào?', [
    'Tiếp tục chạy để tìm chỗ sửa xe',
    'Nhanh chóng tấp xe vào lề đường an toàn, tắt máy, rời xe và tìm cách dập lửa hoặc gọi hỗ trợ',
    'Đổ xăng thêm để xe chạy nhanh về nhà',
    'Bỏ mặc không xử lý gì'
  ], 1, true, 'Khi xe có dấu hiệu cháy, phải nhanh chóng đưa xe vào nơi an toàn, tắt máy, rời khỏi xe và tìm cách xử lý đám cháy hoặc gọi hỗ trợ để tránh nguy hiểm đến tính mạng.'),
]
