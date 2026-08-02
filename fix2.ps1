# fix2.ps1 – simple string replacement (no regex)
$old = "from '@/app/api/auth/[...nextauth]/route'"
$new = "from '@/lib/auth'"

Get-ChildItem -Recurse -Include *.ts,*.tsx | ForEach-Object {
  $content = Get-Content $_.FullName -Raw
  if ($content -match $old) {
    $newContent = $content -replace $old, $new
    Set-Content $_.FullName -Value $newContent -Encoding utf8
    Write-Host "Updated: $($_.Name)" -ForegroundColor Green
  }
}