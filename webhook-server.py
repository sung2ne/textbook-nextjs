from http.server import HTTPServer, BaseHTTPRequestHandler
import subprocess
import json
import hmac
import hashlib
import os

SECRET = os.environ.get("WEBHOOK_SECRET", "")

class WebhookHandler(BaseHTTPRequestHandler):
    def do_POST(self):
        if self.path != "/webhook/deploy":
            self.send_response(404)
            self.end_headers()
            return

        content_length = int(self.headers["Content-Length"])
        body = self.rfile.read(content_length)

        # 서명 검증
        signature = self.headers.get("X-Hub-Signature-256", "")
        expected = "sha256=" + hmac.new(
            SECRET.encode(), body, hashlib.sha256
        ).hexdigest()

        if not hmac.compare_digest(signature, expected):
            self.send_response(403)
            self.end_headers()
            return

        # 자동 배포 실행
        subprocess.Popen([
            "bash", "-c",
            "cd /app && git pull origin main && docker compose build app && docker compose up -d app"
        ])

        self.send_response(200)
        self.end_headers()
        self.wfile.write(b"Deploying...")

if __name__ == "__main__":
    server = HTTPServer(("0.0.0.0", 9000), WebhookHandler)
    server.serve_forever()
