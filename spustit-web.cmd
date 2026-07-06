@echo off
set "NODE_BIN=C:\Users\700313\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin"
set "PNPM=C:\Users\700313\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\pnpm.cmd"
set "PATH=%NODE_BIN%;%PATH%"
cd /d "%~dp0"
"%PNPM%" dev --hostname 127.0.0.1 --port 3001
pause
