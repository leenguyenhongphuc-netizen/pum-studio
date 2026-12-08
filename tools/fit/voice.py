#!/usr/bin/env python3
"""Tạo giọng đọc mẫu (Hoài My, miễn phí qua edge-tts) cho mọi câu Nói/Lồng tiếng của 45 ngày.

  export PUM_PASS=<mật khẩu>
  python3 tools/fit/voice.py /tmp/fit.json

File lưu ở audio/<mã>.enc (mã = 16 ký tự đầu SHA-1 của câu đã làm sạch, giống TTS.clean trong app.js),
đã mã hoá bằng mật khẩu Pum Studio. Câu nào đã có file thì bỏ qua.
"""
import os, sys, re, json, hashlib, asyncio
from pathlib import Path
if os.environ.get("TTS_CA"):            # máy đi qua proxy có chứng chỉ riêng
    import certifi; certifi.where = lambda: os.environ["TTS_CA"]
import edge_tts
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
sys.path.insert(0, str(Path(__file__).parent))
from scripts import voice_lines, key

REPO = Path(__file__).resolve().parents[2]
VOICE = "vi-VN-HoaiMyNeural"

def clean(t):
    t = re.sub(r"\([^)]*\)", " ", t); t = re.sub(r"_{2,}", " … ", t); t = re.sub(r"[“”\"«»]", "", t)
    return re.sub(r"\s+", " ", t).strip()

async def one(sem, k, text, out):
    async with sem:
        for attempt in range(3):
            try:
                buf = bytearray()
                async for ch in edge_tts.Communicate(text, VOICE).stream():
                    if ch["type"] == "audio": buf += ch["data"]
                if not buf: raise RuntimeError("rỗng")
                iv = os.urandom(12); out.write_bytes(iv + AESGCM(k).encrypt(iv, bytes(buf), None)); return True
            except Exception as e:
                await asyncio.sleep(2 + attempt * 3)
        print("lỗi:", text[:60]); return False

async def main(src):
    F = json.load(open(src, encoding="utf-8")); k = key()
    jobs, sem = [], asyncio.Semaphore(3)
    for line in voice_lines(F):
        c = clean(line)
        if not c: continue
        h = hashlib.sha1(c.encode("utf-8")).hexdigest()[:16]
        out = REPO / f"audio/{h}.enc"
        if not out.exists(): jobs.append(one(sem, k, c, out))
    print("Cần tạo", len(jobs), "câu")
    res = await asyncio.gather(*jobs)
    print("Xong", sum(res), "/", len(jobs))

if __name__ == "__main__":
    asyncio.run(main(sys.argv[1]))
