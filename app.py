#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TIFLIQO Digital Studio — خادم الويب + API
=========================================
بدون أي مكتبات خارجية. Python 3.8+ فقط.

التشغيل:
    python app.py

الإعدادات (اختيارية) عبر متغيرات البيئة:
    TIFLIQO_ADMIN_PIN   رمز الدخول للوحة الإدارة (الافتراضي: 2468)
    TIFLIQO_WHATSAPP    رقم الواتساب بالصيغة الدولية (مثال: 212612345678)
    TIFLIQO_SECRET      مفتاح تشفير الجلسات (غيّره في الإنتاج)
    TIFLIQO_HOST        الافتراضي: 0.0.0.0
    TIFLIQO_PORT        الافتراضي: 5000
"""

import json
import mimetypes
import os
import secrets
import threading
import time
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlparse

# ------------------------------------------------------------------ الإعدادات
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TEMPLATE_DIR = os.path.join(BASE_DIR, "templates")
STATIC_DIR = os.path.join(BASE_DIR, "static")
DATA_DIR = os.path.join(BASE_DIR, "data")
DATA_FILE = os.path.join(DATA_DIR, "requests.json")

ADMIN_PIN = os.environ.get("TIFLIQO_ADMIN_PIN", "2468")
WHATSAPP_NUMBER = os.environ.get("TIFLIQO_WHATSAPP", "2126XXXXXXXX")
SECRET = os.environ.get("TIFLIQO_SECRET", "tifliqo-change-me-in-production")
HOST = os.environ.get("TIFLIQO_HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", os.environ.get("TIFLIQO_PORT", "5000")))

SESSION_COOKIE = "tifliqo_admin"
SESSION_TTL = 8 * 3600  # 8 ساعات
VALID_STATUSES = ["جديد", "قيد المعالجة", "مكتمل", "ملغي"]

_lock = threading.Lock()
_sessions = {}  # token -> انتهاء الصلاحية (timestamp)


# ------------------------------------------------------------------ التخزين
def load_requests():
    """قراءة الطلبات من ملف JSON بأمان."""
    with _lock:
        if not os.path.exists(DATA_FILE):
            return []
        try:
            with open(DATA_FILE, encoding="utf-8") as fh:
                data = json.load(fh)
            return data if isinstance(data, list) else []
        except (OSError, json.JSONDecodeError):
            return []


def save_requests(requests):
    """حفظ الذري (atomic) عبر ملف مؤقت ثم استبدال."""
    with _lock:
        os.makedirs(DATA_DIR, exist_ok=True)
        tmp = DATA_FILE + ".tmp"
        with open(tmp, "w", encoding="utf-8") as fh:
            json.dump(requests, fh, ensure_ascii=False, indent=2)
        os.replace(tmp, DATA_FILE)


def _clean(value, max_len=500):
    """تنظيف نص قادم من المستخدم."""
    if not isinstance(value, str):
        return ""
    return value.strip()[:max_len]


def _next_id(requests):
    new_id = int(time.time() * 1000)
    existing = {r.get("id") for r in requests}
    while new_id in existing:
        new_id += 1
    return new_id


# ------------------------------------------------------------------ الجلسات
def create_session():
    token = secrets.token_urlsafe(24)
    _sessions[token] = time.time() + SESSION_TTL
    return token


def get_session(cookie_header):
    if not cookie_header:
        return None
    cookie = SimpleCookie()
    try:
        cookie.load(cookie_header)
    except Exception:
        return None
    morsel = cookie.get(SESSION_COOKIE)
    if not morsel:
        return None
    token = morsel.value
    expiry = _sessions.get(token)
    if not expiry:
        return None
    if expiry < time.time():
        _sessions.pop(token, None)
        return None
    return token


def destroy_session(token):
    if token:
        _sessions.pop(token, None)


# ------------------------------------------------------------------ الردود
def json_response(status, payload, headers=None):
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    return status, "application/json; charset=utf-8", body, headers or {}


def html_response(status, html_text, headers=None):
    return status, "text/html; charset=utf-8", html_text.encode("utf-8"), headers or {}


def not_found():
    return json_response(404, {"error": "المسار غير موجود"})


def read_template(name):
    path = os.path.join(TEMPLATE_DIR, name)
    with open(path, encoding="utf-8") as fh:
        return fh.read().replace("__WHATSAPP__", WHATSAPP_NUMBER)


def serve_static(path):
    rel = unquote(path[len("/static/"):])
    full = os.path.normpath(os.path.join(STATIC_DIR, rel))
    if not full.startswith(STATIC_DIR) or not os.path.isfile(full):
        return json_response(404, {"error": "ملف غير موجود"})
    mime, _ = mimetypes.guess_type(full)
    with open(full, "rb") as fh:
        data = fh.read()
    headers = {
        "Cache-Control": "public, max-age=3600",
        "X-Content-Type-Options": "nosniff",
    }
    return 200, mime or "application/octet-stream", data, headers


def require_admin(cookie_header):
    """يعيد token الجلسة أو None."""
    return get_session(cookie_header)


# ------------------------------------------------------------------ الموجه
def route(method, path, body, cookie_header):
    """موجه الطلبات — قابل للاختبار بدون خادم حقيقي."""

    # ---------- الصفحات ----------
    if method == "GET" and path in ("/", "/index.html"):
        return html_response(200, read_template("index.html"), _security_headers())
    if method == "GET" and path == "/contact.html":
        return html_response(200, read_template("contact.html"), _security_headers())
    if method == "GET" and path == "/admin.html":
        return html_response(200, read_template("admin.html"), _security_headers())

    # ---------- ملفات ثابتة ----------
    if method == "GET" and path.startswith("/static/"):
        status, ctype, data, headers = serve_static(path)
        headers.update(_security_headers())
        return status, ctype, data, headers

    # ---------- إعدادات عامة ----------
    if method == "GET" and path == "/api/config":
        return json_response(200, {"whatsapp": WHATSAPP_NUMBER})

    # ---------- إنشاء طلب (عام) ----------
    if method == "POST" and path == "/api/requests":
        if not isinstance(body, dict):
            return json_response(400, {"error": "بيانات غير صالحة"})
        name = _clean(body.get("name"), 100)
        phone = _clean(body.get("phone"), 30)
        service = _clean(body.get("service"), 150)
        if not name or not phone or not service:
            return json_response(400, {"error": "الاسم والهاتف والخدمة إجبارية"})
        requests = load_requests()
        item = {
            "id": _next_id(requests),
            "name": name,
            "phone": phone,
            "business": _clean(body.get("business"), 150),
            "service": service,
            "budget": _clean(body.get("budget"), 50),
            "date": _clean(body.get("date"), 20),
            "details": _clean(body.get("details"), 2000),
            "status": "جديد",
            "amount": 0,
            "createdAt": time.strftime("%Y-%m-%dT%H:%M:%S", time.localtime()),
        }
        requests.append(item)
        save_requests(requests)
        return json_response(201, {"ok": True, "id": item["id"]})

    # ---------- تسجيل الدخول ----------
    if method == "POST" and path == "/api/admin/login":
        if not isinstance(body, dict):
            return json_response(400, {"error": "بيانات غير صالحة"})
        pin = str(body.get("pin", ""))
        if not secrets.compare_digest(pin, ADMIN_PIN):
            time.sleep(0.8)  # إبطاء محاولات التخمين
            return json_response(401, {"error": "رمز الدخول غير صحيح"})
        token = create_session()
        cookie = f"{SESSION_COOKIE}={token}; Path=/; HttpOnly; SameSite=Lax; Max-Age={SESSION_TTL}"
        return json_response(200, {"ok": True}, {"Set-Cookie": cookie})

    if method == "POST" and path == "/api/admin/logout":
        token = get_session(cookie_header)
        destroy_session(token)
        cookie = f"{SESSION_COOKIE}=; Path=/; HttpOnly; Max-Age=0"
        return json_response(200, {"ok": True}, {"Set-Cookie": cookie})

    if method == "GET" and path == "/api/admin/me":
        logged = get_session(cookie_header) is not None
        return json_response(200, {"logged": logged})

    # ---------- كل ما يلي يتطلب صلاحية الإدارة ----------
    token = require_admin(cookie_header)
    if token is None:
        return json_response(401, {"error": "غير مسجل الدخول"})

    if method == "GET" and path == "/api/requests":
        return json_response(200, {"requests": load_requests()})

    match = re_match_id(path)
    if match is not None:
        req_id = match
        requests = load_requests()

        if method == "GET":
            for r in requests:
                if r.get("id") == req_id:
                    return json_response(200, r)
            return json_response(404, {"error": "الطلب غير موجود"})

        if method in ("PATCH", "PUT"):
            if not isinstance(body, dict):
                return json_response(400, {"error": "بيانات غير صالحة"})
            for r in requests:
                if r.get("id") == req_id:
                    status = _clean(body.get("status"), 20)
                    if status in VALID_STATUSES:
                        r["status"] = status
                    try:
                        amount = float(body.get("amount", r.get("amount", 0)))
                        r["amount"] = max(0, round(amount, 2))
                    except (TypeError, ValueError):
                        pass
                    save_requests(requests)
                    return json_response(200, r)
            return json_response(404, {"error": "الطلب غير موجود"})

        if method == "DELETE":
            remaining = [r for r in requests if r.get("id") != req_id]
            if len(remaining) == len(requests):
                return json_response(404, {"error": "الطلب غير موجود"})
            save_requests(remaining)
            return json_response(200, {"ok": True})

    return not_found()


def re_match_id(path):
    """يطابق /api/requests/<رقم> ويعيد الرقم أو None."""
    prefix = "/api/requests/"
    if not path.startswith(prefix):
        return None
    tail = path[len(prefix):].strip("/")
    if tail.isdigit():
        return int(tail)
    return None


def _security_headers():
    return {
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "same-origin",
    }


# ------------------------------------------------------------------ الخادم
class TifliqoHandler(BaseHTTPRequestHandler):
    server_version = "Tifliqo/1.0"

    def _dispatch(self, method):
        parsed = urlparse(self.path)
        path = parsed.path
        try:
            length = int(self.headers.get("Content-Length", 0) or 0)
        except ValueError:
            length = 0
        raw = self.rfile.read(length) if length else b""
        body = None
        if raw and "application/json" in (self.headers.get("Content-Type") or ""):
            try:
                body = json.loads(raw.decode("utf-8"))
            except (ValueError, UnicodeDecodeError):
                body = None

        try:
            status, ctype, data, headers = route(method, path, body, self.headers.get("Cookie"))
        except Exception as exc:  # لا نُسقط الخادم أبداً
            print("Server error:", exc)
            status, ctype, data, headers = json_response(500, {"error": "خطأ داخلي في الخادم"})

        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        for key, value in headers.items():
            self.send_header(key, value)
        self.end_headers()
        if data:
            self.wfile.write(data)

    do_GET = lambda self: self._dispatch("GET")
    do_POST = lambda self: self._dispatch("POST")
    do_PATCH = lambda self: self._dispatch("PATCH")
    do_PUT = lambda self: self._dispatch("PUT")
    do_DELETE = lambda self: self._dispatch("DELETE")

    def log_message(self, fmt, *args):
        print("%s - %s" % (self.address_string(), fmt % args))


def main():
    os.makedirs(DATA_DIR, exist_ok=True)
    server = ThreadingHTTPServer((HOST, PORT), TifliqoHandler)
    print("=" * 50)
    print("  TIFLIQO Digital Studio")
    print(f"  الموقع:      http://localhost:{PORT}")
    print(f"  لوحة الإدارة: http://localhost:{PORT}/admin.html")
    print("=" * 50)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nتوقف الخادم.")
        server.server_close()


if __name__ == "__main__":
    main()
