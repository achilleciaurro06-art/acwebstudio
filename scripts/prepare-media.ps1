# Converts the source renders (Blender + concept assets) into web-optimised media in public/media.
# Re-run after replacing any source file. Requires ffmpeg on PATH or the WinGet install below.
$ErrorActionPreference = 'Stop'
$ff = (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source
if (-not $ff) { $ff = Get-ChildItem "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Recurse -Filter ffmpeg.exe | Select-Object -First 1 -ExpandProperty FullName }
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'public\media'
$dl = "$env:USERPROFILE\Downloads"
$md = "$env:USERPROFILE\Documents\MotionDesign"

function Img($src, $dst, $w = 1920) {
  $d = Join-Path $out $dst; New-Item -ItemType Directory -Force (Split-Path $d) | Out-Null
  & $ff -y -loglevel error -i $src -vf "scale='min($w,iw)':-2" -c:v libwebp -quality 80 $d
}
function Vid($src, $dst, $w = 1280, $extra = @()) {
  $d = Join-Path $out $dst; New-Item -ItemType Directory -Force (Split-Path $d) | Out-Null
  & $ff -y -loglevel error @extra -i $src -an -vf "scale='min($w,iw)':-2,format=yuv420p" -c:v libx264 -preset slow -crf 27 -movflags +faststart $d
  & $ff -y -loglevel error -i $d -frames:v 1 -vf "scale='min($w,iw)':-2" -c:v libwebp -quality 78 ($d -replace '\.mp4$', '-poster.webp')
}

# 01 Architecture (villa concept)
Img "$dl\Completed_luxury_residential_villa_e160c0aa.jpg" 'architecture/cover.webp' 2400
1..5 | ForEach-Object { Img "$dl\villa_fase_$_.jpg" "architecture/phase-$_.webp" 1600 }
$villa = (Get-ChildItem $dl -Filter 'Luxury_villa_construction_timelapse_*.mp4' | Select-Object -First 1).FullName
Vid $villa 'architecture/timelapse.mp4'
# 16:10 card cut for the homepage that leaves out the burned-in stage captions (top-left).
$card = Join-Path $out 'architecture\timelapse-card.mp4'
& $ff -y -loglevel error -i $villa -an -vf "crop=1000:625:280:95,format=yuv420p" -c:v libx264 -preset slow -crf 27 -movflags +faststart $card
& $ff -y -loglevel error -i $card -frames:v 1 -c:v libwebp -quality 78 ($card -replace '\.mp4$', '-poster.webp')

# 02 Next Generation (NOVA bottle, Blender)
'atmos','base','cap','display','exploded','meet','profile','ring' | ForEach-Object { Copy-Item "$md\NOVA\web\assets\img\$_.webp" (New-Item -ItemType Directory -Force "$out\next-generation").FullName -Force }
Vid "$md\NOVA\web\assets\video\film-1080.mp4" 'next-generation/film.mp4' 1600
Img "$md\NOVA\render\web_hero\NOVA_Hero_poster_last.jpg" 'next-generation/cover.webp' 2400

# 03 Industrial (ConstructionHero, Blender)
Img "$md\ConstructionHero\previews\01_crane_scene.png" 'industrial/cover.webp' 2400
Img "$md\ConstructionHero\previews\02_crane_loading.png" 'industrial/crane-loading.webp' 1600
Img "$md\ConstructionHero\previews\03_truck_side_view.png" 'industrial/truck-side.webp' 1600
Img "$md\ConstructionHero\previews\04_construction_journey.png" 'industrial/journey.webp' 1600
Img "$md\ConstructionHero\previews\05_construction_journey_end.png" 'industrial/journey-end.webp' 1600
Vid "$md\ConstructionHero\render\frames\hero_%04d.png" 'industrial/film.mp4' 1280 @('-framerate', '24')

Get-ChildItem $out -Recurse -File | Select-Object @{n='File';e={$_.FullName.Replace("$out\",'')}}, @{n='KB';e={[int]($_.Length/1KB)}} | Format-Table -AutoSize
