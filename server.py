#!/usr/bin/env python3
"""
Sidereus dev server — serves static files with HTTP Range request support.
This is required for proper video playback in browsers.
Binds to 0.0.0.0 for LAN access.
"""

import http.server
import os
import re
import socket
import sys

PORT = 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))


class RangeRequestHandler(http.server.SimpleHTTPRequestHandler):
    """HTTP handler that supports Range requests for video streaming."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_GET(self):
        # Check for Range header
        range_header = self.headers.get('Range')
        if range_header:
            self.handle_range_request(range_header)
        else:
            super().do_GET()

    def handle_range_request(self, range_header):
        path = self.translate_path(self.path)
        if not os.path.isfile(path):
            self.send_error(404, 'File not found')
            return

        file_size = os.path.getsize(path)
        content_type = self.guess_type(path)

        # Parse Range header: "bytes=start-end"
        match = re.match(r'bytes=(\d*)-(\d*)', range_header)
        if not match:
            self.send_error(416, 'Invalid Range')
            return

        start_str, end_str = match.group(1), match.group(2)
        start = int(start_str) if start_str else 0
        end = int(end_str) if end_str else file_size - 1

        if start >= file_size:
            self.send_error(416, 'Range Not Satisfiable')
            return

        end = min(end, file_size - 1)
        content_length = end - start + 1

        self.send_response(206)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(content_length))
        self.send_header('Content-Range', f'bytes {start}-{end}/{file_size}')
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'public, max-age=3600')
        self.end_headers()

        try:
            with open(path, 'rb') as f:
                f.seek(start)
                remaining = content_length
                buf_size = 64 * 1024  # 64KB chunks
                while remaining > 0:
                    chunk = f.read(min(buf_size, remaining))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    remaining -= len(chunk)
        except (BrokenPipeError, ConnectionResetError):
            pass  # Client disconnected — normal for video seeking

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    def log_message(self, format, *args):
        # Cleaner log output
        sys.stderr.write(f"  {self.address_string()} — {format % args}\n")


def get_local_ip():
    """Get the machine's LAN IP address."""
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(('8.8.8.8', 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return '0.0.0.0'

if __name__ == '__main__':
    local_ip = get_local_ip()

    # Get ThreadingHTTPServer if available, fallback to manual mixin if not
    try:
        HTTPServerClass = http.server.ThreadingHTTPServer
    except AttributeError:
        import socketserver
        class ThreadingHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
            daemon_threads = True
        HTTPServerClass = ThreadingHTTPServer

    server = HTTPServerClass(('0.0.0.0', PORT), RangeRequestHandler)

    print(f"\n  Sidereus dev server running:")
    print(f"  ─────────────────────────────────────")
    print(f"  Local:   http://localhost:{PORT}")
    print(f"  Network: http://{local_ip}:{PORT}")
    print(f"  ─────────────────────────────────────")
    print(f"  Serving: {DIRECTORY}")
    print(f"  Range requests: enabled (video streaming)")
    print(f"  Press Ctrl+C to stop.\n")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  Server stopped.")
        server.shutdown()
