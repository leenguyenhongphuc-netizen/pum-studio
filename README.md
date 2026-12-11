# Pum Studio

Trang nội bộ của Pum, vào bằng mật khẩu.

- `index.html`: trang chọn studio (Pum Studio hoặc Ổ Mê). Link cũ dạng `/#/...` tự chuyển sang `pum.html`.
- `ome.html` + `ome.js` + `ome-data.js`: Ổ Mê, series "Nhà mới cho boss" 16 tập (kịch bản từng cảnh, thoại, việc cần làm, xưởng ở Ban Mê, bối cảnh, thị trường). Ảnh ở `img/ome/`. Giọng đọc mẫu Hoài My ở `audio/ome/` (mp3, tạo bằng `tools/ome/voice.py`; đổi tên boss thì chạy lại với `--c1 --c2 --m`). Dữ liệu chưa khoá (`plain:true` trong `PUMCFG`); muốn khoá thì mã hoá bằng mật khẩu như `fit.enc` rồi bỏ `plain`. Tiến độ lưu Supabase bảng `prep`, mã bắt đầu bằng `o_`.
- `nha.html` + `nha.js` + `nha-data.js`: Ổ Mê cho golden, hướng dẫn đóng ổ từng bước (nhánh hiện tại). Số liệu sinh bằng `tools/nha/build.py` (tự kiểm vít và sơ đồ cắt), `nha.js` sinh từ `lam.js` bằng `tools/nha/make_app.py`. Tiến độ lưu `prep/n_tiendo`.
- `ome-golden-data.js`: nhánh mới của studio Ổ Mê (series Pum tự làm nhà cho golden, mã lưu `og_`). Nhánh cũ `ome-data.js` vẫn mở được bằng nút "Mở nhánh cũ".
- `lam.html` + `lam.js` + `lam-data.js` (lưu trữ): hướng dẫn đóng chuồng 2 chó 2 mèo từng bước cho người mới (bài tập, sơ đồ cưa, từng cụm vít, mô hình 3D bằng `lib/three.min.js`). Số liệu sinh bằng `tools/lam/build_data.py`. Dữ liệu chưa khoá. Tiến độ lưu `prep/l_tiendo`.

- `pum.html` + `fit.js` + `fit.enc`: series "45 ngày Pum thử gọn đón Tết" (Hôm nay, Tập luyện, Ăn uống, Nội dung, Tiến độ, Mua sắm & review, Tiếp thị). Dữ liệu 45 ngày được khoá trong `fit.enc`; sửa bằng `tools/fit/enc.py` (cần `PUM_PASS`, không commit `fit.json`).
- `dung.html` + `app.js`: Quay & dựng cho 45 ngày (tập 101–145, kịch bản `scripts/tap101.enc`… sinh bằng `tools/fit/scripts.py`). Mở từ mục Nội dung.
- `studio.html` + `app.js` + `trip.enc`: bản Thái Lan lưu trữ (test Buôn Mê, 7 tập Thái). Bản đầy đủ trước khi đổi hướng nằm ở nhánh `luu-tru-thai-lan`.
- Số đo, việc đã tick, link clip lưu trên Supabase (bảng `prep`, mã bắt đầu bằng `f_`).
