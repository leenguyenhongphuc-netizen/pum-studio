#!/usr/bin/env python3
"""Sinh kịch bản quay chi tiết cho 45 ngày (scripts/tap101.enc … tap145.enc) từ fit.json.

  export PUM_PASS=<mật khẩu>
  python3 tools/fit/enc.py open fit.enc /tmp/fit.json
  python3 tools/fit/scripts.py /tmp/fit.json            # tạo 45 file
  python3 tools/fit/scripts.py /tmp/fit.json --print 7  # xem kịch bản ngày 7

Tập của ngày N có mã 100+N; Quay & dựng (app.js, dung.html) và tools/dung dùng chung như các tập cũ.
Mỗi cảnh có: Hình, Nói (kiểu A/B), Nói thêm, Lồng tiếng, Chữ trên hình, Quay thêm, Review.
"""
import os, sys, json, hashlib, re
from pathlib import Path
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

REPO = Path(__file__).resolve().parents[2]
SALT, ITER = bytes.fromhex("60370fbbacf66f1f564f02b04b4a86ad"), 310000
HOW = ("\"Nói tại chỗ\" là câu Pum nói lúc cầm máy: đọc lướt cho nhớ ý rồi nói bằng giọng mình, chọn kiểu A hoặc B. "
       "Chỗ trong ngoặc tròn là phản ứng thật, thấy sao nói vậy. \"Lồng tiếng\" thu tối về nhà bằng nút Thu giọng, sửa theo chuyện thật. "
       "Chỗ ___ là số thật hoặc cảm nhận thật, quay xong mới điền; không đúng thì bỏ câu. \"Quay thêm\" là cảnh nền để lúc dựng có chỗ đặt lồng tiếng. "
       "\"Review\" là câu nói về món đồ đang dùng, nói tự nhiên như kể cho bạn nghe, luôn có 1 điểm trừ.")

def key():
    p = os.environ.get("PUM_PASS")
    if not p: sys.exit("Thiếu PUM_PASS")
    return hashlib.pbkdf2_hmac("sha256", p.encode(), SALT, ITER, 32)

low = lambda t: t[:1].lower() + t[1:] if t else t

def script(F, d):
    n, w = d["n"], d["workout"]
    nxt = F["days"][n] if n < 45 else None
    ev = d.get("event")
    check = d["flag"] in ("checkin", "final") or n == 1
    meal = lambda c: F["recipes"].get(c) or F["eatout"][c]
    main = [b for b in w["blocks"] if b["ex"] not in ("warm_gen", "stretch")]
    L = [f"# Ngày {n}/45 · {d['title']}", "",
         f"**Tên tập:** {d['title']} | Ngày {n}/45 {F['series']}", "",
         f"**Câu hỏi của tập:** {d['title']}", "",
         f"**Sợi chỉ:** Một ngày thật của Pum ở Buôn Ma Thuột trong {F['series']}: {low(w['title'])}, ăn khoảng {d['kcal']} kcal"
         + (f", {low(ev['name'])} ở Buôn Mê" if ev else "") + f", Pum thử {low(d['try'])}. Cuối ngày Pum kể: {low(d['story'])}.", "",
         f"**Dài dự kiến:** {d['yt']['len']}.", "", f"**Cách đọc:** {HOW}", ""]
    tlg = lambda kind: next((t["g"] for t in d["timeline"] if t["kind"] == kind), {})
    def beat(title, items):
        L.extend([f"**{title}**", ""] + [f"- **{k}:** {v}" for k, v in items if v] + [""])

    L += ["## Mở tập (0:00–0:45)", ""]
    if check:
        beat("Hook", [("Minh hoạ", "scene:scale"), ("Hình", "Pum bước lên cân buổi sáng, quay cận mặt cân 3 giây rồi đưa máy lên mặt Pum."),
                      ("Nói", f"chọn 1 trong 2. A: \"Ngày {n} trên 45. Lên cân công khai nè… ___ kg.\" (để phản ứng thật) B: \"{d['title']} Pum cân cho mọi người xem luôn.\""),
                      ("Nói thêm", "\"Eo hôm nay ___ cm" + (", đây là mốc so sánh của cả series.\"" if n == 1 else ", so với Ngày 1 là ___.\"")),
                      ("Chữ trên hình", f"băng hồng \"NGÀY {n}/45\" + số cân thật ___ kg"),
                      ("Quay thêm", "cận mặt cân, cận thước dây quanh eo")])
    else:
        beat("Hook", [("Minh hoạ", "scene:story"), ("Hình", "Pum cầm máy buổi sáng, tóc buộc gọn, cầm bình nước, nhìn thẳng vào máy."),
                      ("Nói", f"chọn 1 trong 2. A: \"Ngày {n} trên 45 của Tết Này Pum Khác. {d['title']}\" B: \"Hôm nay Pum có một câu hỏi: {low(d['title'])}\""),
                      ("Nói thêm", "\"Sáng nay Pum thấy ___ (khỏe, mỏi chân, đói…).\""),
                      ("Chữ trên hình", f"băng hồng \"NGÀY {n}/45\" + \"{d['title']}\""),
                      ("Quay thêm", (ev["film"] if ev else "cảnh đẹp nhất trong ngày") + ", để chèn 3 giây đầu tập")])
    beat("Xem trước cả ngày", [("Hình", "cắt nhanh 4 cảnh của ngày (làm lúc dựng): bài tập, món ăn, Pum thử" + (", " + low(ev["name"]) if ev else "") + "."),
                               ("Lồng tiếng", f"\"Hôm nay có {low(w['title'])}, Pum ăn {low(meal(d['meals']['trưa'])['name'])}, rồi {low(d['try'])}.\"")])

    ch = 1
    t_tr = next((t for t in d["timeline"] if t["ref"] == "workout"), None)
    if t_tr:
        L += [f"## Chương {ch} · Buổi tập ({t_tr['t']})", ""]; ch += 1
        beat("Bắt đầu buổi tập", [("Minh hoạ", "scene:" + (t_tr["g"].get("scene") or "gym")), ("Hình", f"đường tới chỗ tập hoặc Pum trải thảm ({w['where']}); đặt máy trên chân, chéo 45 độ, cao ngang hông."),
                                  ("Nói", f"A: \"Hôm nay {low(w['title'])}, khoảng {w['dur']} phút.\" B: \"Buổi {w['title'].split(':')[0]} thứ ___ của Pum, tuần này tăng lên ___.\""),
                                  ("Review", d["review"]["line"]),
                                  ("Chữ trên hình", f"{w['title']} · {w['dur']} phút")])
        for b in main[:4]:
            e = F["ex"].get(b["ex"], {"name": b["ex"]}); sh = F["share"].get(b["ex"])
            spec = " · ".join(x for x in [b["sets"] + (" hiệp" if b["sets"] and "vòng" not in b["sets"] and b["sets"] != "1" else "") if b["sets"] not in ("1", "") else "", b["reps"], b.get("load", "")] if x)
            if b["ex"] in ("run", "walkrun", "walk"): spec = f"{w['dur']} phút"
            beat(e["name"], [("Minh hoạ", "ex:" + b["ex"]), ("Hình", "góc cố định, quay trọn 1 hiệp; thêm 1 cận chân hoặc tay để thấy tư thế."),
                             ("Nói", f"\"{sh[0]}.\"" if sh else "(thở, cảm giác thật) \"Bài này ___.\""),
                             ("Nói thêm", f"mẹo của Pum: \"{sh[1]}.\"" if sh else ""),
                             ("Chữ trên hình", f"{e['name']} · {spec}"),
                             ("Quay thêm", "cận mặt Pum lúc gắng sức, cận tay cầm tạ hoặc chân tiếp đất")])
        phase = {1: "Hai tuần đầu Pum tập tạ nhẹ để học đúng tư thế trước.", 2: "Tuần 3–4 Pum tăng tạ thêm chút khi đã làm đủ số lần đúng tư thế.", 3: "Hai tuần cuối Pum giữ mức tạ, tăng số hiệp, và chạy liền 30 phút."}[d["phase"]]
        beat("Xong buổi tập", [("Hình", "Pum ngồi nghỉ, uống nước, nói thẳng vào máy."),
                               ("Nói", "\"Xong rồi! Hôm nay mệt ___ trên 10. Bài khó nhất là ___.\""),
                               ("Lồng tiếng", f"\"{phase} Ai tập theo ở nhà thì bắt đầu nhẹ hơn Pum cũng được nha.\""),
                               ("Chữ trên hình", "Mức tạ hôm nay: ___ · ghi trong mô tả")])

    L += [f"## Chương {ch} · Ăn gì hôm nay", ""]; ch += 1
    for slot, label in (("sáng", "Bữa sáng"), ("trưa", "Bữa trưa"), ("tối", "Bữa tối")):
        code = d["meals"][slot]; m = meal(code); why = F["rwhy"].get(code, "")
        if "steps" in m:
            beat(f"{label}: {m['name']}", [("Minh hoạ", f"dish:{code}"), ("Hình", "máy chĩa từ trên xuống mặt bàn, thấy tay và nồi chảo; cận món khi xong."),
                                         ("Nói", f"\"{label} của Pum: {low(m['name'])}. {why}.\"" if why else f"\"{label} của Pum: {low(m['name'])}.\""),
                                         ("Lồng tiếng", f"\"{' '.join(x.rstrip('.') + '.' for x in m['steps'])} {m.get('tip', '')}.\""),
                                         ("Chữ trên hình", f"{m['name']} · ~{m['kcal']} kcal · {m['p']} g đạm · ___ nghìn/phần"),
                                         ("Quay thêm", "cận nguyên liệu trước khi nấu, hơi nóng bốc lên")])
        else:
            beat(f"{label}: {m['name']}", [("Minh hoạ", f"dish:{code}"), ("Hình", f"quán, món đặt lên bàn, Pum gọi món ({m['where']})."),
                                         ("Nói", f"\"Bữa này ăn ngoài nè. Pum gọi {low(m['order'])}. Giá ___.\""),
                                         ("Nói thêm", f"\"Khoảng {m['kcal']} kcal, vẫn nằm trong kế hoạch, không cần nhịn.\""),
                                         ("Chữ trên hình", f"{m['name']} · ~{m['kcal']} kcal · giá ___")])

    if any(t["t"] == "10:30" for t in d["timeline"]):
        L += [f"## Chương {ch} · Pum thử (10:30)", ""]; ch += 1
        tg = next((t["g"] for t in d["timeline"] if t["t"] == "10:30"), {})
        beat("Vào việc", [("Minh hoạ", "scene:" + (tg.get("scene") or "unbox")), ("Hình", "Pum tới nơi hoặc mở hộp, cầm máy ngang mặt."),
                          ("Nói", f"A: \"Phần Pum thử hôm nay: {low(d['try'])}.\" B: \"Bạn đoán xem Pum sẽ chấm mấy điểm?\""),
                          ("Chữ trên hình", "PUM THỬ")])
        beat("Thử thật", [("Hình", "cận tay, cận món đồ, phản ứng của Pum; quay dư cảnh để dựng."),
                          ("Nói", "(phản ứng thật, thấy sao nói vậy) \"___\""),
                          ("Review", d["review"]["line"]),
                          ("Quay thêm", "cận nhãn, giá, chi tiết món đồ")])
        beat("Chấm điểm", [("Hình", "Pum nói thẳng vào máy, món đồ trong khung."),
                           ("Nói", "\"Pum chấm ___ trên 10. Điểm cộng là ___, điểm trừ là ___. Hợp với ai ___.\""),
                           ("Nói thêm", "\"Link Pum để trong mô tả, là link affiliate nha.\" (chỉ nói khi có link)"),
                           ("Chữ trên hình", "___/10 · điểm cộng · điểm trừ")])
    if ev and ev["t"] >= "17:00":
        L += [f"## Chương {ch} · {ev['name']} ({ev['t']})", ""]; ch += 1
        eg = next((t["g"] for t in d["timeline"] if t["kind"] == "event" and t["t"] >= "17:00"), {})
        beat(ev["name"], [("Minh hoạ", "scene:" + (eg.get("scene") or "story")), ("Hình", ev["film"] + "."),
                          ("Nói", f"\"Hôm nay {low(ev['name'])} ở Buôn Mê nè. {ev['do'][0]}.\""),
                          ("Nói thêm", "\"Mọi người ở Buôn Mê thì ___.\" (gợi người xem kể)"),
                          ("Quay thêm", "cảnh rộng, đèn, người đi lại (không quay rõ mặt người lạ)")])

    L += [f"## Chương {ch} · Chuyện của Pum", ""]; ch += 1
    beat("Vừa đi vừa kể", [("Minh hoạ", "scene:story"), ("Hình", "Pum cầm máy đi bộ chiều, máy hơi cao hơn mắt, đi chậm khi nói."),
                           ("Nói", f"Pum trả lời câu hỏi bằng chuyện thật, 1–2 phút: \"{d['story']}?\""),
                           ("Nói thêm", "\"Còn bạn thì sao? Kể Pum nghe dưới bình luận nha.\""),
                           ("Quay thêm", "chân bước, trời chiều, đường phố Buôn Mê")])

    L += ["## Cuối tập", ""]
    beat("Tổng kết ngày", [("Hình", "Pum ngồi nói thẳng vào máy hoặc màn hình đồng hồ, app đếm bước."),
                           ("Nói", f"\"Hôm nay Pum đi được ___ bước, tập {w['title'].split(':')[0]}, ăn khoảng {d['kcal']} kcal. Cảm giác ___.\""),
                           ("Chữ trên hình", f"___ bước · {d['kcal']} kcal · {d['protein']} g đạm")])
    if nxt:
        beat("Hé lộ ngày mai", [("Hình", "Pum nói thẳng vào máy."),
                               ("Nói", f"A: \"Ngày mai: {low(nxt['title'])}\" B: \"Mai Pum thử {low(nxt['try'])}. Bạn muốn Pum ___ hay ___? Bình luận để Pum chọn nha!\""),
                               ("Chữ trên hình", f"NGÀY {n+1}: {nxt['title']}")])
    else:
        beat("Hẹn mùng 1", [("Nói", "\"Mai là mùng 1 Tết! Pum mặc đồ Tết cho mọi người xem nha. Cảm ơn mọi người đã đi cùng Pum 45 ngày.\""), ("Chữ trên hình", "MÙNG 1 TẾT")])
    L += ["## TikTok cắt từ tập này", ""] + [f"- **{t['hook']}** · {t['what']}" for t in d["tiktok"]] + [""]
    L += ["## Cần Pum xác nhận trước khi đăng", "",
          "- Số cân, số đo, số bước, giá tiền là số thật",
          "- Không làm thon người, không chỉnh dáng",
          "- Món nào có link affiliate thì nói rõ trong video và mô tả",
          "- Đã xin phép khi quay ở phòng gym, lớp tập, quán ăn",
          "- Không lộ mặt người lạ, biển số xe",
          "- Tất cả chỗ ___ đã điền bằng chuyện thật hoặc đã bỏ câu"]
    return "\n".join(L) + "\n"

def voice_lines(F):
    """Các câu có nút Nghe: Nói…/Lồng tiếng trong kịch bản và câu nói trong hướng dẫn của app"""
    out = set()
    for d in F["days"]:
        for line in script(F, d).splitlines():
            m = re.match(r"^- \*\*(.+?):\*\* (.*)$", line)
            if m and re.match(r"^(Nói|Lồng tiếng)", m.group(1)): out.add(m.group(2).replace("**", ""))
        for t in d["timeline"]:
            g = t.get("g") or {}
            for x in g.get("say", []): out.add(x)
            if g.get("vo"): out.add(g["vo"])
    return sorted(out)

def main(src):
    F = json.load(open(src, encoding="utf-8"))
    k = AESGCM(key())
    for d in F["days"]:
        md = script(F, d).encode("utf-8")
        iv = os.urandom(12)
        (REPO / f"scripts/tap{100 + d['n']}.enc").write_bytes(iv + k.encrypt(iv, md, None))
    print("Đã tạo", len(F["days"]), "kịch bản")

if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[2] == "--print":
        F = json.load(open(sys.argv[1], encoding="utf-8")); print(script(F, F["days"][int(sys.argv[3]) - 1]))
    else:
        main(sys.argv[1])
