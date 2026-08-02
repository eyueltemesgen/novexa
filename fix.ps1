# fix.ps1 – replaces all old auth imports
Get-ChildItem -Recurse -Include *.ts,*.tsx | ForEach-Object {
  $lines = Get-Content $_.FullName
  $newLines = $lines -replace "from ['\"]@/app/api/auth/\[\.\.\.nextauth\]/route['\"]", "from '@/lib/auth'"
  if ($lines -ne $newLines) {
    Set-Content $_.FullName -Value $newLines -Encoding utf8
    Write-Host "Updated: $($_.Name)" -ForegroundColor Green
  }
}