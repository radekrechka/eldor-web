$ErrorActionPreference = "Stop"
$nodeBin = "C:\Users\700313\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin"
$pnpm = "C:\Users\700313\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\pnpm.cmd"
$env:Path = "$nodeBin;$env:Path"
Set-Location $PSScriptRoot
& $pnpm dev --hostname 127.0.0.1 --port 3001
