$ErrorActionPreference = "Stop"
Set-Location C:\nexrat
pyinstaller --noconfirm --clean --onefile --noconsole --name NexAgent --distpath C:\nexrat\dist --workpath C:\nexrat\build --specpath C:\nexrat\builder --hidden-import psutil --hidden-import mss --hidden-import mss.windows --collect-submodules mss --hidden-import PIL --hidden-import PIL.Image agent\agent.py
Write-Host "BITDI: C:\nexrat\dist\NexAgent.exe" -ForegroundColor Green
