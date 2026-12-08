#!/usr/bin/env python3
"""Sinh kịch bản quay cho 45 ngày (scripts/tap101.enc … tap145.enc) từ fit.json.

  export PUM_PASS=<mật khẩu>
  python3 tools/fit/enc.py open fit.enc /tmp/fit.json
  python3 tools/fit/scripts.py /tmp/fit.json

Tập của ngày N có mã 100+N, để Quay & dựng (app.js) và tools/dung dùng chung như các tập cũ.
"""
import os, sys, json, hashlib
from pathlib import Path
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

REPO = Path(__file__).resolve().parents[2]
SALT, ITER = bytes.fromhex("60370fbbacf66f1f564f02b04b4a86ad"), 310000

def key():
    p = os.environ.get("PUM_PASS")
    if not p: sys.exit("Thiếu PUM_PASS")
    return hashlib.pbkdf2_hmac("sha256", p.encode(), SALT, ITER, 32)

def meal(F, code):
    return F["recipes"].get(code) or F["eatout"][code]

def script(F, d):
    n, w = d["n"], d["workout"]
    nxt = F["days"][n] if n < 45 else None
    check = d["flag"] in ("checkin", "final") or n == 1
    L = [f"# Ngày {n}/45 · {d['title']}", "",
         f"**Tên tập:** {d['yt']['title']}", "",
         f"**Câu hỏi của tập:** Ngày {n} của 45 ngày: {d['title'][0].lower() + d['title'][1:]}, Pum làm được tới đâu?", "",
         f"**Sợi chỉ:** Một ngày thật của Pum ở Buôn Ma Thuột trong series {F['series']}: {w['title'].lower()}, ăn khoảng {d['kcal']} kcal, và Pum thử {d['try'][0].lower() + d['try'][1:]}. Không làm thon người, số đo là số thật.", "",
         f"**Dài dự kiến:** {d['yt']['len']}.", ""]
    # Mở tập
    L += ["## Mở tập (0:00–0:30)", "", "**Hook**", ""]
    if check:
        L += ["- **Hình:** Pum bước lên cân buổi sáng, quay cận mặt cân rồi quay lên mặt Pum.",
              f"- **Nói:** \"Ngày {n} trên 45 ngày Pum thử gọn đón Tết. Sáng nay Pum cân được ___ kg, eo ___ cm.\" (phản ứng thật khi nhìn số)",
              f"- **Chữ trên hình:** băng hồng \"NGÀY {n}/45\" + số cân thật ___ kg"]
    else:
        L += ["- **Hình:** Pum cầm máy buổi sáng, cầm bình nước, nhìn vào máy.",
              f"- **Nói:** \"Ngày {n} trên 45 ngày Pum thử gọn đón Tết. Hôm nay {d['title'][0].lower() + d['title'][1:]}.\"",
              f"- **Chữ trên hình:** băng hồng \"NGÀY {n}/45\" + \"{d['title']}\""]
    L += ["- **Nói thêm:** \"Hôm nay Pum thấy ___ (khỏe, mỏi chân, đói…).\"", ""]
    # Chương 1: buổi tập
    tt = next((t["t"] for t in d["timeline"] if t["ref"] == "workout"), "08:30")
    L += [f"## Chương 1 · Buổi tập ({tt})", "", "**Bắt đầu buổi tập**", "",
          f"- **Hình:** đường tới chỗ tập hoặc Pum trải thảm, đặt máy ở góc cố định ({w['where']}).",
          f"- **Nói:** \"Hôm nay là {w['title'].lower()}, khoảng {w['dur']} phút.\"",
          f"- **Chữ trên hình:** {w['title']} · {w['dur']} phút", ""]
    main = [b for b in w["blocks"] if b["ex"] not in ("warm_gen", "stretch")][:3]
    for b in main:
        e = F["ex"].get(b["ex"], {"name": b["ex"]})
        spec = " · ".join(x for x in [(b["sets"] + (" hiệp" if b["sets"] and "vòng" not in b["sets"] and b["sets"] != "1" else "")) if b["sets"] and b["sets"] != "1" else "", b["reps"], b.get("load", "")] if x)
        L += [f"**{e['name']}**", "",
              "- **Hình:** góc cố định, quay trọn 1 hiệp; thêm 1 cận chân hoặc tay để thấy tư thế.",
              f"- **Nói:** (thở, cảm giác thật) \"Bài này ___.\"",
              f"- **Chữ trên hình:** {e['name']} · " + (f"{w['dur']} phút" if b["ex"] in ("run", "walkrun", "walk") else spec), ""]
    L += ["**Xong buổi tập**", "",
          "- **Hình:** Pum ngồi nghỉ, uống nước, nói thẳng vào máy.",
          "- **Nói:** \"Xong rồi! Hôm nay mệt ___ trên 10. Bài khó nhất là ___.\"",
          f"- **Lồng tiếng:** \"Buổi {w['title'].lower()} hôm nay Pum ___. Mức tạ, quãng chạy ghi trong mô tả nha.\"", ""]
    # Chương 2: ăn uống
    L += ["## Chương 2 · Ăn gì hôm nay (9:45–18:45)", ""]
    for slot, label in (("sáng", "Bữa sáng"), ("trưa", "Bữa trưa"), ("tối", "Bữa tối")):
        m = meal(F, d["meals"][slot])
        L += [f"**{label}: {m['name']}**", ""]
        if "steps" in m:
            L += ["- **Hình:** quay tay nấu từ trên xuống, cận món khi xong.",
                  f"- **Lồng tiếng:** \"{m['name']}. {' '.join(x.rstrip('.') + '.' for x in m['steps'][:2])}\"",
                  f"- **Chữ trên hình:** {m['name']} · khoảng {m['kcal']} kcal · {m['p']} g đạm"]
        else:
            L += [f"- **Hình:** quán, món ăn đặt lên bàn, Pum gọi món ({m['where']}).",
                  f"- **Nói:** \"Bữa này ăn ngoài nè: {m['order'][0].lower() + m['order'][1:]}. Giá ___.\"",
                  f"- **Chữ trên hình:** {m['name']} · khoảng {m['kcal']} kcal · giá ___"]
        L += [""]
    # Chương 3: Pum thử
    L += ["## Chương 3 · Pum thử (10:30)", "", "**Vào việc**", "",
          "- **Hình:** Pum tới nơi hoặc mở hộp, cầm máy ngang mặt.",
          f"- **Nói:** \"Phần Pum thử của hôm nay: {d['try'][0].lower() + d['try'][1:]}.\"",
          f"- **Chữ trên hình:** PUM THỬ", "",
          "**Thử thật**", "",
          "- **Hình:** cận tay, cận món đồ, phản ứng của Pum; quay dư cảnh để dựng.",
          "- **Nói:** (phản ứng thật, thấy sao nói vậy) \"___\"", "",
          "**Chấm điểm**", "",
          "- **Hình:** Pum nói thẳng vào máy, món đồ trong khung.",
          "- **Nói:** \"Pum chấm ___ trên 10. Điểm cộng là ___, điểm trừ là ___.\"",
          "- **Chữ trên hình:** ___/10 · điểm cộng · điểm trừ", ""]
    # Chương 4: tổng kết
    L += ["## Chương 4 · Tổng kết ngày (17:10)", "", "**Đi bộ cuối ngày**", "",
          "- **Hình:** Pum đi bộ, máy cầm tay hoặc chân máy, trời chiều.",
          f"- **Nói:** \"Hôm nay Pum đi được ___ bước, tập {w['title'].split(':')[0].lower()}, ăn khoảng {d['kcal']} kcal. Cảm giác ___.\"",
          f"- **Chữ trên hình:** ___ bước · {d['kcal']} kcal", ""]
    # Cuối tập
    L += ["## Cuối tập", "", "**Hé lộ ngày mai**", "",
          "- **Hình:** Pum nói thẳng vào máy.",
          (f"- **Nói:** \"Ngày mai là ngày {n+1}: {nxt['title'][0].lower() + nxt['title'][1:]}. Bạn muốn Pum ___ hay ___? Bình luận để Pum chọn nha!\"" if nxt
           else "- **Nói:** \"Mai là mùng 1 Tết! Pum mặc đồ Tết cho mọi người xem nha. Cảm ơn mọi người đã đi cùng Pum 45 ngày.\""),
          (f"- **Chữ trên hình:** NGÀY {n+1}: {nxt['title']}" if nxt else "- **Chữ trên hình:** MÙNG 1 TẾT"), ""]
    L += ["## TikTok cắt từ tập này", ""] + [f"- **{t['hook']}** · {t['what']}" for t in d["tiktok"]] + [""]
    L += ["## Cần Pum xác nhận trước khi đăng", "",
          "- Số cân, số đo, số bước, giá tiền là số thật",
          "- Không làm thon người, không chỉnh dáng",
          "- Món nào có link affiliate thì nói rõ trong video và mô tả",
          "- Đã xin phép khi quay ở phòng gym, lớp tập, quán ăn",
          "- Không lộ mặt người lạ, biển số xe",
          "- Tất cả chỗ ___ đã điền bằng chuyện thật hoặc đã bỏ câu"]
    return "\n".join(L) + "\n"

def main(src):
    F = json.load(open(src, encoding="utf-8"))
    k = AESGCM(key())
    for d in F["days"]:
        md = script(F, d).encode("utf-8")
        iv = os.urandom(12)
        (REPO / f"scripts/tap{100 + d['n']}.enc").write_bytes(iv + k.encrypt(iv, md, None))
    print("Đã tạo", len(F["days"]), "kịch bản")

if __name__ == "__main__":
    main(sys.argv[1])
