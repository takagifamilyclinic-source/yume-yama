@echo off
rem ゆめやまをPCで試す（確認用の一時サーバー。ポートは PORTS.md の 8818）
cd /d "%~dp0"
start "" http://127.0.0.1:8818/
python -m http.server 8818 --bind 127.0.0.1
