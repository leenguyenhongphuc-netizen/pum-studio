/* Dữ liệu series "Nhà mới cho boss" (Thử đi cùng Pum × Ổ Mê).
   {c1} {c2} {m} = tên 2 chó và mèo, Pum nhập trong mục Cài đặt. ___ = số thật, quay xong mới điền. [ ] = Pum cần xác nhận. */
window.OME = {
series: "Nhà mới cho boss",
sub: "16 tập · mỗi tập 1–3 phút · 15/12 – 8/3",
tet: "2027-02-06",

rules: [
  "Không dàn dựng sự cố, không bịa phản ứng của boss hay lời bố mẹ. Thấy sao quay vậy.",
  "Chỗ ___ là số thật hoặc cảm nhận thật, quay xong mới điền. Không đúng thì bỏ câu.",
  "Phụ đề chỉ lấy từ lời Pum thật sự nói trong clip.",
  "Mỗi tập dài 1–3 phút, kể thành chuyện: hook trong 3 giây đầu, một nút thắt ở giữa, kết bằng câu mồi tập sau. Nút thắt và drama chỉ lấy từ chuyện xảy ra thật; hạn chót Tết là drama có sẵn, đếm ngược ở mỗi tập.",
  "Không nói giá vốn, giá xưởng. Giá chỉ nói khi đã có báo giá thật, kèm thời điểm.",
  "Bố mẹ, thợ chỉ lên hình khi đồng ý. Không đổ lỗi cho thợ hay xưởng.",
  "Bình chọn và minigame dùng bình luận thật. Không cài người, không tạo bình luận giả.",
  "Tập 1–15 dùng nhận diện hồng của kênh Pum. Logo nâu–kem của Ổ Mê chỉ ở biển tên gắn nhà và cảnh cuối tập 16."
],

voice: {
  lead: "Nói tại chỗ là chính, lồng tiếng chỉ để nối. Người xem tin vì nghe giọng thật lúc đang làm, nhất là lúc đo boss, hỏi thợ và thả boss vào nhà.",
  modes: [
    {k:"tai_cho", name:"Nói tại chỗ", when:"Lúc đo boss, ở xưởng, thả boss vào nhà, lúc thấy lỗi. Chỗ nào có phản ứng thật thì nói tại chỗ.", how:"Bấm Nghe để nghe Hoài My đọc mẫu cho quen nhịp, rồi nói lại bằng giọng mình, chọn kiểu A hoặc B. Kẹp mic cài áo, đứng cách máy 1–1,5 m. Nói xong im 2 giây rồi mới tắt máy để dễ cắt."},
    {k:"long_tieng", name:"Lồng tiếng", when:"Đoạn dựng nhanh nhiều cảnh (tập 4, 11), đoạn giải thích ngắn khi tại chỗ ồn (xưởng có máy cưa).", how:"Thu buổi tối ở phòng kín, điện thoại cách miệng 20 cm, dùng app ghi âm của điện thoại, gửi file vào thư mục clip của tập. Kể như kể cho bạn nghe, không đọc như MC. Sửa lời theo chuyện thật trước khi thu."},
    {k:"tieng_goc", name:"Tiếng gốc", when:"Lời thợ, lời bố mẹ, tiếng boss, tiếng xưởng.", how:"Giữ nguyên, có phụ đề chép đúng. Không viết sẵn lời cho người khác. Xin đồng ý trước khi quay."},
    {k:"khong_loi", name:"Không lời", when:"Tập 14 (bưu thiếp Tết) và cảnh quan sát.", how:"Chỉ tiếng môi trường và nhạc nhẹ có quyền dùng. Chữ trên hình kể thay lời."}
  ],
  gear: ["Mic cài áo không dây (loại 2 mic, 1 cho Pum, 1 cài cho thợ hoặc bố mẹ)", "Chân máy nhỏ hoặc kẹp điện thoại", "Thước dây vải + thước cuộn 5 m", "Sổ nhỏ + bút để ghi số đo lên hình", "Bánh thưởng của boss (nói rõ khi dùng)"]
},

eps: [
{
"n": 1,
"date": "2026-12-15",
"title": "53 ngày để đổi cái chuồng này",
"voice": "tai_cho",
"goal": "Mở series bằng một lời hứa có hạn chót: còn 53 ngày đến Tết, Pum sẽ tự làm nhà mới cho 3 boss nhà bố mẹ. Người xem thấy cái chuồng cũ, hiểu vì sao phải đổi, và tò mò Pum làm được không.",
"prep": "Quay ở nhà bố mẹ, buổi sáng ánh sáng dịu. Chọn trước 3 chỗ hư thật của chuồng cũ (ví dụ cửa xệ, ván mục, 3 bé chen một ổ). Quay cảnh boss ngủ, chen chúc, giành chỗ nếu có thật. Hỏi bố mẹ: chuồng này ai đóng, từ năm nào (chỉ dùng nếu bố mẹ đồng ý).",
"drama": {
"hook": "Hạn chót có thật: 53 ngày đến Tết, Pum chưa từng làm nhà cho thú.",
"mid": "Đếm ra mới thấy 3 bé, 3 kiểu nằm, 1 cái ổ: làm một cái nhà chung là không ổn.",
"end": "Pum chưa biết bắt đầu từ đâu, và có một bé rất khó chiều. Tập sau gặp từng bé."
},
"hooks": [
"Còn 53 ngày đến Tết, và 3 boss nhà mình vẫn ngủ chung cái chuồng này",
"Pum hứa với bố mẹ một chuyện hơi liều trước Tết",
"Cái chuồng này đã ở với 3 boss ___ năm. Tết này Pum đổi nó"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Cận cái chuồng cũ, cửa xệ hoặc chỗ hư nhất, rồi lia sang 3 boss chen nhau ngủ.",
"say": "“Còn 53 ngày đến Tết. Và 3 boss nhà bố mẹ Pum vẫn ngủ chung cái chuồng này.”",
"text": "Còn 53 ngày đến Tết · băng hồng"
},
{
"id": "S02",
"part": "Hook",
"sec": 4,
"what": "Pum ngồi xổm cạnh chuồng, nhìn thẳng máy.",
"say": "“Tết này Pum sẽ tự làm cho tụi nó một căn nhà mới. Mà Pum chưa làm cái nào bao giờ.”",
"text": "Nhà mới cho boss · tập 1 · nhãn"
},
{
"id": "S03",
"part": "Vào chuyện",
"sec": 14,
"what": "Toàn cảnh sân hoặc hiên nhà bố mẹ, rồi chuồng cũ. Đi chậm quanh chuồng.",
"vo": "“Đây là nhà bố mẹ Pum ở Ban Mê. Còn đây là chỗ ngủ của {c1}, {c2} và {m}. Cái chuồng này có từ ___, tới giờ thì nó mệt lắm rồi.”",
"text": "Nhà bố mẹ Pum, Ban Mê · bưu thiếp"
},
{
"id": "S04",
"part": "Diễn biến",
"sec": 14,
"what": "Chỗ hư thứ nhất, quay cận, tay Pum chạm vào.",
"say": "A: “Coi nè, cái cửa này ___.” B: “Chỗ này ___ lâu rồi mà chưa ai sửa.”",
"text": "1 · [chỗ hư 1] · nhãn",
"extra": "Quay mỗi chỗ hư ít nhất 20 giây, 2 góc."
},
{
"id": "S05",
"part": "Diễn biến",
"sec": 14,
"what": "Chỗ hư thứ hai.",
"say": "“Còn chỗ này, mưa xuống là ___.”",
"text": "2 · [chỗ hư 2] · nhãn"
},
{
"id": "S06",
"part": "Nút thắt",
"sec": 18,
"what": "Cảnh 3 bé cùng chen vào một ổ; nếu có, cảnh {m} bỏ ra ngoài nằm chỗ khác.",
"vo": "“Mà cái làm Pum nghĩ nhiều nhất là cái này. Ba bé, ba kiểu nằm, mà chỉ có một ổ. Tối nào cũng có bé phải nhường. Thường là ___.”",
"text": "3 bé · 1 ổ · băng giấy"
},
{
"id": "S07",
"part": "Nút thắt",
"sec": 10,
"what": "Pum ngồi bệt cạnh chuồng, nói thật.",
"say": "“Nên làm một cái nhà to cho cả ba là không được rồi. Mỗi bé phải có chỗ của mình.”"
},
{
"id": "S08",
"part": "Cao trào",
"sec": 14,
"what": "Nếu bố mẹ đồng ý: bố hoặc mẹ đi ngang, Pum nói kế hoạch. Không thì Pum nói vào máy, phía sau là nhà.",
"say": "“Pum nói với bố mẹ rồi: Tết này nhà mình đổi chuồng cho boss. Bố mẹ bảo ___.” (chỉ nói câu bố mẹ nói thật)",
"extra": "Giữ tiếng gốc của bố mẹ nếu có, chép đúng làm phụ đề."
},
{
"id": "S09",
"part": "Kết",
"sec": 12,
"what": "Cận từng bé một lần nữa, chậm.",
"vo": "“Kế hoạch là vầy: đo từng bé, tìm ý tưởng, vẽ, tìm xưởng ở Ban Mê, và kịp trước giao thừa. Bạn đi cùng Pum nha.”",
"text": "Đo · vẽ · tìm xưởng · kịp Tết · băng giấy"
},
{
"id": "S10",
"part": "Mồi tập sau",
"sec": 10,
"what": "{m} quay lưng bỏ đi hoặc nằm tách riêng (nếu có), Pum nhìn theo.",
"say": "“Mà khoan. Trong ba bé này có một bé rất khó chiều. Tập sau Pum giới thiệu từng đứa, bạn đoán thử là bé nào nha.”",
"text": "Bé nào khó chiều nhất? · hộp câu hỏi"
}
],
"cta": "Bạn đoán bé nào khó chiều nhất?",
"caption": "Còn 53 ngày đến Tết, Pum hứa sẽ tự làm nhà mới cho 3 boss nhà bố mẹ. Pum chưa làm cái nào bao giờ. Bạn đoán bé nào khó chiều nhất?",
"tags": "#thudicungpum #nhamoichoboss #chomeo #buonmathuot #tet2027",
"img": [
"o_chuongcu"
],
"confirm": [
"3 chỗ hư thật của chuồng cũ",
"Chuồng có từ năm nào",
"Bố mẹ có lên hình, lên tiếng không"
],
"len": "1:54"
},
{
"n": 2,
"date": "2026-12-18",
"title": "Ba boss, ba tính, một bé khó chiều",
"voice": "tai_cho",
"goal": "Người xem nhớ tên, tính nết từng bé như nhớ người quen. Mỗi bé có một nhu cầu riêng mà căn nhà mới phải đáp ứng, từ đó cái nhà có lý do để khác với nhà mua sẵn.",
"prep": "Mỗi bé quay một việc đặc trưng thật (canh cổng, đòi ăn, phơi lông…) và một việc cho thấy bé cần gì ở chỗ ngủ (thích chui kín, thích nằm cao, thích nằm mát). Quay {m} dưới ánh cửa sổ để thấy lông dài.",
"drama": {
"hook": "Trả lời câu đố tập 1: bé nào khó chiều nhất.",
"mid": "Ba bé cần ba thứ ngược nhau: một bé cần kín, một bé cần mát, một bé cần cao.",
"end": "Muốn làm cho đúng thì phải đo. Mà có một bé ghét bị đụng vào."
},
"hooks": [
"Bé khó chiều nhất nhà là bé này",
"Ba boss, ba tính, và Pum phải làm một căn nhà vừa lòng cả ba"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Cận {m} nhìn thẳng máy, vẻ mặt khó đăm đăm (nếu có), rồi bỏ đi.",
"say": "“Tập trước Pum hỏi bé nào khó chiều nhất. Đa số đoán đúng rồi đó.”",
"text": "Bé khó chiều nhất · băng hồng"
},
{
"id": "S02",
"part": "Hook",
"sec": 3,
"what": "Cắt nhanh 3 khuôn mặt.",
"text": "3 boss · 3 tính · 1 căn nhà · nhãn"
},
{
"id": "S03",
"part": "Vào chuyện",
"sec": 20,
"what": "{c1} làm việc đặc trưng thật, quay ngang tầm mắt bé.",
"vo": "“Đây là {c1}, ___ tuổi, giống ___. Bé là ___ (canh nhà, ham ăn…). Ngủ thì bé thích ___.”",
"text": "{c1} · [giống] · [tính] · nhãn"
},
{
"id": "S04",
"part": "Vào chuyện",
"sec": 20,
"what": "{c2} làm việc đặc trưng thật.",
"vo": "“Còn {c2} thì ngược lại, ___. Bé hay nằm ___.”",
"text": "{c2} · [giống] · [tính] · nhãn"
},
{
"id": "S05",
"part": "Diễn biến",
"sec": 24,
"what": "{m}, mèo Anh lông dài: cận lông, mặt, cảnh bé nhảy lên chỗ cao hoặc nằm tách riêng.",
"say": "A: “Còn đây là {m}, bé ___ nhất nhà.” B: “{m} thì ___. Chỗ nào chó nằm là bé không thèm nằm.”",
"text": "{m} · mèo Anh lông dài · [tính] · nhãn",
"extra": "Quay 1 phút {m} chải lông hoặc lăn ra nằm."
},
{
"id": "S06",
"part": "Nút thắt",
"sec": 18,
"what": "Ba bé ở ba chỗ khác nhau trong nhà, Pum chỉ từng chỗ.",
"say": "“Thấy không, {c1} thích ___, {c2} thích ___, còn {m} thì phải ___. Ba đứa cần ba thứ khác nhau.”",
"text": "Kín · mát · cao? · băng giấy"
},
{
"id": "S07",
"part": "Nút thắt",
"sec": 10,
"what": "Pum ngồi xuống giữa sân, nói thật.",
"say": "“Đây là lý do Pum không mua đại một cái nhà trên mạng. Mua cái nào cũng chỉ hợp một đứa.”"
},
{
"id": "S08",
"part": "Cao trào",
"sec": 14,
"what": "Pum thử chìa thước dây lại gần {m}: bé phản ứng sao quay vậy.",
"say": "(phản ứng thật)",
"vo": "“Muốn làm vừa thì phải đo từng bé. Và đây là vấn đề.”"
},
{
"id": "S09",
"part": "Mồi tập sau",
"sec": 9,
"what": "{m} né, bỏ đi hoặc nằm im (thật sao quay vậy).",
"say": "“Tập sau Pum đo cả ba. Cầu cho Pum nha.”",
"text": "Đo được {m} không? · hộp câu hỏi"
}
],
"cta": "Boss nhà bạn thích ngủ chỗ kín, chỗ mát hay chỗ cao?",
"caption": "Ba boss nhà bố mẹ Pum cần ba thứ khác nhau, nên mua đại một cái nhà là không được. Boss nhà bạn thích ngủ chỗ kín, chỗ mát hay chỗ cao?",
"tags": "#thudicungpum #nhamoichoboss #meoanhlongdai #chocung",
"img": [
"o_2cho",
"o_meo"
],
"confirm": [
"Tên, giống, tuổi, tính của 3 bé",
"Mỗi bé thích ngủ kiểu gì"
],
"len": "2:02"
},
{
"n": 3,
"date": "2026-12-22",
"title": "Đo 3 boss: 2 bé dễ, 1 bé không",
"voice": "tai_cho",
"goal": "Pum bắt tay làm việc đầu tiên: đo từng bé. Tập vui vì boss không hợp tác, và có ích vì người xem học được cách đo thú cưng để làm nhà.",
"prep": "Mỗi chó đo 5 số: cao tới vai, cao tới đỉnh đầu, dài mũi tới gốc đuôi, dài lúc nằm duỗi, rộng ngang vai. Mèo đo dài mũi tới gốc đuôi, dài lúc nằm duỗi, cao lúc ngồi. Ghi to lên sổ để quay cận. Bánh thưởng có thì nói rõ trong clip. Bật máy quay liên tục, giữ nguyên đoạn boss bỏ chạy.",
"drama": {
"hook": "Đo thú cưng nghe dễ, làm mới biết.",
"mid": "{m} không cho đo (nếu đúng). Pum phải thử cách khác.",
"end": "Cộng số đo lại, Pum thấy một chuyện bất ngờ về kích thước."
},
"hooks": [
"Đo 3 boss để làm nhà: 2 bé dễ, 1 bé thì…",
"Lần đầu Pum đo boss, và Pum đã đánh giá thấp chuyện này"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Cảnh boss vùng chạy khỏi thước dây (nếu có thật), dừng hình.",
"say": "(phản ứng thật)",
"text": "Lần đầu Pum đo boss · băng hồng"
},
{
"id": "S02",
"part": "Hook",
"sec": 4,
"what": "Pum cầm thước, nhìn máy.",
"say": "“Còn 46 ngày đến Tết. Hôm nay việc đơn giản nhất: đo. Ừ, đơn giản lắm.”",
"text": "Còn 46 ngày · nhãn"
},
{
"id": "S03",
"part": "Vào chuyện",
"sec": 16,
"what": "Cận thước dây, cuốn sổ. Pum chỉ lên hình vẽ tay 5 điểm đo.",
"vo": "“Muốn làm nhà vừa cho boss thì phải có 5 số. Cao tới vai, cao tới đầu, dài thân, dài lúc nằm duỗi và rộng vai. Nhà to quá đêm lạnh, nhỏ quá bé nằm không duỗi được.”",
"text": "5 số cần đo · băng giấy"
},
{
"id": "S04",
"part": "Diễn biến",
"sec": 24,
"what": "Đo {c1}: từng số một, cận tay và thước.",
"say": "“{c1} đứng im nào… cao tới vai ___. Dài ___.”",
"text": "{c1}: [số đo] · nhãn",
"extra": "Quay liên tục, không cắt giữa chừng."
},
{
"id": "S05",
"part": "Diễn biến",
"sec": 22,
"what": "Đo {c2}.",
"say": "“{c2} thì ___.” (phản ứng thật)",
"text": "{c2}: [số đo] · nhãn"
},
{
"id": "S06",
"part": "Nút thắt",
"sec": 28,
"what": "Đo {m}: lần đầu thử, bé phản ứng thế nào giữ nguyên. Rồi Pum thử cách khác (đo lúc bé ngủ, đo bằng ảnh có thước bên cạnh).",
"say": "“Rồi, tới lượt {m}…” (phản ứng thật)",
"vo": "“Pum phải ___ mới đo được {m}.”",
"text": "{m}: lần ___ mới đo được · băng giấy"
},
{
"id": "S07",
"part": "Cao trào",
"sec": 18,
"what": "Cận cuốn sổ ghi đủ số đo 3 bé. Pum cộng nhẩm, viết thêm.",
"say": "“{c1} ___, {c2} ___, {m} ___. Ủa…”"
},
{
"id": "S08",
"part": "Kết",
"sec": 14,
"what": "Pum nhìn máy, cầm sổ.",
"say": "“Pum tưởng ___ mà hoá ra ___.” (chỉ nói nếu đúng là bất ngờ)",
"text": "Bạn chỉ Pum mẹo đo boss không chạy nha? · hộp câu hỏi"
},
{
"id": "S09",
"part": "Mồi tập sau",
"sec": 10,
"what": "Pum lướt điện thoại xem nhà cho chó mèo trên mạng.",
"vo": "“Có số rồi. Giờ Pum lên mạng xem người ta làm nhà kiểu gì. Và Pum phát hiện mình nghĩ sai mấy chuyện.”",
"text": "Tập sau: Pum nghĩ sai 3 chuyện · nhãn"
}
],
"cta": "Bạn chỉ Pum mẹo đo boss không chạy nha?",
"caption": "Đo 3 boss để làm nhà, 2 bé thì dễ, bé thứ 3 thì Pum phải ___ mới đo được. Bạn có mẹo đo boss không chạy không?",
"tags": "#thudicungpum #landaucuapum #nhamoichoboss #tet2027",
"img": [
"o_doboss"
],
"confirm": [
"Số đo thật của 3 bé",
"{m} có chịu cho đo không, Pum đo bằng cách nào"
],
"len": "2:20"
},
{
"n": 4,
"date": "2026-12-25",
"title": "3 điều Pum nghĩ sai về nhà cho chó mèo",
"voice": "long_tieng",
"goal": "Trước khi vẽ nhà, Pum đi xem nhà cho chó mèo trên mạng và nhận ra mình nghĩ sai 3 chuyện. Người xem học được 3 mẹo nhỏ, dễ lưu lại, và thấy căn nhà của Pum sẽ khác nhà bán sẵn.",
"prep": "1) Ghi ra sổ 3 điều Pum đang nghĩ về nhà cho boss, ghi TRƯỚC khi đọc gì.\n2) Lướt Shopee, TikTok, Pinterest xem nhà thật, đọc thêm bài của bác sĩ thú y.\n3) Điều nào đúng thì giữ, sai thì ghi lại cái đúng. Mỗi điều chụp lại 1 ảnh hoặc 1 bài làm bằng chứng.\nKịch bản dùng 3 điều ví dụ; Pum không nghĩ vậy thì thay bằng điều mình nghĩ thật.",
"drama": {
"hook": "Pum suýt mua một cái nhà trên mạng.",
"mid": "Điều thứ ba làm Pum phải bỏ ý tưởng ban đầu.",
"end": "Biết rồi, nhưng góc nhà bố mẹ có đặt vừa không?"
},
"hooks": [
"Pum suýt đặt cái này trên mạng, may mà chưa",
"3 điều Pum nghĩ sai về nhà cho chó mèo"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Quay qua vai: giỏ hàng Shopee có một cái nhà cho chó, ngón tay Pum dừng ở nút đặt hàng.",
"vo": "“Pum suýt bấm đặt cái này. May mà chưa.”",
"text": "3 điều Pum nghĩ sai · băng hồng"
},
{
"id": "S02",
"part": "Vào chuyện",
"sec": 14,
"what": "Pum với sổ ghi chép, cận trang ghi 3 điều viết trước.",
"vo": "“Trước khi tìm hiểu, Pum viết ra 3 điều mình nghĩ về nhà cho boss. Giờ kiểm lại từng điều.”",
"text": "Còn 43 ngày · nhãn"
},
{
"id": "S03",
"part": "Diễn biến",
"sec": 26,
"what": "Ảnh nhà to và nhà vừa người đặt cạnh nhau, rồi cảnh {c1} nằm cuộn tròn trong chuồng cũ.",
"vo": "“Một. Pum tưởng nhà càng to boss càng sướng. Hoá ra chó thích ổ vừa người: đứng thẳng không cụng đầu, xoay một vòng là nằm được. To quá thì đêm Ban Mê lạnh, bé nằm không ấm.”",
"text": "Tưởng: càng to càng sướng → Thật ra: vừa người là đủ · băng giấy"
},
{
"id": "S04",
"part": "Diễn biến",
"sec": 24,
"what": "Cảnh {m} nhảy lên ghế, lên bậu cửa, nằm trên cao nhìn xuống.",
"vo": "“Hai. Pum tưởng mèo cũng nằm dưới đất như chó. Nhưng {m} lúc nào cũng tìm chỗ cao. Vậy nhà mới phải có gác cho bé.”",
"text": "Tưởng: mèo nằm đất như chó → Thật ra: mèo thích chỗ cao · băng giấy"
},
{
"id": "S05",
"part": "Nút thắt",
"sec": 26,
"what": "Cảnh 3 boss chen nhau một ổ, {m} bỏ đi chỗ khác. Pum lật lại bản vẽ đầu tiên của mình, gạch đi.",
"say": "“Cái này Pum không ngờ luôn: làm một ổ to cho cả ba là không ổn. Mỗi bé cần chỗ riêng. Vậy là bản vẽ đầu tiên của Pum bỏ.”",
"text": "Tưởng: một ổ chung là đủ → Thật ra: mỗi bé một chỗ · băng giấy"
},
{
"id": "S06",
"part": "Cao trào",
"sec": 14,
"what": "Pum xoá cái nhà trong giỏ hàng.",
"vo": "“Nên cái nhà trong giỏ hàng, Pum xoá. Nó đẹp, nhưng không hợp nhà mình.”"
},
{
"id": "S07",
"part": "Mồi tập sau",
"sec": 12,
"what": "Pum gấp sổ, cầm thước cuộn đi ra hiên.",
"say": "“Giờ biết làm gì rồi. Nhưng còn một chuyện: góc nhà bố mẹ có đặt vừa không? Tập sau Pum đo.”",
"text": "Bạn có nghĩ giống Pum không? · hộp câu hỏi"
}
],
"cta": "Bạn có nghĩ giống Pum không?",
"caption": "Chưa vẽ nhà cho boss mà Pum đã nghĩ sai 3 chỗ. Chỗ thứ ba làm Pum bỏ luôn bản vẽ đầu tiên. Bạn có nghĩ giống Pum không?",
"tags": "#thudicungpum #nhamoichoboss #nuoicho #nuoimeo",
"img": [
"o_mauA",
"o_meo2"
],
"confirm": [
"3 điều Pum thật sự nghĩ (ghi trước khi tìm hiểu); 3 điều trong kịch bản chỉ là ví dụ",
"Có cảnh {m} nằm chỗ cao và 3 boss chen một ổ không"
],
"len": "2:00"
},
{
"n": 5,
"date": "2026-12-29",
"title": "Góc này đặt nhà được không? Nắng chiều Ban Mê trả lời",
"voice": "tai_cho",
"goal": "Đặt nhà cho boss ở Ban Mê phải tính nắng chiều và mưa tạt. Người ở Đắk Lắk xem sẽ thấy giống nhà mình và dễ bình luận. Cuối tập Pum có 2 mẫu và không chọn được.",
"prep": "Quay góc dự định đặt nhà 2 lần: lúc nắng chiều [giờ] và lúc mưa nếu có. Đo rộng, sâu, cao; xem ổ điện; time-lapse 30 giây vệt nắng. Không để lộ số nhà, biển tên đường. Vẽ sẵn 2 bản phác cho đoạn cuối.",
"drama": {
"hook": "Góc Pum chọn từ đầu hoá ra có vấn đề (chỉ dùng nếu đúng).",
"mid": "Nắng chiều chiếu thẳng vào góc đó / mưa tạt vào (cái nào thật thì dùng).",
"end": "Pum vẽ ra 2 mẫu và tự mình không chọn được. Nhờ người xem."
},
"hooks": [
"Pum chọn góc này để đặt nhà cho boss. Rồi 3 giờ chiều tới",
"Ở Ban Mê, đặt nhà cho boss phải canh cái này"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Time-lapse vệt nắng bò vào góc đặt nhà.",
"vo": "“3 giờ chiều ở Ban Mê. Và đây là góc Pum định đặt nhà cho boss.”",
"text": "Góc này đặt nhà được không? · hộp câu hỏi"
},
{
"id": "S02",
"part": "Vào chuyện",
"sec": 14,
"what": "Toàn cảnh khu vực, Pum đi vào khung.",
"say": "“Còn 39 ngày. Hôm nay Pum đo chỗ đặt nhà. Pum chọn góc này vì ___.”",
"text": "Nhà bố mẹ Pum, Ban Mê · bưu thiếp"
},
{
"id": "S03",
"part": "Diễn biến",
"sec": 24,
"what": "Pum đo rộng, sâu, cao. Cận thước. Kiểm tra ổ điện, nền.",
"say": "“Rộng ___, sâu ___, cao ___. Ổ điện thì ___.”",
"text": "Rộng ___ · sâu ___ · cao ___ · băng giấy",
"extra": "Quay từ 2 phía."
},
{
"id": "S04",
"part": "Nút thắt",
"sec": 22,
"what": "Quay lại lúc nắng chiều / lúc mưa: vệt nắng hoặc nước tạt trên sàn đúng chỗ đặt nhà.",
"say": "(phản ứng thật)",
"vo": "“Đây là chuyện Pum không để ý lúc sáng. Chiều tầm ___ giờ nắng chiếu thẳng vô đây. ___” (nói đúng cái đã thấy)",
"text": "Pum biết: [điều đã thấy] · băng giấy"
},
{
"id": "S05",
"part": "Nút thắt",
"sec": 14,
"what": "Pum đứng nhìn góc đó, suy nghĩ.",
"say": "“Vậy là nhà phải ___ (có mái che, kê cao, quay cửa hướng ___), hoặc đổi chỗ.”"
},
{
"id": "S06",
"part": "Cao trào",
"sec": 22,
"what": "Pum ngồi vẽ ở bàn, 2 bản phác: A và B, cận từng bản.",
"vo": "“Tối đó Pum vẽ lại. Ra 2 mẫu. Mẫu A ___. Mẫu B ___. Cả hai đều vừa góc này, đều có chỗ riêng cho từng bé.”",
"text": "A · [mẫu A] / B · [mẫu B] · chữ lớn"
},
{
"id": "S07",
"part": "Kết",
"sec": 10,
"what": "Pum cầm 2 bản phác, nhìn máy.",
"say": "“Và Pum không chọn được.”"
},
{
"id": "S08",
"part": "Mồi tập sau",
"sec": 10,
"what": "Pum đặt 2 bản phác lên bàn.",
"say": "“Nên tập sau, bạn chọn giùm Pum nha. Mẫu nào nhiều người chọn nhất, Pum làm thật.”",
"text": "Ở Ban Mê, góc nhà bạn có hứng nắng chiều không? · hộp câu hỏi"
}
],
"cta": "Ở Ban Mê, góc nhà bạn có hứng nắng chiều không?",
"caption": "Đo góc đặt nhà cho boss ở Ban Mê, Pum quên mất nắng chiều. Tối đó Pum vẽ lại ra 2 mẫu và không chọn được. Góc nhà bạn thì sao?",
"tags": "#thudicungpum #nhamoichoboss #buonmathuot #banme",
"img": [
"o_dovan"
],
"confirm": [
"Kích thước góc đặt nhà, hướng nắng, mưa tạt",
"Hai mẫu A, B"
],
"len": "2:00"
},
{
"n": 6,
"date": "2027-01-01",
"title": "Tập sau, bạn chọn: mẫu A hay B?",
"voice": "tai_cho",
"goal": "Người xem chọn mẫu nhà, nên sẽ quay lại xem tập 8. Số người bình chọn cũng cho biết bao nhiêu người thật sự quan tâm. Tập ngắn hơn nhưng vẫn kể đủ vì sao mỗi mẫu hợp với từng bé.",
"prep": "2 bản vẽ mà mẫu nào Pum cũng sẵn lòng làm, đúng số đo đã có. Gợi ý: A · nhà gỗ mái dốc, 2 ô cho 2 chó, gác lửng cho mèo. B · tủ kiêm nhà, mặt trên làm kệ, 3 ô riêng. Có thể dùng mockup dựng thử. Ghim một bình luận nêu rõ giờ chốt phiếu.",
"drama": {
"hook": "Pum giao quyền quyết định cho người xem.",
"mid": "Mỗi mẫu được một bé, mất một bé: không có mẫu hoàn hảo.",
"end": "Chốt phiếu lúc [giờ, ngày]. Mẫu thắng sẽ được làm thật."
},
"hooks": [
"Ngày đầu năm, Pum giao cho bạn quyết định này",
"Tập sau, bạn chọn: [A] hay [B]?"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Pum giơ 2 bản vẽ trước mặt.",
"say": "“Ngày đầu năm 2027, Pum giao cho bạn một quyết định.”",
"text": "Tập sau, bạn chọn · băng hồng"
},
{
"id": "S02",
"part": "Diễn biến",
"sec": 16,
"what": "Bản vẽ hoặc mockup A, cận từng chi tiết.",
"vo": "“Mẫu A: ___. {c1} với {c2} mỗi bé một ô, {m} có gác lửng. Điểm cộng là ___. Điểm trừ là ___.”",
"text": "A · [tên mẫu A] · chữ lớn"
},
{
"id": "S03",
"part": "Diễn biến",
"sec": 16,
"what": "Bản vẽ hoặc mockup B.",
"vo": "“Mẫu B: ___. Nhìn như một cái tủ, đặt trong nhà cũng đẹp. Nhưng ___.”",
"text": "B · [tên mẫu B] · chữ lớn"
},
{
"id": "S04",
"part": "Nút thắt",
"sec": 10,
"what": "Pum ngồi giữa 2 bản vẽ.",
"say": "“Mẫu nào cũng có một bé hơi thiệt. Pum nghiêng về ___, nhưng Pum muốn nghe bạn.”"
},
{
"id": "S05",
"part": "Mồi tập sau",
"sec": 9,
"what": "Pum chỉ xuống phần bình luận.",
"say": "“Bình luận A hoặc B. Chốt lúc ___. Mẫu thắng, Pum đem ra xưởng làm thật.”",
"text": "Bình luận A hoặc B nha · hộp câu hỏi"
}
],
"cta": "Bình luận A hoặc B nha",
"caption": "Nhà mới cho 3 boss, Pum để bạn chọn. Bình luận A hoặc B, mẫu nhiều phiếu nhất Pum làm thật. Chốt phiếu lúc [giờ, ngày].",
"tags": "#thudicungpum #nhamoichoboss #banchonpumthu",
"note": "Ghim một bình luận nêu rõ giờ chốt phiếu. Chụp màn hình bình luận lúc chốt để đưa vào tập 8.",
"img": [
"o_mauA2",
"o_mauB"
],
"confirm": [
"Hai mẫu A và B",
"Điểm cộng, điểm trừ thật của từng mẫu",
"Giờ chốt phiếu"
],
"len": "0:55"
},
{
"n": 7,
"date": "2027-01-05",
"title": "Đi tìm xưởng ở Ban Mê khi còn 32 ngày đến Tết",
"voice": "tieng_goc",
"goal": "Pum không tự đoán mà đi hỏi xưởng thật ở Ban Mê. Người xem thấy nhà được làm ở xưởng thật, tính cả mùa mưa, và cảm được áp lực thời gian trước Tết.",
"prep": "Gọi trước 2–3 xưởng trong danh sách Xưởng. Thợ đồng ý lên hình và dùng lời. Không quay bảng giá, không nói giá vốn. Thợ không muốn lộ mặt thì chỉ quay tay và việc họ làm. Cài mic thứ hai cho thợ. Mang theo 2 bản vẽ.",
"drama": {
"hook": "Còn 32 ngày, và xưởng nào cũng đang kín việc Tết (chỉ nói nếu đúng).",
"mid": "Câu trả lời của thợ về ván và thời gian làm.",
"end": "Xưởng nhận làm, nhưng chỉ khi chốt mẫu trước ___. Phiếu bình chọn sắp đóng."
},
"hooks": [
"Còn 32 ngày đến Tết, Pum đi tìm xưởng làm nhà cho boss",
"Pum hỏi thợ một câu: ván nào chịu được mùa mưa Ban Mê?"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Cảnh xưởng ồn, mùn cưa, rồi Pum bước vào.",
"vo": "“Còn 32 ngày đến Tết. Và Pum cần một cái xưởng.”",
"text": "Còn 32 ngày · băng hồng"
},
{
"id": "S02",
"part": "Vào chuyện",
"sec": 16,
"what": "Pum trên xe hoặc đứng trước xưởng thứ nhất, nói nhanh.",
"say": "“Pum gọi ___ xưởng. ___ xưởng nói kín việc tới Tết. Đây là xưởng ___ chịu gặp.” (nói đúng số thật)",
"text": "Xưởng [tên nếu được phép], Ban Mê · bưu thiếp"
},
{
"id": "S03",
"part": "Diễn biến",
"sec": 30,
"what": "Trung cảnh Pum và thợ, Pum đưa bản vẽ.",
"say": "“Anh ơi, làm nhà cho chó mèo đặt ngoài hiên ở Ban Mê thì nên dùng ván gì cho khỏi ẩm?”",
"extra": "Quay dư 2–3 phút câu trả lời."
},
{
"id": "S04",
"part": "Diễn biến",
"sec": 24,
"what": "Thợ trả lời; cận tay thợ cầm các tấm ván mẫu.",
"say": "(lời thợ, chép đúng làm phụ đề)",
"text": "[ý chính thợ nói] · băng giấy"
},
{
"id": "S05",
"part": "Nút thắt",
"sec": 20,
"what": "Pum hỏi chuyện thời gian. Giữ nguyên phản ứng của Pum khi nghe số ngày.",
"say": "“Còn thời gian, làm cái này mất bao lâu anh?” (lời thợ, tiếng gốc)",
"vo": "“___ ngày. Mà Pum còn có 32 ngày, chưa tính xưởng nghỉ Tết.”"
},
{
"id": "S06",
"part": "Cao trào",
"sec": 16,
"what": "Thợ chỉ vào bản vẽ, góp ý một chỗ (cạnh bo tròn, chân kê, lỗ thông gió…).",
"say": "(lời thợ, tiếng gốc)",
"vo": "“Cái này Pum chưa nghĩ tới: ___.”",
"extra": "Xưởng ồn: lồng tiếng phần giải thích của Pum."
},
{
"id": "S07",
"part": "Kết",
"sec": 12,
"what": "Pum cảm ơn thợ, ra khỏi xưởng.",
"say": "“Xưởng nhận làm, nhưng phải chốt mẫu trước ___.”"
},
{
"id": "S08",
"part": "Mồi tập sau",
"sec": 8,
"what": "Pum mở điện thoại xem bình luận bình chọn.",
"say": "“Mà phiếu bình chọn còn đang sát lắm. Tập sau công bố.”",
"text": "Bạn muốn Pum hỏi thợ gì nữa? · hộp câu hỏi"
}
],
"cta": "Bạn muốn Pum hỏi thợ gì nữa?",
"caption": "Còn 32 ngày đến Tết, Pum đi tìm xưởng ở Ban Mê. Hỏi thợ ván gì chịu được mùa mưa, và nghe xong số ngày làm thì Pum hơi run. Bạn muốn hỏi gì thêm?",
"tags": "#thudicungpum #nhamoichoboss #xuonggo #buonmathuot",
"img": [
"o_xuong",
"o_cua"
],
"confirm": [
"Đã gọi bao nhiêu xưởng, bao nhiêu xưởng kín việc",
"Xưởng nào, thợ có đồng ý lên hình không",
"Số ngày làm thợ báo"
],
"len": "2:10"
},
{
"n": 8,
"date": "2027-01-08",
"title": "Bạn chọn mẫu [A/B], và Pum phải sửa một chỗ",
"voice": "tai_cho",
"goal": "Làm đúng mẫu người xem chọn, chốt gỗ và màu, đem bản vẽ ra xưởng. Lần đầu Pum hỏi người ở Ban Mê có muốn một căn không.",
"prep": "Ảnh chụp kết quả bình chọn thật (che tên nếu cần), 1–2 bình luận thật có lý do hay. Phiếu sát nhau thì nói đúng số, rồi Pum tự quyết cách làm. Mẫu gỗ, mẫu màu đặt cạnh từng bé.",
"drama": {
"hook": "Kết quả bình chọn, và nó sát hơn Pum nghĩ (chỉ nói nếu đúng).",
"mid": "Một bình luận chỉ ra điều Pum chưa tính, Pum phải sửa bản vẽ.",
"end": "Đặt cọc xong. Thợ bắt đầu cắt ván ngày ___."
},
"hooks": [
"___ phiếu. Và mẫu thắng là…",
"Bạn chọn mẫu [A/B], Pum làm theo, nhưng phải sửa một chỗ"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Màn hình bình luận cuộn nhanh, dừng ở con số.",
"vo": "“___ người bình chọn. Và mẫu thắng là…”",
"text": "Bạn chọn: mẫu [A/B] · băng hồng"
},
{
"id": "S02",
"part": "Vào chuyện",
"sec": 14,
"what": "Pum nói vào máy, cầm bản vẽ mẫu thắng.",
"say": "“___ phiếu cho mẫu ___. Ok, Pum làm theo bạn.”",
"text": "Còn 29 ngày · nhãn"
},
{
"id": "S03",
"part": "Nút thắt",
"sec": 24,
"what": "Ảnh chụp 1–2 bình luận thật có ý hay. Pum đọc to, gật gù.",
"say": "“Có bạn ___ nói một câu làm Pum giật mình: ___. Đúng thật.”",
"vo": "“Nên Pum sửa lại chỗ ___.”",
"text": "Bạn ___ góp ý: ___ · băng giấy"
},
{
"id": "S04",
"part": "Diễn biến",
"sec": 24,
"what": "Pum đặt mẫu gỗ, mẫu màu cạnh từng bé; boss ngửi hoặc nằm lên mẫu nếu có thật.",
"say": "“Màu này hợp với lông {m} nè… còn {c1} thì ___.”",
"text": "Gỗ: ___ · Màu: ___ · nhãn"
},
{
"id": "S05",
"part": "Cao trào",
"sec": 20,
"what": "Ở xưởng: Pum đưa bản vẽ đã sửa, thợ xem, ghi số. Cận tay ký hoặc nhắn xác nhận (không quay số tiền).",
"say": "“Chốt ___ màu ___. Cọc rồi nha anh.”",
"vo": "“Ngày ___ xưởng bắt đầu cắt.”",
"text": "Chốt: [gỗ + màu] · băng hồng"
},
{
"id": "S06",
"part": "Kết",
"sec": 12,
"what": "Pum ra khỏi xưởng, nhìn máy.",
"say": "“Từ giờ không đổi được nữa.”"
},
{
"id": "S07",
"part": "Mồi tập sau",
"sec": 10,
"what": "Pum vẫy tay.",
"say": "“Tập sau, mình vào xưởng coi người ta làm. À, ở Ban Mê mà boss nhà bạn cũng muốn một căn thì nhắn Pum nha.”",
"text": "Ở Ban Mê, boss nhà bạn có muốn một căn không? · hộp câu hỏi"
}
],
"cta": "Ở Ban Mê, boss nhà bạn có muốn một căn không?",
"caption": "___ phiếu, bạn chọn mẫu [A/B]. Một bình luận làm Pum phải sửa bản vẽ. Đã chốt ___ màu ___, xưởng cắt ván ngày ___. Bạn ở Ban Mê muốn một căn cho boss thì nhắn Pum nha.",
"tags": "#thudicungpum #nhamoichoboss #banchonpumthu #buonmathuot",
"img": [
"o_mauA"
],
"confirm": [
"Kết quả bình chọn thật",
"Bình luận góp ý có thật không, Pum sửa chỗ nào",
"Gỗ, màu đã chốt, ngày xưởng bắt đầu cắt"
],
"len": "1:48"
},
{
"n": 9,
"date": "2027-01-13",
"title": "Một ngày ở xưởng: tấm ván thành cái nhà",
"voice": "tai_cho",
"goal": "Cho người xem thấy nhà chắc nhờ đâu: cắt, ghép, bo cạnh, chống ẩm. Tập dễ xem vì có tiếng máy, mùn cưa, tay nghề thợ.",
"prep": "Đi xưởng cả buổi. Quay ít nhất 4 công đoạn. Một chi tiết nhìn rõ trên điện thoại để quay macro (mối ghép, cạnh bo tròn, lỗ thông gió, chân kê). Mang đèn nhỏ. Luôn bật máy: lỡ có sự cố thật thì có cảnh cho tập 10.",
"drama": {
"hook": "Lần đầu Pum thấy căn nhà của boss thành hình.",
"mid": "Một công đoạn khó, thợ phải làm lại hoặc Pum hiểu ra vì sao làm tay lâu.",
"end": "Hôm sau Pum quay lại và… (chỉ dùng nếu có sự cố thật; không thì: còn khâu sơn, thợ báo ___ ngày)."
},
"hooks": [
"Nhìn kỹ chỗ này một chút nha",
"Pum ở xưởng cả ngày để xem tấm ván này thành nhà"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Cận sát chi tiết đẹp nhất (mối ghép, cạnh bo).",
"text": "Nhìn kỹ chỗ này nha · băng hồng"
},
{
"id": "S02",
"part": "Hook",
"sec": 4,
"what": "Lùi máy chậm ra thấy cả khung nhà đang làm.",
"say": "“Đây là nhà của {c1}, {c2} và {m}. Lần đầu Pum thấy nó có hình.”"
},
{
"id": "S03",
"part": "Vào chuyện",
"sec": 14,
"what": "Ván nguyên tấm, thợ đo vạch.",
"vo": "“Còn 24 ngày. Sáng nay xưởng bắt đầu từ mấy tấm ván này.”",
"text": "Còn 24 ngày · nhãn"
},
{
"id": "S04",
"part": "Diễn biến",
"sec": 22,
"what": "Cắt ván, cận lưỡi cưa (an toàn), mùn cưa bay.",
"vo": "“Cắt theo bản vẽ, ___ tấm. Thợ đo lại 2 lần mới cắt.”"
},
{
"id": "S05",
"part": "Diễn biến",
"sec": 22,
"what": "Ghép khung: cận mối ghép, tay thợ.",
"say": "“Chỗ này là ___, để ___.”",
"text": "[tên mối ghép] · nhãn"
},
{
"id": "S06",
"part": "Nút thắt",
"sec": 22,
"what": "Công đoạn khó (bo cạnh, ghép gác lửng, khoan lỗ thông gió). Giữ nguyên nếu phải làm lại.",
"vo": "“Đây là chỗ mất thời gian nhất: ___. Làm máy thì nhanh, nhưng ___.”",
"text": "Chỗ khó nhất: ___ · băng giấy"
},
{
"id": "S07",
"part": "Cao trào",
"sec": 16,
"what": "Pum chạm tay vào cạnh đã bo, gõ thử vách.",
"say": "“Boss gặm cũng không bị dằm. Chắc ghê.”"
},
{
"id": "S08",
"part": "Kết",
"sec": 12,
"what": "Pum đứng cạnh khung nhà, cuối ngày.",
"say": "“Ngày mai còn ___ (sơn, lót đệm). Thợ hẹn ___ ngày nữa xong.”",
"text": "Bạn có để ý chi tiết này không? · hộp câu hỏi"
},
{
"id": "S09",
"part": "Mồi tập sau",
"sec": 8,
"what": "Màn hình đen, chữ.",
"vo": "“Nhưng hôm sau Pum quay lại xưởng thì…” (chỉ dùng nếu có sự cố thật)",
"text": "Tập sau · nhãn"
}
],
"cta": "Bạn có để ý chi tiết này không?",
"caption": "Một ngày ở xưởng Ban Mê, từ mấy tấm ván thành khung nhà cho 3 boss. Chỗ khó nhất là ___. Bạn có để ý chi tiết này không?",
"tags": "#thudicungpum #nhamoichoboss #xuonggo",
"img": [
"o_moighep",
"o_cua"
],
"confirm": [
"Chi tiết sẽ quay cận",
"Công đoạn khó nhất thật là gì",
"Ngày xưởng hẹn xong"
],
"len": "2:04"
},
{
"n": 10,
"date": "2027-01-17",
"title": "Bước này Pum làm chưa khéo",
"voice": "tai_cho",
"goal": "Kể một lần làm hỏng thật và cách sửa. Đây là tập có drama của series, nên chỉ làm khi chuyện xảy ra thật. Kể từ góc của Pum, không đổ lỗi cho thợ.",
"prep": "Chỉ dùng khi có lỗi thật: đo thiếu khi tính bề dày lông mèo, màu ra khác mẫu, cửa vướng chân tường, boss không chịu vào bản thử… Không dựng lại cảnh lỗi. Quay cảnh sửa.",
"drama": {
"hook": "Lỗi thật, quay đúng lúc phát hiện.",
"mid": "Sửa thì mất thêm ___ ngày, mà Tết thì không lùi.",
"end": "Sửa xong, nhưng có kịp Tết không? Ngày giao là ___."
},
"hooks": [
"Bước này Pum làm chưa khéo",
"Còn 20 ngày đến Tết, và Pum phát hiện mình đo sai"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Cảnh lỗi thật, quay đúng lúc phát hiện.",
"say": "(phản ứng thật)",
"text": "Bước này Pum làm chưa khéo · băng hồng"
},
{
"id": "S02",
"part": "Vào chuyện",
"sec": 16,
"what": "Pum ngồi xuống, nói vào máy, phía sau là chỗ lỗi.",
"say": "“Còn 20 ngày đến Tết. Và Pum phát hiện ___.”",
"text": "Còn 20 ngày · nhãn"
},
{
"id": "S03",
"part": "Diễn biến",
"sec": 28,
"what": "Cảnh trước đó (lấy từ clip cũ) và Pum kể chuyện gì xảy ra.",
"vo": "“Lúc đo, Pum quên ___ nên ___. Lỗi này là của Pum, không phải của thợ.”"
},
{
"id": "S04",
"part": "Nút thắt",
"sec": 24,
"what": "Pum và thợ đứng bàn cách sửa. Giữ tiếng gốc.",
"say": "“Giờ sửa sao anh?” (lời thợ, tiếng gốc)",
"vo": "“Sửa thì mất thêm ___ ngày. Mà Tết thì không chờ ai.”",
"text": "+___ ngày · băng giấy"
},
{
"id": "S05",
"part": "Cao trào",
"sec": 26,
"what": "Cảnh sửa: cắt lại, ghép lại, đo lại. Cận số đo mới.",
"say": "“Lần này đo 3 lần.”"
},
{
"id": "S06",
"part": "Kết",
"sec": 16,
"what": "Pum chỉ vào chỗ đã sửa.",
"say": "“Lần sau Pum sẽ ___.”",
"text": "Lần sau: [điều sẽ đổi] · bưu thiếp"
},
{
"id": "S07",
"part": "Mồi tập sau",
"sec": 10,
"what": "Lịch trên điện thoại, khoanh ngày giao.",
"vo": "“Xưởng hẹn giao ngày ___. Còn ___ ngày đến Tết. Kịp không? Tập sau biết.”",
"text": "Bạn có mẹo nào cho Pum không? · hộp câu hỏi"
}
],
"cta": "Bạn có mẹo nào cho Pum không?",
"caption": "Làm nhà cho boss mà, đâu phải lần nào cũng trơn tru. Lần này Pum ___, sửa mất thêm ___ ngày. Bạn có mẹo nào không?",
"tags": "#thudicungpum #nhamoichoboss #lamlai",
"fallback": "Không có sự cố thật: đổi thành tập “Pum nghĩ làm nhà mất ___ ngày, nhưng…”. Kỳ vọng phải do Pum xác nhận và có bằng chứng thực tế khác (số ngày thật, số công đoạn thật, chi tiết tốn công nhất). Nút thắt giữa tập dùng áp lực thời gian thật: còn ___ ngày, xưởng còn ___ việc. Cũng không có thì làm clip quan sát trong xưởng.",
"img": [
"o_cua"
],
"confirm": [
"Có sự cố thật không, chuyện gì",
"Sửa mất thêm mấy ngày, ngày giao mới"
],
"len": "2:04"
},
{
"n": 11,
"date": "2027-01-22",
"title": "Từ tờ giấy này… đến căn nhà này",
"voice": "long_tieng",
"goal": "Tập trước–sau: từ bản vẽ thành căn nhà thật. Tập này dễ được chia sẻ nhất, cũng là lúc nhiều người hỏi giá. Kể lại cả hành trình ngắn gọn để người mới xem cũng hiểu.",
"prep": "Đặt máy cố định ở cùng một góc cho bản phác giấy và thành phẩm. Lấy lại clip ở các tập trước để ghép đoạn giữa. Biển tên 3 bé đã khắc xong.",
"drama": {
"hook": "Hé lộ thành phẩm ngay trong 3 giây đầu.",
"mid": "Nhìn lại những lần suýt bỏ cuộc: đo {m}, nắng chiều, lỗi ở xưởng.",
"end": "Ngày mai chở về. Câu hỏi lớn nhất: boss có chịu vào không?"
},
"hooks": [
"Từ tờ giấy này…",
"38 ngày, từ một tờ giấy đến căn nhà này"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 3,
"what": "Bản phác trên giấy, máy cố định.",
"text": "Từ cái này… · băng hồng"
},
{
"id": "S02",
"part": "Hook",
"sec": 3,
"what": "Thành phẩm ở xưởng, đúng góc máy đó.",
"text": "…đến cái này · băng hồng"
},
{
"id": "S03",
"part": "Vào chuyện",
"sec": 14,
"what": "Pum đi vòng quanh căn nhà, chạm tay vào mái.",
"say": "“Còn 15 ngày đến Tết. Đây là nó.”",
"text": "Còn 15 ngày · nhãn"
},
{
"id": "S04",
"part": "Diễn biến",
"sec": 40,
"what": "Ghép nhanh từ các tập trước: chuồng cũ, đo boss, {m} bỏ chạy, nắng chiều, bình chọn, xưởng, lỗi và sửa.",
"vo": "“Nhớ hông. Cái chuồng cũ. {m} không cho đo. Nắng chiều làm Pum vẽ lại. ___ người chọn mẫu ___. Thợ cắt ván. Pum đo sai một chỗ. Và ___ ngày sau, nó ở đây.”"
},
{
"id": "S05",
"part": "Nút thắt",
"sec": 20,
"what": "Cận từng ô: ô {c1}, ô {c2}, gác {m}. Gắn biển tên từng bé.",
"vo": "“Ô này của {c1}, vừa đúng ___. Ô này của {c2}. Còn {m} có gác riêng, cao ___.”",
"text": "Ô của {c1} · Ô của {c2} · Gác của {m} · nhãn"
},
{
"id": "S06",
"part": "Cao trào",
"sec": 18,
"what": "Pum ngồi trước căn nhà, nói thật.",
"say": "“Điều Pum học được là ___.”",
"text": "[điều học được] · bưu thiếp"
},
{
"id": "S07",
"part": "Kết",
"sec": 12,
"what": "Pum cầm tấm biển tên, cười.",
"vo": "“Mà cái nhà đẹp tới đâu cũng vậy. Boss không vào là coi như thua.”"
},
{
"id": "S08",
"part": "Mồi tập sau",
"sec": 10,
"what": "Xe chở nhà rời xưởng.",
"say": "“Ngày mai chở về. Bạn đoán bé nào vào trước?”",
"text": "Bạn đoán bé nào vào trước? · hộp câu hỏi"
}
],
"cta": "Bạn đoán bé nào vào trước?",
"caption": "___ ngày, từ một tờ giấy đến căn nhà cho 3 boss. Mai Pum chở về, mà boss không vào là coi như thua. Bạn đoán bé nào vào trước?",
"tags": "#thudicungpum #nhamoichoboss #truocvasau",
"note": "Câu trả lời mẫu khi có người hỏi giá: “Pum đang ghi lại chi phí thật, sẽ nói rõ sau Tết nha.” Chỉ nói câu này khi chắc sẽ làm. Không báo giá trong bình luận trước khi có bảng giá thật.",
"img": [
"o_mauA2",
"bien_ten"
],
"confirm": [
"Tổng số ngày làm thật",
"Kích thước từng ô thật"
],
"len": "2:00"
},
{
"n": 12,
"date": "2027-01-27",
"title": "Boss gặp nhà mới. Pum đoán sai",
"voice": "tai_cho",
"goal": "3 boss gặp nhà mới lần đầu. Boss làm gì quay nấy, không ép. Đây là tập cảm xúc nhất series và là câu trả lời cho câu hỏi kéo từ tập 1.",
"prep": "Trước khi thả, Pum nói dự đoán vào máy (để so với chuyện xảy ra thật). Quay liên tục 10–15 phút, hai máy nếu được: một máy cố định toàn cảnh, một máy cầm tay. Dùng đồ ăn hay đồ chơi để làm quen thì nói rõ trong clip. Bố mẹ đồng ý lên hình thì giữ câu nói thật của bố hoặc mẹ.",
"drama": {
"hook": "Khoảnh khắc boss làm khác dự đoán của Pum.",
"mid": "Một bé không chịu vào, hoặc ba bé giành một ô (cái nào thật thì dùng).",
"end": "Ngày đầu là vậy. Một tuần sau mới biết căn nhà có ổn thật không."
},
"branches": [
"Boss vào ngay: “Pum nghĩ phải dỗ cả buổi… nhưng {c1} vào trong ___ giây”",
"Boss chê, không vào: “Pum nghĩ boss sẽ mê ngay… nhưng {m} chỉ đứng ngửi” (giữ nguyên, rất thật và hay)",
"Ba boss giành nhau: “Pum làm 3 ô… nhưng cả 3 chen vào 1 ô”"
],
"hooks": [
"Pum đoán ___ vào trước. Pum đoán sai",
"38 ngày làm nhà, và đây là phản ứng của boss"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Khoảnh khắc boss làm khác điều Pum đoán (cắt từ giữa tập lên đầu).",
"say": "(phản ứng thật)",
"text": "Pum đoán sai · băng hồng"
},
{
"id": "S02",
"part": "Vào chuyện",
"sec": 16,
"what": "Nhà mới đặt đúng góc, chưa có boss. Pum đứng cạnh.",
"say": "“Còn 10 ngày đến Tết. Nhà về rồi. Pum đoán ___ sẽ vào trước, vì ___.” (nói TRƯỚC khi thả)",
"text": "Pum đoán: [A] · bưu thiếp"
},
{
"id": "S03",
"part": "Diễn biến",
"sec": 28,
"what": "Thả boss. Máy cố định quay toàn cảnh, máy cầm tay theo từng bé.",
"vo": "“Mở cửa nè.”",
"extra": "Không cắt trong 2 phút đầu."
},
{
"id": "S04",
"part": "Nút thắt",
"sec": 30,
"what": "Bé không vào / giành ô / ngửi rồi bỏ đi (đúng chuyện xảy ra). Pum ngồi im chờ.",
"say": "(phản ứng thật)",
"vo": "“Đây là lúc Pum hơi hoảng. ___”",
"text": "Thực tế: [B] · băng hồng"
},
{
"id": "S05",
"part": "Cao trào",
"sec": 30,
"what": "Từng bé làm quen dần: {m} kiểm tra gác, {c1} nằm thử ô. Cảnh đẹp nhất giữ lâu.",
"vo": "“Phải ___ phút sau, ___ mới ___.”"
},
{
"id": "S06",
"part": "Kết",
"sec": 18,
"what": "Bố hoặc mẹ đi ra xem (nếu đồng ý), Pum ngồi cạnh nhà.",
"say": "“Vậy là ___.” (lời bố mẹ nếu có, tiếng gốc)"
},
{
"id": "S07",
"part": "Mồi tập sau",
"sec": 10,
"what": "Cảnh đêm: căn nhà dưới đèn hiên, có bé nằm bên trong (nếu có).",
"vo": "“Ngày đầu là vậy. Nhưng một tuần sau mới biết nó có ổn thật không.”",
"text": "Bạn đoán đúng chưa? · hộp câu hỏi"
}
],
"cta": "Bạn đoán đúng chưa?",
"caption": "Pum đoán ___ vào trước. Pum đoán sai. Phải ___ phút sau ___ mới ___. Bạn đoán đúng chưa?",
"tags": "#thudicungpum #nhamoichoboss #chomeo #phanungboss",
"note": "Không viết sẵn lời cho bố mẹ. Nếu cả ba bé không vào trong ngày đầu, giữ nguyên, đó là chuyện thật và tập 13 sẽ kể tiếp.",
"img": [
"o_tha",
"bien_ten"
],
"confirm": [
"Ngày nhận nhà thật",
"Bố mẹ có lên hình không",
"Phản ứng thật của từng bé"
],
"len": "2:16"
},
{
"n": 13,
"date": "2027-02-03",
"title": "Một tuần sau: Pum nói thật về căn nhà này",
"voice": "tai_cho",
"goal": "Sau 1 tuần dùng thật, Pum nói một điều thích và một điều chưa ưng. Người đang tính đặt nhà sẽ tin tập này nhất. Biển tên Ổ Mê nhỏ xuất hiện tự nhiên trên cửa.",
"prep": "7 ngày quan sát thật: mỗi ngày quay 1 clip 10 giây lúc boss dùng nhà (nhờ bố mẹ quay giúp nếu Pum không ở đó). Ghi lại một điều thích và một điều chưa ưng.",
"drama": {
"hook": "Có một điều Pum chưa ưng, và Pum nói thẳng.",
"mid": "Ngày ___ có chuyện bất ngờ (bé đổi ô, mưa tạt, lông kẹt khe…, chỉ khi có thật).",
"end": "Ngày mai giao thừa. 3 bé đón Tết đầu tiên trong nhà mới."
},
"hooks": [
"Một tuần sau, có một chuyện Pum chưa ưng",
"Căn nhà này hợp boss nào? Pum nói thật"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Cảnh điều chưa ưng (lông bám khe, nước đọng…).",
"say": "“Một tuần rồi. Và có một chuyện Pum chưa ưng.”",
"text": "Một tuần sau · băng hồng"
},
{
"id": "S02",
"part": "Vào chuyện",
"sec": 20,
"what": "Ghép 7 clip 10 giây theo ngày, chữ ngày trên từng clip.",
"vo": "“Pum nhờ bố mẹ mỗi ngày quay giùm một đoạn. Ngày 1 ___. Ngày 3 ___. Ngày 5 ___.”",
"text": "Ngày 1 · 2 · 3… · nhãn"
},
{
"id": "S03",
"part": "Diễn biến",
"sec": 22,
"what": "Cận điều Pum thích (ví dụ {m} nằm gác mỗi chiều).",
"say": "“Pum thích nhất là ___.”",
"text": "Pum thích: ___ · băng giấy"
},
{
"id": "S04",
"part": "Nút thắt",
"sec": 24,
"what": "Chuyện bất ngờ trong tuần (nếu có thật). Không có thì bỏ cảnh này.",
"vo": "“Ngày ___ thì ___.”"
},
{
"id": "S05",
"part": "Nút thắt",
"sec": 22,
"what": "Cảnh điều chưa ưng.",
"say": "“Còn chưa ưng là ___. Nếu làm lại, Pum sẽ ___.”",
"text": "Chưa ưng: ___ · băng giấy"
},
{
"id": "S06",
"part": "Cao trào",
"sec": 18,
"what": "Pum nhìn máy, cạnh căn nhà có biển tên Ổ Mê nhỏ.",
"say": "“Nên nếu nhà bạn ___ thì kiểu này hợp. Còn nếu ___ thì chưa chắc.”",
"text": "Hợp nếu bạn ___ · băng hồng"
},
{
"id": "S07",
"part": "Mồi tập sau",
"sec": 10,
"what": "Pum treo câu đối hoặc cành mai cạnh căn nhà.",
"say": "“Mai là giao thừa. Tết đầu tiên của tụi nhỏ trong nhà mới.”",
"text": "Boss nhà bạn hợp kiểu nào? · hộp câu hỏi"
}
],
"cta": "Boss nhà bạn hợp kiểu nào?",
"caption": "Sau 7 ngày, ___ gần như không rời căn nhà mới. Nhưng có một chuyện Pum chưa ưng: ___. Boss nhà bạn hợp kiểu nào?",
"tags": "#thudicungpum #nhamoichoboss #reviewthat",
"img": [
"o_meonam",
"bien_ten"
],
"confirm": [
"Một điều thích, một điều chưa ưng",
"Chuyện bất ngờ trong tuần (nếu có)"
],
"len": "2:00"
},
{
"n": 14,
"date": "2027-02-05",
"title": "Giao thừa trong nhà mới",
"voice": "khong_loi",
"goal": "Tập cuối trước Tết, nhẹ nhàng, khép lại lời hứa ở tập 1. Không bán gì. Cuối tập hé lộ phần sau Tết.",
"prep": "Quay thật trong những ngày cận Tết: mai, quất, đèn lồng cạnh nhà boss; mèo nằm trên mái; bố hoặc mẹ ngồi cạnh boss nếu đồng ý; khoảnh khắc giao thừa nếu kịp. Không kịp quay giao thừa thì đổi chữ trên hình thành ngày quay thật.",
"drama": {
"hook": "Lời hứa ở tập 1 đã làm được.",
"mid": "Đặt cạnh nhau: cái chuồng cũ ngày 15/12 và căn nhà đêm giao thừa.",
"end": "Sau Tết, đến lượt boss nhà bạn."
},
"hooks": [
"53 ngày trước, Pum hứa một chuyện",
"Giao thừa đầu tiên trong nhà mới"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 5,
"what": "Màn hình chia đôi: chuồng cũ (tập 1) và nhà mới đêm giao thừa.",
"text": "53 ngày trước · đêm nay · băng hồng"
},
{
"id": "S02",
"part": "Diễn biến",
"sec": 10,
"what": "Tấm 1: góc nhà boss trang trí Tết, bố cục gọn.",
"text": "Gửi bạn một góc nhà mới của boss · bưu thiếp"
},
{
"id": "S03",
"part": "Diễn biến",
"sec": 10,
"what": "Tấm 2: cận biển tên từng bé, có cành mai."
},
{
"id": "S04",
"part": "Diễn biến",
"sec": 12,
"what": "Tấm 3: bố hoặc mẹ ngồi cạnh boss (nếu đồng ý), hoặc Pum."
},
{
"id": "S05",
"part": "Cao trào",
"sec": 15,
"what": "Tấm 4: cả 3 bé, giữ lâu. Tiếng pháo hoặc tiếng nhà vang lên nếu có.",
"text": "Ban Mê · [ngày thật] · bưu thiếp"
},
{
"id": "S06",
"part": "Mồi tập sau",
"sec": 10,
"what": "Chữ trên nền tối.",
"text": "Sau Tết: đến lượt boss nhà bạn · băng hồng"
}
],
"cta": "Chúc boss nhà bạn một năm thật êm",
"caption": "53 ngày trước Pum hứa làm nhà mới cho 3 boss trước Tết. Đêm nay tụi nhỏ ngủ trong đó. Chúc nhà bạn và boss một năm thật êm. Sau Tết, đến lượt boss nhà bạn.",
"tags": "#thudicungpum #nhamoichoboss #tet2027",
"img": [
"o_hoamai",
"o_co"
],
"confirm": [
"Ngày quay thật"
],
"len": "1:02"
},
{
"n": 15,
"date": "2027-02-16",
"title": "Đến lượt boss nhà bạn",
"voice": "tai_cho",
"goal": "Mời người xem ở Đắk Lắk kể chuyện boss nhà mình để được làm nhà. Số người tham gia là con số quan trọng nhất để biết có nên làm Ổ Mê thật không.",
"prep": "Chốt thể lệ trước khi đăng (bên dưới). Ghim bình luận có đủ thể lệ. Lưu ảnh màn hình toàn bộ bài dự thi lúc chốt.",
"rules": [
"Ai: người xem có boss, sống ở [BMT và các huyện Đắk Lắk Pum đi được].",
"Cách tham gia: bình luận ảnh boss và kể một câu vì sao boss cần nhà mới.",
"Tiêu chí chọn công khai: [câu chuyện thật, góc nhà phù hợp, chủ nhà đồng ý quay].",
"Ai chọn: [Pum, hoặc Pum + bố mẹ]. Không bốc thăm ẩn, không chọn người quen trừ khi nói rõ.",
"Phần quà: [làm miễn phí / tặng phần công / giảm %], chủ nhà đồng ý lên hình.",
"Hạn: [ngày giờ chốt]."
],
"drama": {
"hook": "Sau Tết, 3 bé nhà Pum ra sao.",
"mid": "Trong Tết có ___ tin nhắn hỏi làm nhà (nói số thật). Pum không làm hết được.",
"end": "Chọn 1 nhà. Kết quả công bố ngày ___."
},
"hooks": [
"Sau Tết, 3 boss nhà Pum giờ ra sao",
"Tết vừa rồi có ___ người nhắn Pum cùng một câu"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Cảnh 3 bé sau Tết trong nhà mới.",
"say": "“Ăn Tết xong, tụi nó vẫn ở đây.”",
"text": "Sau Tết · băng hồng"
},
{
"id": "S02",
"part": "Vào chuyện",
"sec": 16,
"what": "Pum ngồi cạnh nhà, nói vào máy.",
"say": "“Tết vừa rồi có ___ người nhắn Pum: làm cho boss nhà em một cái được không.” (số thật)"
},
{
"id": "S03",
"part": "Nút thắt",
"sec": 14,
"what": "Cận màn hình tin nhắn (che tên, che ảnh đại diện).",
"vo": "“Pum không làm hết được. Nên Pum làm thế này.”"
},
{
"id": "S04",
"part": "Diễn biến",
"sec": 24,
"what": "Thể lệ trên nền giấy, Pum đọc từng dòng.",
"say": "“Bạn ở Đắk Lắk, có boss. Bình luận ảnh boss và kể một câu vì sao bé cần nhà mới. Pum chọn một nhà theo ___.”",
"text": "[Ai · cách tham gia · tiêu chí · hạn] · băng giấy"
},
{
"id": "S05",
"part": "Cao trào",
"sec": 12,
"what": "Pum cạnh căn nhà đã làm.",
"say": "“Pum sẽ tới đo, vẽ, ra xưởng, y như 14 tập vừa rồi.”"
},
{
"id": "S06",
"part": "Mồi tập sau",
"sec": 10,
"what": "Pum chỉ xuống phần bình luận.",
"say": "“Hạn ___. Công bố ngày ___. Tới lượt boss nhà bạn.”",
"text": "Bình luận ảnh boss + 1 câu nha · hộp câu hỏi"
}
],
"cta": "Bình luận ảnh boss + 1 câu nha",
"caption": "Sau Tết, Pum sẽ làm một căn cho boss nhà bạn ở Đắk Lắk. Bình luận ảnh boss và kể một câu, hạn [ngày]. Thể lệ ở bình luận ghim.",
"tags": "#thudicungpum #nhamoichoboss #buonmathuot #daklak",
"img": [
"o_2cho"
],
"confirm": [
"Số tin nhắn thật trong Tết",
"Phạm vi khu vực, phần quà, người chọn, hạn chót"
],
"len": "1:20"
},
{
"n": 16,
"date": "2027-03-08",
"title": "Nhà thứ hai, và cái tên Ổ Mê",
"voice": "tai_cho",
"goal": "Làm nhà thật cho người được chọn, kể đủ hành trình rút gọn. Cuối tập, lần đầu Pum nói tên Ổ Mê: từ giờ Pum nhận làm nhà cho boss ở Ban Mê.",
"prep": "Bình luận gốc của người được chọn (che thông tin nếu họ muốn), đồng ý quay nhà và boss của họ, đoạn đo, đoạn xưởng, đoạn lắp, phản ứng boss thật. Lời chủ nhà giữ tiếng gốc.",
"drama": {
"hook": "Bình luận được chọn, và câu chuyện của boss nhà họ.",
"mid": "Nhà khách khác hẳn nhà bố mẹ Pum: ___ (góc hẹp, chung cư, boss lớn tuổi…).",
"end": "Biển tên Ổ Mê lần đầu lộ diện. Tập sau: nhà của ai?"
},
"hooks": [
"Trong ___ bình luận, Pum chọn câu chuyện này",
"Bạn kể chuyện boss, lần này Pum làm thật"
],
"shots": [
{
"id": "S01",
"part": "Hook",
"sec": 4,
"what": "Ảnh chụp bình luận được chọn, phóng to câu kể.",
"vo": "“Trong ___ bình luận, câu này làm Pum dừng lại.”",
"text": "Bạn kể: [câu chuyện ngắn] · băng hồng"
},
{
"id": "S02",
"part": "Vào chuyện",
"sec": 18,
"what": "Pum gặp chủ nhà và boss (đã đồng ý).",
"say": "“Chào ___, Pum tới đo nhà cho ___ nè.”"
},
{
"id": "S03",
"part": "Diễn biến",
"sec": 26,
"what": "Đo boss, đo góc nhà khách. Chủ nhà kể thêm (tiếng gốc).",
"say": "(lời chủ nhà, tiếng gốc)",
"vo": "“Bé ___ tuổi, ___.”"
},
{
"id": "S04",
"part": "Nút thắt",
"sec": 24,
"what": "Chỗ khó của nhà khách (góc hẹp, chung cư, bậc cầu thang…), Pum tính lại.",
"vo": "“Nhà này khác hẳn nhà bố mẹ Pum: ___. Nên lần này phải ___.”",
"text": "Khó: ___ · băng giấy"
},
{
"id": "S05",
"part": "Diễn biến",
"sec": 30,
"what": "Ghép nhanh: bản vẽ, xưởng, cắt, ghép.",
"vo": "“Lần thứ hai, Pum đỡ run hơn. Xưởng ___ làm trong ___ ngày.”"
},
{
"id": "S06",
"part": "Cao trào",
"sec": 34,
"what": "Lắp và thả boss. Phản ứng thật, chủ nhà nói một câu nếu đồng ý.",
"say": "(lời chủ nhà, tiếng gốc)",
"text": "[kết quả] · băng hồng"
},
{
"id": "S07",
"part": "Kết",
"sec": 20,
"what": "Pum ngồi với chủ nhà, nhìn boss trong nhà mới.",
"say": "“Từ căn nhà cho 3 bé nhà bố mẹ, giờ là căn thứ hai.”"
},
{
"id": "S08",
"part": "Mồi tập sau",
"sec": 14,
"what": "Cận biển tên Ổ Mê trên căn nhà, rồi Pum vẫy tay.",
"say": "“Từ giờ Pum làm những căn như vầy dưới tên Ổ Mê. Boss mê ổ mới. Căn tiếp theo, nhà bạn nha.”",
"text": "Ổ Mê · Boss mê ổ mới · logo nâu, nền kem"
}
],
"cta": "Muốn một căn, nhắn Pum hoặc ghé [kênh Ổ Mê]",
"caption": "Cảm ơn [tên chủ nhà] đã kể chuyện [tên boss]. Từ nay Pum làm những căn như vậy dưới tên Ổ Mê, cho boss ở Ban Mê. Muốn một căn, nhắn Pum hoặc ghé [kênh Ổ Mê].",
"tags": "#thudicungpum #ome #bossmeomoi #buonmathuot",
"note": "Cảnh cuối là chỗ duy nhất dùng nhận diện nâu–kem của Ổ Mê trong khung hình Pum. Từ tập này, nội dung bán hàng (bảng giá, mẫu, đặt lịch đo) chuyển sang [kênh hoặc trang Ổ Mê riêng].",
"img": [
"bien_ten",
"logo_go"
],
"confirm": [
"Kênh Ổ Mê riêng",
"Bảng giá và mức cọc",
"Chỗ khó thật của nhà khách"
],
"len": "2:50"
}
],

tasks: [
  {w:"Tuần này · 10–14/12", items:[
    {id:"t01", t:"Chốt series đăng ở kênh nào", how:"Kênh \"Thử đi cùng Pum\" hiện có (khuyên dùng: có sẵn người xem) hay kênh mới. Chọn xong ghi vào Cài đặt."},
    {id:"t02", t:"Nhập tên, giống, tuổi, tính cách 3 boss", how:"Mở Cài đặt ở trang này. Tên nhập vào sẽ tự thay vào mọi kịch bản."},
    {id:"t03", t:"Xin bố mẹ đồng ý quay ở nhà và có lên hình không", how:"Nói rõ: quay góc nhà, không lộ số nhà; bố mẹ có thể chỉ lên tiếng, không lên mặt."},
    {id:"t04", t:"Chốt lịch có mặt ở Ban Mê", how:"Gợi ý 3 đợt: đợt 1 quay tập 1–5 và đi gặp xưởng (13–20/12); đợt 2 ở xưởng, quay tập 7–10 (8–17/1); đợt 3 nhận nhà, thả boss, Tết (22/1–8/2). Ngoài đợt, nhờ bố mẹ quay clip 10 giây mỗi ngày."},
    {id:"t05", t:"Chuẩn bị đồ quay", how:"Mic cài áo 2 người, chân máy hoặc kẹp, thước dây vải, thước cuộn 5 m, sổ + bút dạ, bánh thưởng boss."}
  ]},
  {w:"Đợt 1 · 13–20/12", items:[
    {id:"t11", t:"Quay tập 1 và 2 trong một buổi", how:"Buổi sáng ánh sáng dịu. Quay chuồng cũ trước, rồi từng boss. Mỗi cảnh quay dư gấp 2–3 lần."},
    {id:"t12", t:"Quay tập 3: đo boss", how:"Đo 4 số mỗi boss, ghi to lên sổ. Giữ nguyên đoạn boss không chịu đứng yên."},
    {id:"t13", t:"Ghi 3 điều Pum tưởng (cho tập 4) TRƯỚC khi tìm hiểu", how:"Viết tay vào sổ, chụp lại có ngày giờ."},
    {id:"t14", t:"Quay tập 5: góc đặt nhà", how:"Đo rộng, sâu, cao; quay lúc nắng chiều; time-lapse 30 giây vệt nắng."},
    {id:"t15", t:"Gọi 3 xưởng trong danh sách, hẹn đến xem", how:"Dùng tin nhắn mẫu ở mục Xưởng. Hỏi đủ 8 câu, ghi lại câu trả lời vào thẻ từng xưởng."},
    {id:"t16", t:"Phác 2 mẫu A và B đúng kích thước", how:"Dùng số đo tập 3 và góc tập 5. Có thể nhờ skill Ổ Mê thiết kế nhà boss dựng mockup."}
  ]},
  {w:"Trước 8/1 · chốt xưởng", items:[
    {id:"t21", t:"Đăng tập 6, ghim bình luận giờ chốt phiếu", how:"Chốt phiếu sau 4–5 ngày. Chụp màn hình lúc chốt."},
    {id:"t22", t:"Chọn 1 xưởng, nhận báo giá bằng văn bản", how:"So 2–3 báo giá theo cùng bản vẽ. Hỏi rõ ngày giao chậm nhất và lịch nghỉ Tết của xưởng."},
    {id:"t23", t:"Đặt cọc, hẹn ngày giao chậm nhất 22/1", how:"Ghi trong tin nhắn Zalo: kích thước, vật liệu, màu, ngày giao, được quay trong xưởng."},
    {id:"t24", t:"Đặt khắc biển tên 3 boss", how:"Gỗ hoặc mica khắc laser, logo Ổ Mê nhỏ ở góc. Xem mục Xưởng, nhóm Biển tên."}
  ]},
  {w:"Đợt 2 · 8–17/1 · ở xưởng", items:[
    {id:"t31", t:"Quay tập 7 với thợ", how:"Xin đồng ý trước, cài mic cho thợ. Không quay bảng giá."},
    {id:"t32", t:"Quay tập 9: một chi tiết đẹp", how:"Macro, có đèn, lấy nét chuẩn."},
    {id:"t33", t:"Luôn bật máy khi ở xưởng", how:"Để nếu có sự cố thật thì có cảnh cho tập 10. Không có thì dùng phương án thay thế."},
    {id:"t34", t:"Đăng tập 8 với kết quả bình chọn thật", how:"Bắt đầu ghi danh sách chờ từ người nhắn."}
  ]},
  {w:"Đợt 3 · 22/1–8/2 · nhận nhà và Tết", items:[
    {id:"t41", t:"Quay thành phẩm ở xưởng (tập 11)", how:"Đặt máy đúng góc đã quay bản phác."},
    {id:"t42", t:"Chở nhà về, thả boss (tập 12)", how:"Nói dự đoán trước khi thả. Hai máy. Quay liên tục 10–15 phút."},
    {id:"t43", t:"7 ngày quan sát (tập 13)", how:"Mỗi ngày 1 clip 10 giây. Ghi lại một điều thích, một điều chưa ưng."},
    {id:"t44", t:"Quay 4 tấm bưu thiếp Tết (tập 14)", how:"Cảnh tĩnh, chậm. Ghi ngày quay thật."}
  ]},
  {w:"Sau Tết · 15/2–31/3", items:[
    {id:"t51", t:"Chốt thể lệ minigame, đăng tập 15", how:"Thể lệ có trong kịch bản tập 15."},
    {id:"t52", t:"Chọn bài dự thi theo tiêu chí công khai", how:"Đăng kết quả trong bình luận ghim, kèm lý do."},
    {id:"t53", t:"Gửi bảng giá 3 gói cho danh sách chờ, nhận cọc", how:"Ổ Mẫu, Nội thất kiêm nhà, Ổ Đôi. Ghi số cọc vào mục Thị trường."},
    {id:"t54", t:"Quay và đăng tập 16, mở kênh Ổ Mê", how:"Từ đây nội dung bán hàng sang kênh Ổ Mê."}
  ]}
],

xuong: [
  {g:"Xưởng gỗ, nội thất", name:"Đinh Phan Tây Nguyên", role:"Làm thân nhà. Xưởng trực tiếp, nói rõ dùng ván chống ẩm, hợp nhà đặt ngoài hiên.", addr:"185 Lý Thái Tổ, P. Tân An, Buôn Ma Thuột", phone:"0947 85 0022", zalo:true, src:"https://dinhphantaynguyen.com/noi-that-buon-ma-thuot/", pick:true},
  {g:"Xưởng gỗ, nội thất", name:"Nội thất Tuấn Dũng", role:"Làm thân nhà bằng gỗ tự nhiên. Có xưởng sản xuất riêng ở Cư Ê Bur.", addr:"Showroom 261 Trần Phú · Xưởng 54/5 Đường A4, Buôn Đung, Cư Ê Bur", phone:"0905 196 906", src:"http://noithattuandungbmt.com/"},
  {g:"Xưởng gỗ, nội thất", name:"DT Furniture", role:"Gỗ óc chó, nội thất cao cấp. Hợp dòng Phòng boss và B2B sau này hơn là căn thử đầu tiên.", addr:"40/4/16 Vạn Xuân, P. Tân Thành, Buôn Ma Thuột", phone:"0911 320 707", src:"https://noithatbmt.vn/"},
  {g:"Biển tên, khắc, mica", name:"Quảng cáo Kiến Vàng", role:"Biển tên boss, logo khắc, chữ mica. Có xưởng sản xuất ở Thành Nhất.", addr:"Lô A1-5 Khu đấu giá Phan Bội Châu, P. Thành Nhất · Xưởng: Khối 7, P. Thành Nhất", phone:"0917 888 381", zalo:true, src:"https://yellowpages.vn/pdetail/1187764548/mặt-dựng-alu-nhôm-kính.html", pick:true},
  {g:"Biển tên, khắc, mica", name:"Quảng cáo DALA", role:"Chữ nổi mica, biển hiệu. Phương án dự phòng cho biển tên.", addr:"166 Nguyễn Thị Minh Khai, Buôn Ma Thuột", phone:"0908 903 345", zalo:true, src:"https://www.yellowpages.vn/pdetail/1188027543/thi-công-chữ-nổi-mica.html"},
  {g:"Đệm, nệm", name:"Judy Drap (chi nhánh BMT)", role:"Hỏi may đệm lót và vỏ đệm tháo giặt theo kích thước ô nhà. Chưa rõ có nhận may theo kích thước không.", addr:"62 Y Jut, Buôn Ma Thuột", phone:"0857 47 56 56", zalo:true, src:"https://www.yellowpages.vn/class/489241/nệm-đệm-ở_đắk-lắk.html"},
  {g:"Vật liệu", name:"Gỗ Lạng Buôn Ma Thuột", role:"Veneer gỗ. Chỉ cần nếu muốn mặt gỗ tự nhiên trên ván công nghiệp.", addr:"131 Phan Huy Chú, P. Khánh Xuân, Buôn Ma Thuột", phone:"0262 3827 165", src:"https://trangvangvietnam.com/products/11376/ghép-hình-hoa-văn.html"}
],
xuongNote:"Địa chỉ lấy từ trang web và danh bạ, chưa kiểm tra tại chỗ. Tên phường có thể đã đổi sau đợt sáp nhập 2025. Gọi trước khi đến. Đây là danh sách để bắt đầu hỏi, không phải lời bảo đảm chất lượng.",
ask:[
  "Xưởng có nhận làm nhà cho chó mèo cỡ ___ x ___ x ___ cm không? Làm 1 cái được không?",
  "Đặt ngoài hiên ở Ban Mê thì nên dùng ván gì cho khỏi ẩm, phồng (MDF chống ẩm, gỗ thông, gỗ cao su…)?",
  "Cạnh và góc bo tròn được không, để boss gặm không bị dằm?",
  "Sơn hoặc dầu phủ nào an toàn cho thú, ít mùi?",
  "Kê chân cao bao nhiêu để không thấm nước khi mưa tạt?",
  "Nhận đơn trước Tết đến ngày nào? Xưởng nghỉ Tết từ ngày nào? Giao chậm nhất ngày nào?",
  "Báo giá theo bản vẽ bằng văn bản (Zalo) được không, cọc bao nhiêu?",
  "Pum có thể quay video trong xưởng và quay anh thợ không (không quay bảng giá)?"
],
zaloMsg:"Chào anh/chị, em là Pum, đang làm một căn nhà cho 2 chó và 1 mèo ở nhà bố mẹ em ở Ban Mê, kích thước khoảng ___ x ___ x ___ cm, đặt ngoài hiên. Em gửi bản phác kèm theo. Xưởng mình nhận làm 1 cái không, dùng ván gì cho khỏi ẩm, và giao trước 22/1 được không ạ? Em cũng muốn xin quay vài cảnh trong xưởng để làm video, không quay bảng giá. Em cảm ơn.",

ctx: [
  {k:"o_chuongcu", c:"Chuồng gỗ cũ, cửa vòm, ổ rơm: kiểu chi tiết cần tìm cho tập 1."},
  {k:"o_2cho", c:"Hai chó trong sân nhà: khung hình gợi ý cho tập 2, quay ngang tầm mắt boss."},
  {k:"o_meo", c:"Mèo lông dài: quay cận lông dưới ánh cửa sổ cho {m}."},
  {k:"o_meo2", c:"Mèo lông dài ngồi trên cao: kiểu cảnh cần cho tập 4."},
  {k:"o_doboss", c:"Thước dây: cận tay cầm thước cho cảnh mở tập 3."},
  {k:"o_dovan", c:"Đo và kẻ ván: cảnh cận cho tập 5 và đoạn quá trình tập 11."},
  {k:"o_mauA", c:"Nhà gỗ hiện đại cho chó nhỏ: hướng tham khảo cho mẫu A."},
  {k:"o_mauA2", c:"Nhà gỗ đặt trong nhà, cạnh ghế: cảm giác \"nội thất kiêm nhà\"."},
  {k:"o_mauB", c:"Mèo lông dài trên bậu: mèo thích chỗ cao, nên nhà cần có gác."},
  {k:"o_xuong", c:"Đống ván trong xưởng: cảnh mở tập 7, ánh sáng xưởng thường tối, cần đèn."},
  {k:"o_cua", c:"Thợ cắt gỗ bằng máy cưa: xưởng ồn, nên lồng tiếng phần giải thích."},
  {k:"o_moighep", c:"Mối ghép đuôi én cận sát: kiểu chi tiết đẹp cho tập 9."},
  {k:"o_tha", c:"Chó nằm cạnh nhà gỗ mới: khung hình gợi ý cho tập 12."},
  {k:"o_meonam", c:"Mèo cuộn trong ổ: cảnh \"điểm thích\" cho tập 13."},
  {k:"o_dem", c:"Ổ đệm: tham khảo đệm lót tháo giặt cho từng ô."},
  {k:"o_hoamai", c:"Hoa mai: tấm bưu thiếp Tết, tập 14."},
  {k:"o_co", c:"Cờ và đèn lồng: cảnh Tết nền cho tập 14."},
  {k:"bien_ten", c:"Biển tên boss có logo Ổ Mê (mockup): xuất hiện từ tập 11."},
  {k:"logo_go", c:"Logo Ổ Mê khắc chìm trên gỗ (mockup): cảnh cuối tập 16."}
],
ctxNote:"Ảnh minh hoạ lấy từ Unsplash (dùng miễn phí) và mockup Ổ Mê. Không phải nhà bố mẹ Pum, chỉ để hình dung khung hình và ánh sáng.",

market: {
  lead:"Ngưỡng đi tiếp: khoảng 50 người vào danh sách chờ và khoảng 10 cọc thật trước 31/3/2027.",
  m:[
    {k:"view", name:"Lượt xem trung bình mỗi tập", how:"Số liệu TikTok", good:"≥ 5.000"},
    {k:"save", name:"Tỷ lệ lưu + chia sẻ (%)", how:"(Lưu + chia sẻ) / lượt xem", good:"≥ 3%"},
    {k:"local", name:"Bình luận nhắc Ban Mê, BMT, Đắk Lắk", how:"Đếm tay", good:"≥ 50"},
    {k:"dm", name:"Tin nhắn hỏi làm nhà", how:"TikTok, Zalo", good:"≥ 20"},
    {k:"wait", name:"Danh sách chờ", how:"Có tên, số, khu vực", good:"≥ 30 · đi tiếp ≥ 50"},
    {k:"entry", name:"Bài dự thi minigame", how:"Bình luận hợp lệ tập 15", good:"đi tiếp ≥ 30"},
    {k:"deposit", name:"Cọc đặt lịch đo", how:"Tiền cọc thật đã nhận", good:"đi tiếp ≥ 10"}
  ],
  read:[
    "Đạt cả hai ngưỡng 31/3: đi tiếp theo phương án kinh doanh Ổ Mê.",
    "Nhiều xem và lưu nhưng ít người ở Đắk Lắk: nhu cầu nội dung có, nhu cầu tại chỗ chưa chắc. Thử gói gửi xa hoặc nhà lắp sẵn trước khi mở xưởng.",
    "Nhiều tin nhắn nhưng ít cọc: giá hoặc niềm tin là điểm nghẽn. Hỏi lại 10 người đã nhắn lý do chưa cọc.",
    "Dưới ngưỡng tốt ở hết tập 14: dừng, giữ series như nội dung kênh Pum, chưa đầu tư thêm."
  ],
  note:"Các số là ngưỡng gợi ý cho thị trường cỡ Buôn Ma Thuột, chưa dựa trên số liệu kênh thật. Điều chỉnh sau tập 5."
}
};
