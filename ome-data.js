/* Dữ liệu series "Nhà mới cho boss" (Thử đi cùng Pum × Ổ Mê).
   {c1} {c2} {m} = tên 2 chó và mèo, Pum nhập trong mục Cài đặt. ___ = số thật, quay xong mới điền. [ ] = Pum cần xác nhận. */
window.OME = {
series: "Nhà mới cho boss",
sub: "Thử đi cùng Pum × Ổ Mê · 15/12 – 8/3",
tet: "2027-02-06",

rules: [
  "Không dàn dựng sự cố, không bịa phản ứng của boss hay lời bố mẹ. Thấy sao quay vậy.",
  "Chỗ ___ là số thật hoặc cảm nhận thật, quay xong mới điền. Không đúng thì bỏ câu.",
  "Phụ đề chỉ lấy từ lời Pum thật sự nói trong clip.",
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
{ n:1, date:"2026-12-15", title:"Cái chuồng bé tí của 3 boss", tpl:"chi_tiet_3_dieu", tplName:"3 chi tiết nhỏ", len:"~22 giây", mini:"Pum thả tim", voice:"tai_cho",
  goal:"Chỉ cần nhìn 3 chỗ hư của cái chuồng cũ, người xem hiểu vì sao 3 boss cần nhà mới.",
  prep:"Quay cùng buổi với tập 2. Chọn trước 3 chi tiết thật của chuồng cũ (ví dụ cửa xệ, chỗ sơn tróc, cả 3 boss chen một ổ). Quay lúc boss đang ở gần chuồng.",
  hooks:["3 chi tiết nhỏ ở cái chuồng cũ của boss","Ở đây có 3 thứ nhỏ xíu Pum muốn đổi","Ba boss, một cái chuồng, nhìn kỹ nha"],
  shots:[
    {id:"S01", sec:3, what:"Toàn cảnh chuồng cũ ở nhà bố mẹ, máy đứng yên 3 giây, có boss trong khung nếu được.", text:"3 chi tiết nhỏ ở chuồng cũ của boss · băng hồng", extra:"Quay 3 góc khác nhau, mỗi góc 10 giây."},
    {id:"S02", sec:5, what:"Cận chi tiết 1, quay chậm.", text:"1 · [chi tiết 1] · nhãn"},
    {id:"S03", sec:5, what:"Cận chi tiết 2, góc khác.", text:"2 · [chi tiết 2] · nhãn"},
    {id:"S04", sec:5, what:"Cận chi tiết 3, chi tiết Pum thương nhất, giữ lâu hơn.", say:"A: \"Cái này là chỗ ___ hay nằm nhất, mà giờ ___.\" B: \"Chỗ này Pum thấy thương nhất: ___.\"", text:"3 · [chi tiết 3] · nhãn"},
    {id:"S05", sec:4, what:"Cảnh rộng, Pum ngồi cạnh chuồng, boss quanh chân.", text:"Boss nhà bạn đang ngủ ở đâu? · hộp câu hỏi", extra:"Mini Pum thả tim ở góc."}
  ],
  cta:"Boss nhà bạn đang ngủ ở đâu?",
  caption:"Cái chuồng này đã ở với 3 boss nhà bố mẹ Pum ___ năm. Boss nhà bạn ngủ ở đâu?",
  tags:"#thudicungpum #nhamoichoboss #chomeo #buonmathuot",
  img:["o_chuongcu"], confirm:["3 chi tiết thật của chuồng cũ","Chuồng đã dùng bao nhiêu năm"] },

{ n:2, date:"2026-12-18", title:"Ba boss, ba tính cách", tpl:"chi_tiet_3_dieu", tplName:"3 chi tiết nhỏ", len:"~22 giây", mini:"Pum thả tim", voice:"tai_cho",
  goal:"Người xem nhớ tên và tính nết từng bé, để các tập sau theo dõi như theo dõi người quen.",
  prep:"Mỗi boss quay 1 việc đặc trưng thật (canh cổng, đòi ăn, nằm phơi lông…). Mèo Anh lông dài: quay cận lông và mặt dưới ánh sáng cửa sổ.",
  hooks:["3 boss, 3 tính cách, 1 cái chuồng","Chào 3 boss sắp có nhà mới"],
  shots:[
    {id:"S01", sec:3, what:"Cả 3 boss trong một khung, hoặc cắt nhanh 3 khuôn mặt.", text:"3 boss, 3 tính cách · băng hồng"},
    {id:"S02", sec:5, what:"{c1} làm việc đặc trưng của bé.", text:"1 · {c1}, [giống], [tính cách] · nhãn", extra:"Quay ngang tầm mắt boss, ngồi thấp xuống."},
    {id:"S03", sec:5, what:"{c2} làm việc đặc trưng của bé.", text:"2 · {c2}, [giống], [tính cách] · nhãn"},
    {id:"S04", sec:5, what:"{m}, mèo Anh lông dài, cận lông và mặt, giữ lâu.", say:"A: \"Còn đây là {m}, bé ___ nhất nhà.\" B: \"{m} thì ___, nên nhà mới phải có chỗ riêng cho bé.\"", text:"3 · {m}, [tính cách] · nhãn"},
    {id:"S05", sec:4, what:"Cả 3 boss gần chuồng cũ.", text:"Đoán xem boss nào sẽ giành chỗ đẹp nhất? · hộp câu hỏi"}
  ],
  cta:"Đoán xem boss nào sẽ giành chỗ đẹp nhất nhà mới?",
  caption:"Ba boss nhà bố mẹ Pum, ba kiểu khác nhau hoàn toàn. Bạn đoán bé nào sẽ giành chỗ đẹp nhất?",
  tags:"#thudicungpum #nhamoichoboss #meoanhlongdai #chocung",
  img:["o_2cho","o_meo"], confirm:["Tên, giống, tuổi, tính cách của 3 boss"] },

{ n:3, date:"2026-12-22", title:"Lần đầu Pum đo boss để làm nhà", tpl:"lan_dau_buoc_dau", tplName:"Bước đầu tiên", len:"~30 giây", mini:"Pum ngạc nhiên", voice:"tai_cho",
  goal:"Pum nói ra kế hoạch: làm nhà mới cho 3 boss trước Tết. Việc đầu tiên là đo từng bé.",
  prep:"Đo 4 số mỗi boss: cao tới vai lúc đứng, dài từ mũi tới gốc đuôi, dài lúc nằm duỗi, rộng ngang vai. Mèo đo thêm chiều cao lúc ngồi. Ghi to lên sổ để quay cận.",
  hooks:["Lần đầu Pum đo boss để làm nhà","Tết này lì xì cho boss một căn nhà, bước 1: đo"],
  shots:[
    {id:"S01", sec:2.5, what:"Cận tay Pum cầm thước dây, boss ở cạnh.", text:"Lần đầu Pum đo boss · băng hồng"},
    {id:"S02", sec:4, what:"Pum nói vào camera cạnh chuồng cũ.", say:"A: \"Tết này Pum làm nhà mới cho 3 boss nhà bố mẹ. Mà làm nhà thì phải đo trước.\" B: \"Pum quyết rồi, Tết này boss có nhà mới. Bước một: đo.\""},
    {id:"S03", sec:6, what:"Đo boss đầu tiên, giữ cả đoạn boss không chịu đứng yên nếu có thật.", say:"(phản ứng thật lúc đo, ví dụ \"đứng im xíu nào ___\")", text:"Bước 1 · nhãn", extra:"Quay liên tục 2–3 phút mỗi boss."},
    {id:"S04", sec:7, what:"Đo 2 bé còn lại, quay từ xa rồi lại gần.", vo:"\"{m} là khó đo nhất, vì ___.\" (thu tối nếu tại chỗ không nói kịp)"},
    {id:"S05", sec:6, what:"Cận tờ giấy ghi số đo của 3 boss.", say:"\"{c1} cao ___, dài ___. {c2} ___. {m} ___.\"", text:"Số đo 3 boss · băng giấy"},
    {id:"S06", sec:4.5, what:"Pum cầm tờ giấy, nhìn camera.", say:"\"Ủa, Pum tưởng ___ mà hoá ra ___.\" (chỉ nói nếu đúng là bất ngờ)", text:"Bạn chỉ Pum mẹo đo boss không chạy nha? · hộp câu hỏi"}
  ],
  cta:"Bạn chỉ Pum mẹo đo boss không chạy nha?",
  caption:"Tết này Pum tự làm nhà mới cho 3 boss. Bước đầu tiên: đo từng bé. Bạn có mẹo đo boss không chạy không?",
  tags:"#thudicungpum #landaucuapum #nhamoichoboss #tet2027",
  img:["o_doboss"], confirm:["Lý do thật Pum muốn làm nhà Tết này","Số đo thật của 3 boss"] },

{ n:4, date:"2026-12-25", title:"3 điều Pum nghĩ sai về nhà cho chó mèo", tpl:"knn_checklist", tplName:"3 điều Pum tưởng", len:"~28 giây", mini:"Pum cà phê", voice:"long_tieng",
  goal:"Trước khi vẽ nhà, Pum đi xem nhà cho chó mèo trên mạng và nhận ra mình nghĩ sai 3 chuyện. Người xem học được 3 mẹo nhỏ, dễ lưu lại.",
  prep:"1) Ghi ra sổ 3 điều Pum đang nghĩ về nhà cho boss, ghi TRƯỚC khi đọc gì.\n2) Lướt Shopee, TikTok, Pinterest xem nhà thật, đọc thêm bài của bác sĩ thú y.\n3) Điều nào đúng thì giữ, sai thì ghi lại cái đúng. Mỗi điều chụp lại 1 ảnh hoặc 1 bài làm bằng chứng.\nKịch bản dưới đây dùng 3 điều ví dụ; Pum không nghĩ vậy thì thay bằng điều mình nghĩ thật.",
  hooks:["3 điều Pum nghĩ sai về nhà cho chó mèo","Chưa làm nhà cho boss, Pum đã sai 3 chỗ"],
  shots:[
    {id:"S01", sec:3, what:"Pum cầm sổ, lướt ảnh nhà cho chó mèo trên điện thoại. Quay qua vai cho thấy màn hình.", text:"3 điều Pum nghĩ sai về nhà cho boss · băng hồng"},
    {id:"S02", sec:7, what:"Ảnh nhà to và nhà vừa người đặt cạnh nhau, rồi cảnh {c1} nằm cuộn tròn trong chuồng cũ.", vo:"\"Pum tưởng nhà càng to boss càng sướng. Hoá ra chó thích ổ vừa người: đứng thẳng không cụng đầu, xoay một vòng là nằm được. To quá thì đêm Ban Mê lạnh, bé nằm không ấm.\"", text:"Tưởng: càng to càng sướng → Thật ra: vừa người là đủ · băng giấy"},
    {id:"S03", sec:7, what:"Cảnh {m} nhảy lên ghế, lên bậu cửa, nằm trên cao nhìn xuống.", vo:"\"Pum tưởng mèo cũng nằm dưới đất như chó. Nhưng {m} lúc nào cũng tìm chỗ cao. Vậy nhà mới phải có gác cho bé.\"", text:"Tưởng: mèo nằm đất như chó → Thật ra: mèo thích chỗ cao · băng giấy"},
    {id:"S04", sec:7, what:"Cảnh 3 boss chen nhau một ổ, {m} bỏ đi chỗ khác.", say:"\"Cái này Pum không ngờ luôn: làm một ổ to cho cả ba là không ổn. Mỗi bé cần chỗ riêng.\"", text:"Tưởng: một ổ chung là đủ → Thật ra: mỗi bé một chỗ · băng giấy"},
    {id:"S05", sec:4, what:"Pum gấp sổ, nhìn camera.", text:"Bạn có nghĩ giống Pum không? · hộp câu hỏi"}
  ],
  cta:"Bạn có nghĩ giống Pum không?",
  caption:"Chưa vẽ nhà cho boss mà Pum đã nghĩ sai 3 chỗ. Chỗ thứ ba là Pum bất ngờ nhất. Bạn có nghĩ giống Pum không?",
  tags:"#thudicungpum #nhamoichoboss #nuoicho #nuoimeo",
  img:["o_mauA","o_meo2"], confirm:["3 điều Pum thật sự nghĩ (ghi trước khi tìm hiểu); 3 điều trong kịch bản chỉ là ví dụ","Có cảnh {m} nằm chỗ cao và 3 boss chen một ổ không"] },

{ n:5, date:"2026-12-29", title:"Góc này đặt nhà cho boss được không?", tpl:"hoi_tai_cho", tplName:"Một câu hỏi tại chỗ", len:"~26 giây", mini:"Pum cầm máy", voice:"tai_cho",
  goal:"Đặt nhà cho boss ở Ban Mê phải tính nắng chiều và mưa tạt. Người ở Đắk Lắk xem sẽ thấy giống nhà mình và dễ bình luận.",
  prep:"Quay góc dự định đặt nhà 2 lần: lúc nắng chiều [giờ] và lúc mưa nếu có. Đo rộng, sâu, cao; xem ổ điện; không để lộ số nhà hay biển tên đường.",
  hooks:["Ở đây Pum thắc mắc: góc này đặt nhà cho boss được không?","Đo xong mới biết góc này có vấn đề (chỉ dùng nếu đúng là có vấn đề)"],
  shots:[
    {id:"S01", sec:3, what:"Cận góc dự định đặt nhà, máy đứng yên.", text:"Góc này đặt nhà cho boss được không? · hộp câu hỏi"},
    {id:"S02", sec:4, what:"Toàn cảnh khu vực đó.", text:"Nhà bố mẹ Pum, Ban Mê · bưu thiếp"},
    {id:"S03", sec:10, what:"Pum đo rộng, sâu, cao; quay lúc nắng chiều và lúc mưa nếu có.", say:"\"Rộng ___, sâu ___. Chiều tầm ___ giờ là nắng chiếu thẳng vô đây.\"", extra:"Time-lapse 30 giây vệt nắng."},
    {id:"S04", sec:6, what:"Quay cận vệt nắng trên sàn và con số trên thước.", say:"\"Vậy là nhà phải ___ (có mái che, kê cao, quay cửa hướng ___).\"", text:"Pum biết: [điều đã thấy] · băng giấy"},
    {id:"S05", sec:3, what:"Pum nhìn camera.", text:"Ở Ban Mê, góc nhà bạn có hứng nắng chiều không? · hộp câu hỏi"}
  ],
  cta:"Ở Ban Mê, góc nhà bạn có hứng nắng chiều không?",
  caption:"Đo góc đặt nhà cho boss ở Ban Mê, Pum phải tính cả nắng chiều và mùa mưa. Góc nhà bạn thì sao?",
  tags:"#thudicungpum #nhamoichoboss #buonmathuot #banme",
  img:["o_dovan"], confirm:["Kích thước góc đặt nhà, hướng nắng, mưa tạt"] },

{ n:6, date:"2027-01-01", title:"Tập sau, bạn chọn: mẫu A hay B?", tpl:"ban_chon_tap_sau", tplName:"Tập sau, bạn chọn", len:"~12 giây", mini:"Pum chào", voice:"khong_loi",
  goal:"Người xem chọn mẫu nhà, nên sẽ quay lại xem tập 8. Số người bình chọn cũng cho biết bao nhiêu người thật sự quan tâm.",
  prep:"2 bản vẽ mà mẫu nào Pum cũng sẵn lòng làm, đúng số đo đã có. Gợi ý: A · nhà gỗ mái dốc, 2 ô cho 2 chó, gác lửng cho mèo. B · tủ kiêm nhà, mặt trên làm kệ, 3 ô riêng. Dùng ảnh bản vẽ hoặc ảnh dựng thử là đủ, không cần quay.",
  hooks:["Tập sau, bạn chọn: [A] hay [B]?","Pum để bạn quyết nhà cho 3 boss"],
  shots:[
    {id:"S01", sec:3, what:"Pum nhìn camera, giơ hai bản phác.", text:"Tập sau, bạn chọn · băng hồng"},
    {id:"S02", sec:3, what:"Bản phác hoặc mockup A, đúng mẫu sẽ làm.", text:"A · [tên mẫu A] · chữ lớn"},
    {id:"S03", sec:3, what:"Bản phác hoặc mockup B.", text:"B · [tên mẫu B] · chữ lớn"},
    {id:"S04", sec:3, what:"Pum chỉ xuống phần bình luận.", text:"Bình luận A hoặc B nha · hộp câu hỏi"}
  ],
  cta:"Bình luận A hoặc B nha",
  caption:"Nhà mới cho 3 boss, Pum để bạn chọn. Bình luận A hoặc B, mẫu nhiều phiếu nhất Pum làm thật. Chốt phiếu lúc [giờ, ngày].",
  tags:"#thudicungpum #nhamoichoboss #banchonpumthu",
  note:"Ghim một bình luận nêu rõ giờ chốt phiếu. Chụp màn hình bình luận lúc chốt để đưa vào tập 8.",
  img:["o_mauA2","o_mauB"], confirm:["Hai mẫu A và B","Giờ chốt phiếu"] },

{ n:7, date:"2027-01-05", title:"Pum hỏi thợ: ván nào chịu được mùa mưa Ban Mê?", tpl:"hoi_nguoi_biet", tplName:"Hỏi người biết", len:"~27 giây", mini:"Pum cà phê", voice:"tieng_goc",
  goal:"Pum không tự đoán mà hỏi thợ ở Ban Mê. Người xem thấy nhà được làm ở xưởng thật, tính cả mùa mưa.",
  prep:"Thợ đồng ý lên hình và dùng lời. Không quay bảng giá, không nói giá vốn. Thợ không muốn lộ mặt thì chỉ quay tay và việc họ làm. Cài mic thứ hai cho thợ.",
  hooks:["Pum hỏi thợ một câu: ván nào chịu được mùa mưa Ban Mê?","Không biết thì hỏi: nhà cho boss nên làm bằng gì?"],
  shots:[
    {id:"S01", sec:3, what:"Trung cảnh Pum và thợ ở xưởng.", say:"\"Anh ơi, làm nhà cho chó mèo đặt ngoài hiên ở Ban Mê thì nên dùng ván gì cho khỏi ẩm?\"", text:"Ván nào chịu được mùa mưa? · hộp câu hỏi"},
    {id:"S02", sec:12, what:"Thợ trả lời; cận tay thợ cầm các tấm ván mẫu.", say:"(lời thợ, chép đúng làm phụ đề)", extra:"Quay dư 2–3 phút câu trả lời. Hỏi thêm: cạnh bo tròn được không, sơn gì an toàn cho boss, kê chân cao bao nhiêu."},
    {id:"S03", sec:8, what:"Cận tấm ván thợ khuyên dùng, cận cạnh ván.", vo:"\"Vậy là Pum sẽ dùng ___, vì ___.\" (lồng tiếng vì xưởng ồn)", text:"[ý chính thợ nói] · băng giấy"},
    {id:"S04", sec:4, what:"Pum cảm ơn thợ, nhìn camera.", text:"Bạn muốn Pum hỏi thợ gì nữa? · hộp câu hỏi"}
  ],
  cta:"Bạn muốn Pum hỏi thợ gì nữa?",
  caption:"Làm nhà cho boss ở Ban Mê thì phải tính mùa mưa. Pum hỏi [anh thợ] và được chỉ ___. Bạn muốn hỏi gì thêm?",
  tags:"#thudicungpum #nhamoichoboss #xuonggo #buonmathuot",
  img:["o_xuong","o_cua"], confirm:["Xưởng nào, thợ có đồng ý lên hình không"] },

{ n:8, date:"2027-01-08", title:"Bạn chọn mẫu [A/B], Pum làm theo", tpl:"ban_chon_lam_theo", tplName:"Bạn gợi ý, Pum thử", len:"~30 giây", mini:"Pum thả tim", voice:"tai_cho",
  goal:"Làm đúng mẫu người xem chọn, chốt gỗ và màu. Lần đầu Pum hỏi người ở Ban Mê có muốn một căn không.",
  prep:"Ảnh chụp kết quả bình chọn thật (che tên nếu cần), 1–2 bình luận thật có lý do hay. Phiếu sát nhau thì nói đúng số, rồi Pum tự quyết cách làm.",
  hooks:["Bạn chọn mẫu [A/B], lần này Pum làm theo nha","___ phiếu, và mẫu thắng là…"],
  shots:[
    {id:"S01", sec:3, what:"Ảnh chụp bình luận và kết quả bình chọn thật.", text:"Bạn chọn: mẫu [A/B] · băng hồng"},
    {id:"S02", sec:3, what:"Pum nói vào camera.", say:"\"___ phiếu cho mẫu ___. Ok, Pum làm theo bạn.\""},
    {id:"S03", sec:14, what:"Pum đặt mẫu gỗ, mẫu màu cạnh từng boss; cận tay chọn; boss ngửi hoặc nằm lên mẫu nếu có thật.", say:"\"Màu này hợp với lông {m} nè… còn ___.\"", text:"Gỗ: ___ · Màu: ___ · nhãn"},
    {id:"S04", sec:6, what:"Pum cầm mẫu đã chốt, nhìn camera.", say:"\"Chốt ___ màu ___.\"", text:"Chốt: [gỗ + màu] · băng hồng"},
    {id:"S05", sec:4, what:"Pum vẫy tay.", text:"Ở Ban Mê, boss nhà bạn có muốn một căn không? · hộp câu hỏi"}
  ],
  cta:"Ở Ban Mê, boss nhà bạn có muốn một căn không?",
  caption:"___ phiếu, bạn chọn mẫu [A/B]. Pum đã chốt ___ màu ___. Bạn ở Ban Mê muốn một căn cho boss nhà mình thì nhắn Pum nha.",
  tags:"#thudicungpum #nhamoichoboss #banchonpumthu #buonmathuot",
  img:["o_mauA"], confirm:["Kết quả bình chọn thật","Gỗ và màu đã chốt"] },

{ n:9, date:"2027-01-13", title:"Nhìn kỹ mối ghép đầu tiên nha", tpl:"chi_tiet_nhin_ky", tplName:"Nhìn kỹ chỗ này", len:"~20 giây", mini:"Pum cầm máy", voice:"tai_cho",
  goal:"Cho người xem thấy nhà chắc nhờ đâu, qua một chỗ ít ai để ý.",
  prep:"Chọn một chi tiết nhìn rõ trên điện thoại: mối ghép mộng, cạnh bo tròn chống cắn, lỗ thông gió, chân kê chống ẩm. Quay macro, lấy nét chuẩn, có đèn.",
  hooks:["Nhìn kỹ chỗ này một chút nha","Đi xưởng, Pum dừng lại vì chỗ này"],
  shots:[
    {id:"S01", sec:3, what:"Cận sát chi tiết.", text:"Nhìn kỹ chỗ này nha · băng hồng"},
    {id:"S02", sec:5, what:"Lùi máy chậm từ chi tiết ra cả khung nhà đang làm.", text:"Xưởng [tên nếu được phép], Ban Mê · bưu thiếp"},
    {id:"S03", sec:7, what:"Góc khác của cùng chi tiết; tay thợ hoặc tay Pum chạm vào.", say:"\"Chỗ này là ___, để ___.\""},
    {id:"S04", sec:5, what:"Pum đứng cạnh khung nhà.", text:"Bạn có để ý chi tiết này không? · hộp câu hỏi"}
  ],
  cta:"Bạn có để ý chi tiết này không?",
  caption:"Khung nhà cho 3 boss đã thành hình. Chi tiết Pum thích nhất là ___. Bạn có để ý không?",
  tags:"#thudicungpum #nhamoichoboss #xuonggo",
  img:["o_moighep"], confirm:["Chi tiết sẽ quay"] },

{ n:10, date:"2027-01-17", title:"Bước này Pum làm chưa khéo", tpl:"bai_hoc_lam_lai", tplName:"Nếu làm lại", len:"~24 giây", mini:"Pum cà phê", voice:"tai_cho",
  goal:"Kể một lần làm hỏng thật và cách sửa. Đây là tập có \"drama\" của series, nên chỉ làm khi chuyện xảy ra thật.",
  prep:"Chỉ dùng khi có lỗi thật: đo thiếu khi tính bề dày lông mèo, màu ra khác mẫu, cửa vướng chân tường, boss không chịu vào bản thử… Kể từ góc của Pum, không đổ lỗi cho thợ. Không dựng lại cảnh lỗi. Vì vậy từ tập 7 luôn bật máy quay khi ở xưởng.",
  hooks:["Bước này Pum làm chưa khéo","Nếu làm lại, Pum sẽ đổi bước này"],
  shots:[
    {id:"S01", sec:3, what:"Cảnh lỗi thật, quay đúng lúc phát hiện.", say:"(phản ứng thật)", text:"Bước này Pum làm chưa khéo · băng hồng"},
    {id:"S02", sec:8, what:"Cảnh trước đó và Pum kể chuyện gì xảy ra.", vo:"\"Lúc đo, Pum quên ___ nên ___.\""},
    {id:"S03", sec:9, what:"Pum và thợ sửa, hoặc Pum chỉ vào bước cần đổi.", say:"\"Lần sau Pum sẽ ___.\"", text:"Lần sau: [điều sẽ đổi] · bưu thiếp"},
    {id:"S04", sec:4, what:"Pum nhìn camera.", text:"Bạn có mẹo nào cho Pum không? · hộp câu hỏi"}
  ],
  cta:"Bạn có mẹo nào cho Pum không?",
  caption:"Làm nhà cho boss mà, đâu phải lần nào cũng trơn tru. Lần này Pum ___, và đã sửa bằng cách ___. Bạn có mẹo nào không?",
  tags:"#thudicungpum #nhamoichoboss #lamlai",
  fallback:"Không có sự cố: dùng mẫu knn_tuong_la, tựa \"Pum nghĩ làm nhà mất ___ ngày, nhưng…\". Kỳ vọng phải do Pum xác nhận và có bằng chứng thực tế khác (số ngày thật, số công đoạn thật, chi tiết tốn công nhất). Cũng không có thì đổi sang clip quan sát quan_sat_di_cung trong xưởng.",
  img:["o_cua"], confirm:["Có sự cố thật không"] },

{ n:11, date:"2027-01-22", title:"Từ bản vẽ… đến cái này", tpl:"lan_dau_tu_den", tplName:"Từ cái này đến cái này", len:"~24 giây", mini:"Pum thả tim", voice:"long_tieng",
  goal:"Từ tờ giấy thành căn nhà. Tập này dễ được chia sẻ nhất, cũng là lúc nhiều người hỏi giá.",
  prep:"Đặt máy cố định ở cùng một góc cho bản phác giấy (S01) và thành phẩm (S02). Lấy lại mấy clip vụng ở các tập trước để ghép đoạn giữa.",
  hooks:["Lần đầu Pum làm nhà cho boss: từ cái này…","Lần đầu làm nhà cho boss: trước và sau"],
  shots:[
    {id:"S01", sec:2.5, what:"Bản phác trên giấy, đúng góc máy của S02.", text:"Lần đầu làm nhà cho boss: từ cái này… · băng hồng"},
    {id:"S02", sec:2, what:"Thành phẩm ở xưởng, cùng góc máy.", text:"…đến cái này · băng hồng"},
    {id:"S03", sec:12, what:"4 đoạn ngắn: đo boss, chọn gỗ, mối ghép, sơn hoặc lắp đệm.", vo:"\"___ tuần, ___ lần sửa, và giờ nó đây.\""},
    {id:"S04", sec:4, what:"Pum nói vào camera cạnh thành phẩm.", say:"\"Điều Pum học được là ___.\"", text:"[điều học được] · bưu thiếp"},
    {id:"S05", sec:3.5, what:"Pum cầm tấm biển tên boss, cười.", text:"Ngày mai chở về cho 3 boss · hộp câu hỏi"}
  ],
  cta:"Bạn đoán boss nào vào trước?",
  caption:"___ tuần, từ một tờ giấy đến căn nhà cho 3 boss. Mai Pum chở về, bạn đoán boss nào vào trước?",
  tags:"#thudicungpum #nhamoichoboss #truocvasau",
  note:"Câu trả lời mẫu khi có người hỏi giá: \"Pum đang ghi lại chi phí thật, sẽ nói rõ sau Tết nha.\" Chỉ nói câu này khi chắc sẽ làm. Không báo giá trong bình luận trước khi có bảng giá thật.",
  img:["o_mauA2","bien_ten"], confirm:["Số tuần làm thật"] },

{ n:12, date:"2027-01-27", title:"Pum nghĩ boss sẽ [A]… nhưng", tpl:"knn_tuong_la", tplName:"Pum nghĩ… nhưng", len:"~26 giây", mini:"Pum ngạc nhiên", voice:"tai_cho",
  goal:"3 boss gặp nhà mới lần đầu. Boss làm gì quay nấy, không ép.",
  prep:"Trước khi thả boss, Pum nói trước vào camera mình đoán gì (để lúc sau so với chuyện xảy ra thật). Quay liên tục 10–15 phút, không ép. Dùng đồ ăn hay đồ chơi để làm quen thì nói rõ trong clip. Hai máy nếu được: một máy cố định toàn cảnh, một máy cầm tay.",
  branches:["Boss vào ngay: \"Pum nghĩ phải dỗ cả buổi… nhưng {c1} vào trong ___ giây\"","Boss chê, không vào: \"Pum nghĩ boss sẽ mê ngay… nhưng {m} chỉ đứng ngửi\" (giữ nguyên, rất thật và hay)","Ba boss giành nhau: \"Pum làm 3 ô… nhưng cả 3 chen vào 1 ô\""],
  hooks:["Pum nghĩ boss sẽ [A]… đến đoạn này thì khác","Tưởng [A], hoá ra [B]"],
  shots:[
    {id:"S01", sec:3, what:"Nhà mới đặt đúng góc, chưa có boss.", say:"\"Pum đoán ___ sẽ vào trước.\" (nói TRƯỚC khi thả)", text:"Pum nghĩ: [A] · bưu thiếp"},
    {id:"S02", sec:3, what:"Lúc boss làm khác điều Pum đoán.", say:"(phản ứng thật)", text:"Thực tế: [B] · băng hồng"},
    {id:"S03", sec:10, what:"2–3 cảnh: từng boss làm quen, mèo kiểm tra chỗ nằm.", vo:"\"___\" (giải thích ngắn nếu cần)"},
    {id:"S04", sec:6, what:"Pum ngồi cạnh nhà, nói vào camera.", say:"\"Vậy là ___.\""},
    {id:"S05", sec:4, what:"Cảnh đẹp nhất của boss trong nhà mới.", text:"Bạn đoán đúng chưa? · hộp câu hỏi"}
  ],
  cta:"Bạn đoán đúng chưa?",
  caption:"Pum nghĩ ___, nhưng {c1} lại ___. Bạn đoán đúng chưa?",
  tags:"#thudicungpum #nhamoichoboss #chomeo #phanungboss",
  note:"Bố mẹ đồng ý lên hình thì giữ một câu nói thật của bố hoặc mẹ lúc thấy nhà mới. Không viết sẵn lời cho bố mẹ.",
  img:["o_tha","bien_ten"], confirm:["Ngày nhận nhà thật","Bố mẹ có lên hình không"] },

{ n:13, date:"2027-02-03", title:"Một tuần ở nhà mới: hợp boss nào?", tpl:"ket_luan_hop_ai", tplName:"Hợp ai, theo gu Pum", len:"~30 giây", mini:"Pum thả tim", voice:"tai_cho",
  goal:"Sau 1 tuần dùng thật, Pum nói một điều thích và một điều chưa ưng. Người đang tính đặt nhà sẽ tin tập này nhất.",
  prep:"7 ngày quan sát thật: mỗi ngày quay 1 clip 10 giây lúc boss dùng nhà (nhờ bố mẹ quay giúp nếu Pum không ở đó). Ghi lại một điều thích và một điều chưa ưng.",
  hooks:["Nhà này hợp boss nào? Theo gu Pum nha","Một tuần ở nhà mới, Pum nói thật"],
  shots:[
    {id:"S01", sec:3, what:"Boss đang ngủ trong nhà mới.", text:"Hợp ai? Theo gu Pum · băng hồng"},
    {id:"S02", sec:4, what:"Toàn cảnh góc nhà, có biển tên Ổ Mê nhỏ trên cửa.", text:"Nhà bố mẹ Pum · sau 7 ngày · bưu thiếp"},
    {id:"S03", sec:8, what:"Cận điều Pum thích (ví dụ mèo nằm gác lửng mỗi chiều).", say:"\"Pum thích nhất là ___.\"", text:"Pum thích: ___ · băng giấy"},
    {id:"S04", sec:7, what:"Cảnh cho thấy điều chưa ưng (ví dụ lông mèo bám khe, hơi to so với nhà phố).", say:"\"Còn chưa ưng là ___.\"", text:"Chưa hợp nếu: ___ · băng giấy"},
    {id:"S05", sec:5, what:"Pum nhìn camera.", say:"\"Nên nếu nhà bạn ___ thì kiểu này hợp.\"", text:"Hợp nếu bạn ___ · băng hồng"},
    {id:"S06", sec:3, what:"Ba boss cùng khung.", text:"Boss nhà bạn hợp kiểu nào? · hộp câu hỏi"}
  ],
  cta:"Boss nhà bạn hợp kiểu nào?",
  caption:"Sau 7 ngày, ___ gần như không rời căn nhà mới. Điều Pum chưa ưng là ___. Boss nhà bạn hợp kiểu nào?",
  tags:"#thudicungpum #nhamoichoboss #reviewthat",
  img:["o_meonam","bien_ten"], confirm:["Một điều thích, một điều chưa ưng"] },

{ n:14, date:"2027-02-05", title:"Gửi bạn một góc nhà mới của boss", tpl:"quan_sat_postcard", tplName:"Bưu thiếp gửi bạn", len:"~18 giây", mini:"Pum thả tim", voice:"khong_loi",
  goal:"Tập cuối trước Tết, nhẹ nhàng, chúc Tết người xem. Không bán gì.",
  prep:"4 cảnh tĩnh hoặc chậm thật trong những ngày cận Tết: mai, quất, đèn lồng cạnh nhà boss; mèo nằm trên mái; bố hoặc mẹ ngồi cạnh boss nếu đồng ý. Không kịp quay giao thừa thì đổi chữ trên hình thành ngày quay thật.",
  hooks:["Gửi bạn một góc nhà mới của boss","Bưu thiếp Tết từ nhà bố mẹ Pum"],
  shots:[
    {id:"S01", sec:4, what:"Tấm 1: góc nhà boss trang trí Tết, bố cục gọn.", text:"Gửi bạn một góc nhà mới của boss · bưu thiếp"},
    {id:"S02", sec:4, what:"Tấm 2: cận chi tiết, ví dụ biển tên boss."},
    {id:"S03", sec:4, what:"Tấm 3: có người trong khung (Pum, bố hoặc mẹ)."},
    {id:"S04", sec:6, what:"Tấm cuối: cả 3 boss, giữ lâu.", text:"Ban Mê · [ngày thật] · bưu thiếp"}
  ],
  cta:"Chúc boss nhà bạn một năm thật êm",
  caption:"Năm nay 3 boss nhà bố mẹ Pum đón Tết trong nhà mới. Chúc nhà bạn và boss một năm thật êm.",
  tags:"#thudicungpum #nhamoichoboss #tet2027",
  img:["o_hoamai","o_co"], confirm:["Ngày quay thật"] },

{ n:15, date:"2027-02-16", title:"Tập sau, Pum làm nhà cho boss nhà bạn", tpl:"ban_chon_tap_sau", tplName:"Tập sau, bạn chọn (minigame)", len:"~15 giây", mini:"Pum chào", voice:"tai_cho",
  goal:"Mời người xem ở Đắk Lắk kể chuyện boss nhà mình để được làm nhà. Số người tham gia là con số quan trọng nhất để biết có nên làm Ổ Mê thật không.",
  prep:"Chốt thể lệ trước khi đăng (bên dưới). Ghim bình luận có đủ thể lệ. Lưu ảnh màn hình toàn bộ bài dự thi lúc chốt.",
  rules:["Ai: người xem có boss, sống ở [BMT và các huyện Đắk Lắk Pum đi được].","Cách tham gia: bình luận ảnh boss và kể một câu vì sao boss cần nhà mới.","Tiêu chí chọn công khai: [câu chuyện thật, góc nhà phù hợp, chủ nhà đồng ý quay].","Ai chọn: [Pum, hoặc Pum + bố mẹ]. Không bốc thăm ẩn, không chọn người quen trừ khi nói rõ.","Phần quà: [làm miễn phí / tặng phần công / giảm %], chủ nhà đồng ý lên hình.","Hạn: [ngày giờ chốt]."],
  hooks:["Tập sau, Pum làm nhà cho boss nhà bạn","Đến lượt boss nhà bạn"],
  shots:[
    {id:"S01", sec:3, what:"Pum cạnh nhà boss đã làm, nhìn camera.", say:"\"Nhà cho boss nhà Pum xong rồi. Giờ tới lượt boss nhà bạn.\"", text:"Tập sau, đến lượt boss nhà bạn · băng hồng"},
    {id:"S02", sec:4, what:"Ghép nhanh 3 cảnh từ 14 tập trước: đo boss, ở xưởng, boss vào nhà."},
    {id:"S03", sec:5, what:"Thể lệ ngắn gọn trên nền giấy.", text:"[Ai · cách tham gia · hạn] · băng giấy"},
    {id:"S04", sec:3, what:"Pum chỉ xuống phần bình luận.", text:"Bình luận ảnh boss + 1 câu nha · hộp câu hỏi"}
  ],
  cta:"Bình luận ảnh boss + 1 câu nha",
  caption:"Sau Tết, Pum sẽ làm một căn cho boss nhà bạn ở Đắk Lắk. Bình luận ảnh boss và kể một câu, hạn [ngày]. Thể lệ ở bình luận ghim.",
  tags:"#thudicungpum #nhamoichoboss #buonmathuot #daklak",
  img:["o_2cho"], confirm:["Phạm vi khu vực, phần quà, người chọn, hạn chót"] },

{ n:16, date:"2027-03-08", title:"Bạn kể chuyện boss, Pum làm thật", tpl:"ban_chon_lam_theo", tplName:"Bạn gợi ý, Pum thử", len:"~35 giây", mini:"Pum thả tim", voice:"tai_cho",
  goal:"Làm nhà thật cho người được chọn. Cuối tập, lần đầu Pum nói tên Ổ Mê: từ giờ Pum nhận làm nhà cho boss ở Ban Mê.",
  prep:"Bình luận gốc của người được chọn (che thông tin nếu họ muốn), đồng ý quay nhà và boss của họ, đoạn đo góc nhà, đoạn lắp, phản ứng boss thật.",
  hooks:["Bạn kể chuyện [tên boss], lần này Pum làm thật","Theo lời bạn, Pum làm nhà cho [tên boss]"],
  shots:[
    {id:"S01", sec:3, what:"Ảnh chụp bình luận gốc của người được chọn.", text:"Bạn kể: [câu chuyện ngắn] · băng hồng"},
    {id:"S02", sec:3, what:"Pum gặp chủ nhà và boss (đã đồng ý).", say:"\"Chào ___, Pum tới đo nhà cho ___ nè.\""},
    {id:"S03", sec:16, what:"4 đoạn: đo góc nhà, chốt mẫu với chủ nhà, xưởng, lắp và thả boss.", vo:"\"___\""},
    {id:"S04", sec:7, what:"Boss trong nhà mới; chủ nhà nói một câu nếu đồng ý.", say:"(lời chủ nhà, tiếng gốc)", text:"[kết quả] · băng hồng"},
    {id:"S05", sec:6, what:"Cận biển tên Ổ Mê trên căn nhà, rồi Pum vẫy tay.", say:"\"Từ giờ Pum làm những căn như vầy dưới tên Ổ Mê. Boss mê ổ mới.\"", text:"Ổ Mê · Boss mê ổ mới · logo nâu, nền kem"}
  ],
  cta:"Muốn một căn, nhắn Pum hoặc ghé [kênh Ổ Mê]",
  caption:"Cảm ơn [tên chủ nhà] đã kể chuyện [tên boss]. Từ nay Pum làm những căn như vậy dưới tên Ổ Mê, cho boss ở Ban Mê. Muốn một căn, nhắn Pum hoặc ghé [kênh Ổ Mê].",
  tags:"#thudicungpum #ome #bossmeomoi #buonmathuot",
  note:"Cảnh cuối là chỗ duy nhất dùng nhận diện nâu–kem của Ổ Mê trong khung hình Pum. Từ tập này, nội dung bán hàng (bảng giá, mẫu, đặt lịch đo) chuyển sang [kênh hoặc trang Ổ Mê riêng].",
  img:["bien_ten","logo_go"], confirm:["Kênh Ổ Mê riêng","Bảng giá và mức cọc"] }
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
