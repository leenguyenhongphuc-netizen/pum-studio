#!/usr/bin/env python3
"""Khoá / mở dữ liệu series 45 ngày (fit.enc) bằng mật khẩu Pum Studio.

  export PUM_PASS=<mật khẩu>
  python3 tools/fit/enc.py lock  fit.json  fit.enc   # json -> fit.enc
  python3 tools/fit/enc.py open  fit.enc   fit.json  # fit.enc -> json để sửa

Không bao giờ commit fit.json: repo đang công khai.
"""
import os, sys, json, hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

SALT, ITER = bytes.fromhex("60370fbbacf66f1f564f02b04b4a86ad"), 310000

def key():
    p = os.environ.get("PUM_PASS")
    if not p: sys.exit("Thiếu PUM_PASS")
    return hashlib.pbkdf2_hmac("sha256", p.encode(), SALT, ITER, 32)

def lock(src, dst):
    data = json.load(open(src, encoding="utf-8"))
    js = "window.FIT = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";"
    iv = os.urandom(12)
    open(dst, "wb").write(iv + AESGCM(key()).encrypt(iv, js.encode("utf-8"), None))

def unlock(src, dst):
    b = open(src, "rb").read()
    js = AESGCM(key()).decrypt(b[:12], b[12:], None).decode("utf-8")
    body = js[len("window.FIT = "):].rstrip().rstrip(";")
    json.dump(json.loads(body), open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    cmd, a, b = sys.argv[1:4]
    {"lock": lock, "open": unlock}[cmd](a, b)
