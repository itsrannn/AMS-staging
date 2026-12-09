# Windows desktop companion. Run under your own account with licensed Word and Excel.
param([Parameter(Mandatory=$true)][string]$Folder)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$installed=@((New-Object System.Drawing.Text.InstalledFontCollection).Families | ForEach-Object Name)
$dir=Get-Item -LiteralPath $Folder
if (-not $dir.PSIsContainer) { throw 'Select a local folder.' }
Write-Host "AMS is monitoring $($dir.FullName). Press Ctrl+C to stop."
while ($true) {
 foreach ($job in Get-ChildItem -LiteralPath $dir.FullName -Filter 'ams-*.request.json' -File) {
  $stem=$job.Name.Substring(0,$job.Name.Length-13)
  if ($stem -notmatch '^ams-[a-f0-9-]{36}$') { continue }
  $pdf=Join-Path $dir.FullName ($stem+'.pdf')
  $fail=Join-Path $dir.FullName ($stem+'.error.txt')
  $done=Join-Path $dir.FullName ($stem+'.done')
  if ((Test-Path -LiteralPath $done) -or (Test-Path -LiteralPath $fail)) { continue }
  $app=$null
  $doc=$null
  try {
   $task=Get-Content -LiteralPath $job.FullName -Raw | ConvertFrom-Json
   if ($task.ext -notin @('docx','xlsx')) { throw 'Unsupported Office format.' }
   foreach ($font in $task.fonts) { if ($font -notin $installed) { throw "Missing font: $font" } }
   $src=Join-Path $dir.FullName ($stem+'.'+$task.ext)
   if ((Get-FileHash -LiteralPath $src -Algorithm SHA256).Hash -ne $task.sha256) { throw 'Office file checksum mismatch.' }
   if ($task.ext -eq 'docx') {
    $app=New-Object -ComObject Word.Application
    $app.Visible=$false
    $app.DisplayAlerts=0
    $app.AutomationSecurity=3
    $app.Options.UpdateLinksAtOpen=$false
    $doc=$app.Documents.Open($src,$false,$true,$false)
    $doc.ExportAsFixedFormat($pdf,17)
   } else {
    $app=New-Object -ComObject Excel.Application
    $app.Visible=$false
    $app.DisplayAlerts=$false
    $app.AutomationSecurity=3
    $doc=$app.Workbooks.Open($src,0,$true)
    $app.CalculateFull()
    $doc.ExportAsFixedFormat(0,$pdf)
   }
   [IO.File]::WriteAllText($done,'ok')
  } catch { [IO.File]::WriteAllText($fail,$_.Exception.Message) }
  finally {
   if ($null -ne $doc) { $doc.Close($false);[void][Runtime.InteropServices.Marshal]::ReleaseComObject($doc) }
   if ($null -ne $app) { $app.Quit();[void][Runtime.InteropServices.Marshal]::ReleaseComObject($app) }
  }
 }
 Start-Sleep -Milliseconds 500
}
