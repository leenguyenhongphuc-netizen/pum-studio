# Pum Studio

Trang nội bộ của Pum, vào bằng mật khẩu.

- `index.html` + `fit.js` + `fit.enc`: series "45 ngày Pum thử gọn đón Tết" (Hôm nay, Tập luyện, Ăn uống, Nội dung, Tiến độ, Mua sắm & review, Tiếp thị). Dữ liệu 45 ngày được khoá trong `fit.enc`; sửa bằng `tools/fit/enc.py` (cần `PUM_PASS`, không commit `fit.json`).
- `dung.html` + `app.js`: Quay & dựng cho 45 ngày (tập 101–145, kịch bản `scripts/tap101.enc`… sinh bằng `tools/fit/scripts.py`). Mở từ mục Nội dung.
- `studio.html` + `app.js` + `trip.enc`: bản Thái Lan lưu trữ (test Buôn Mê, 7 tập Thái). Bản đầy đủ trước khi đổi hướng nằm ở nhánh `luu-tru-thai-lan`.
- Số đo, việc đã tick, link clip lưu trên Supabase (bảng `prep`, mã bắt đầu bằng `f_`).
