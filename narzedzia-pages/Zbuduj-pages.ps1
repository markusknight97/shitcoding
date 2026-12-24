param([string]$OutputFolder = '')
$ErrorActionPreference = 'Stop'
try {
  $app = Split-Path -Parent $PSScriptRoot
  $command = Get-Command node -CommandType Application -ErrorAction SilentlyContinue
  if (!$command) { throw 'Wymagany Node.js 22 lub nowszy na komputerze deweloperskim.' }
  if ([int]((& $command.Source --version).Trim().TrimStart('v').Split('.')[0]) -lt 22) { throw 'Wymagany Node.js 22 lub nowszy.' }
  if (!$OutputFolder) {
    $version = & $command.Source -e 'console.log(require(process.argv[1]).nextVersion(process.argv[2]))' (Join-Path $PSScriptRoot 'build.cjs') $app
    if ($LASTEXITCODE -ne 0 -or $version -notmatch '^v\d+\.\d+$') { throw 'Nie mozna wyznaczyc kolejnej wersji.' }
    $OutputFolder = Join-Path $app ('Cloudflare-Pages\' + $version.Trim())
  }
  $raw = & $command.Source (Join-Path $PSScriptRoot 'build.cjs') $app $OutputFolder
  if ($LASTEXITCODE -ne 0) { throw 'Nie utworzono poprawnej paczki. Nie publikuj niekompletnego folderu.' }
  $result = $raw | ConvertFrom-Json
  $zip = Join-Path $result.out 'WARCRAFT-PAGES.zip'
  # Compress-Archive w Windows zapisuje nazwy z backslashami, co psuje upload WWW.
  Add-Type -AssemblyName System.IO.Compression
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  $siteRoot = [IO.Path]::GetFullPath($result.site).TrimEnd([char]92,[char]47)
  $archive = [IO.Compression.ZipFile]::Open($zip,[IO.Compression.ZipArchiveMode]::Create,[Text.Encoding]::UTF8)
  try {
    foreach ($file in [IO.Directory]::GetFiles($siteRoot,'*',[IO.SearchOption]::AllDirectories)) {
      $entryName = $file.Substring($siteRoot.Length + 1).Replace('\','/')
      [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive,$file,$entryName,[IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
  } finally { $archive.Dispose() }
  & $command.Source (Join-Path $PSScriptRoot 'zip-check.cjs') $zip --metadata (Join-Path $result.out 'wydanie.json')
  if ($LASTEXITCODE -ne 0) { throw 'ZIP nie przeszedl kontroli sciezek i zasobow. Nie publikuj go.' }
  # Zostaja tylko ZIP i male metadane; nie trzymamy drugiej, rozpakowanej kopii.
  if ([IO.Path]::GetFileName($result.site) -ne 'strona' -or [IO.Path]::GetDirectoryName($result.site) -ne $result.out) { throw 'Nieprawidlowy folder tymczasowy paczki.' }
  Remove-Item -LiteralPath $result.site -Recurse -Force
  Write-Host ('Gotowa paczka: ' + $zip)
  Write-Host ('Pliki: ' + $result.files + '; rozmiar plikow strony: ' + [math]::Round($result.totalBytes / 1MB,2) + ' MiB. Bez oryginalnego PDF-a.')
  Write-Host 'Wgraj ZIP przez New deployment w TYM SAMYM projekcie Cloudflare. Nie zmieniaj adresu strony.'
} catch { Write-Error $_; exit 1 }
