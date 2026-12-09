#!/usr/bin/env python3
"""Tạo giọng đọc mẫu Hoài My (edge-tts, miễn phí) cho mọi câu Nói tại chỗ / Lồng tiếng của Ổ Mê.

  python3 tools/ome/voice.py                          # tên boss để trống: đọc "Chó 1, Chó 2, Mèo"
  python3 tools/ome/voice.py --c1 Lu --c2 Bơ --m Mây  # sau khi Pum nhập tên trong Cài đặt

File lưu ở audio/ome/<mã>.mp3, mã = 16 ký tự đầu SHA-1 của câu đã làm sạch (giống TTS.clean trong ome.js).
Câu nào đã có file thì bỏ qua. Máy đi qua proxy: đặt TTS_CA=<đường dẫn chứng chỉ>.
"""
import os, sys, re, json, hashlib, asyncio, subprocess, argparse
from pathlib import Path
if os.environ.get("TTS_CA"):
    import certifi; certifi.where = lambda: os.environ["TTS_CA"]
import edge_tts

REPO = Path(__file__).resolve().parents[2]
VOICE = "vi-VN-HoaiMyNeural"
OUT = REPO / "audio" / "ome"

def clean(t):
    t = re.sub(r"\([^)]*\)", " ", t)
    t = re.sub(r"_{2,}", " … ", t)
    t = re.sub(r"[“”\"«»\[\]]", "", t)
    t = re.sub(r"(^|\s)([AB]):\s*", lambda m: f"{m.group(1)}Cách {m.group(2)}. ", t)
    return re.sub(r"\s+", " ", t).strip()

def lines(names):
    js = "global.window={};" + (REPO / "ome-data.js").read_text(encoding="utf-8") + ";process.stdout.write(JSON.stringify(window.OME))"
    O = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout)
    fill = lambda s: s.replace("{c1}", names["c1"]).replace("{c2}", names["c2"]).replace("{m}", names["m"])
    out = []
    for e in O["eps"]:
        for s in e["shots"]:
            for k in ("say", "vo"):
                if s.get(k):
                    t = clean(fill(s[k]))
                    if re.search(r"[A-Za-zÀ-ỹ]", t): out.append(t)
    return sorted(set(out))

async def one(sem, text, out):
    async with sem:
        for attempt in range(3):
            try:
                buf = bytearray()
                async for ch in edge_tts.Communicate(text, VOICE, rate="-5%").stream():
                    if ch["type"] == "audio": buf += ch["data"]
                if not buf: raise RuntimeError("rỗng")
                out.write_bytes(bytes(buf)); return True
            except Exception:
                await asyncio.sleep(2 + attempt * 3)
        print("lỗi:", text[:60]); return False

async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--c1", default="[Chó 1]"); ap.add_argument("--c2", default="[Chó 2]"); ap.add_argument("--m", default="[Mèo]")
    a = ap.parse_args(); OUT.mkdir(parents=True, exist_ok=True)
    todo = []
    for t in lines({"c1": a.c1, "c2": a.c2, "m": a.m}):
        h = hashlib.sha1(t.encode("utf-8")).hexdigest()[:16]
        p = OUT / f"{h}.mp3"
        if not p.exists(): todo.append((t, p))
    print(f"cần tạo {len(todo)} câu")
    sem = asyncio.Semaphore(4)
    r = await asyncio.gather(*[one(sem, t, p) for t, p in todo])
    print(f"xong {sum(r)}/{len(todo)}")

asyncio.run(main())
