# Converts the project sources into web-optimised media in public/media.
# Sources: the project folders in Documents, plus assets-src/ (not versioned):
#   assets-src/captures      frames of the live demos, made with scripts/capture-demos.mjs
#   assets-src/vyro-renders  Blender renders from the vyro-website repository (renders/)
# Requires ffmpeg on PATH or the WinGet install below.
$ErrorActionPreference = 'Stop'
$ff = (Get-Command ffmpeg -ErrorAction SilentlyContinue).Source
if (-not $ff) { $ff = Get-ChildItem "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Recurse -Filter ffmpeg.exe | Select-Object -First 1 -ExpandProperty FullName }
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'public\media'
$src = Join-Path $root 'assets-src'
$cap = Join-Path $src 'captures'
$docs = "$env:USERPROFILE\Documents"

function Img($in, $dst, $w = 1920, $vf = '') {
  $d = Join-Path $out $dst; New-Item -ItemType Directory -Force (Split-Path $d) | Out-Null
  $chain = if ($vf) { "$vf,scale='min($w,iw)':-2" } else { "scale='min($w,iw)':-2" }
  & $ff -y -loglevel error -i $in -vf $chain -c:v libwebp -quality 80 $d
}
function Vid($in, $dst, $w = 1280, $crf = 27) {
  $d = Join-Path $out $dst; New-Item -ItemType Directory -Force (Split-Path $d) | Out-Null
  & $ff -y -loglevel error -i $in -an -vf "scale='min($w,iw)':-2,format=yuv420p" -c:v libx264 -preset slow -crf $crf -movflags +faststart $d
  & $ff -y -loglevel error -i $d -frames:v 1 -c:v libwebp -quality 78 ($d -replace '\.mp4$', '-poster.webp')
}

# 01 Ponente (residential tower prototype; images and video generated with Google Flow)
$po = "$docs\ponente"
Img "$po\img\fl-corona.webp" 'ponente/cover.webp' 2400
'fronte', 'facciata', 'basso', 'cantiere', 'base' | ForEach-Object { Img "$po\img\fl-$_.webp" "ponente/$_.webp" 1600 }
Vid "$po\flow-1080p.mp4" 'ponente/film.mp4' 1600 26
0..4 | ForEach-Object { Img "$cap\ponente-$_.png" "ponente/site-$_.webp" 1600 }

# 02 VYRO (energy drink concept; Blender renders)
Img "$src\vyro-renders\hero.png" 'vyro/cover.webp' 2400
Img "$src\vyro-renders\can_front.png" 'vyro/can-front.webp' 1200
Img "$src\vyro-renders\turntable_sheet.png" 'vyro/turntable.webp' 1800
'000', '090', '135', '225' | ForEach-Object { Img "$src\vyro-renders\turn_$_.png" "vyro/turn-$_.webp" 900 }
0..4 | ForEach-Object { Img "$cap\vyro-$_.png" "vyro/site-$_.webp" 1600 }

# 03 Vetta 4634 (ski goggles; Blender models rendered live with Three.js)
0..5 | ForEach-Object { Img "$cap\vetta-clean-$_.png" "vetta/frame-$_.webp" 1600 }
Img "$cap\vetta-clean-1.png" 'vetta/cover.webp' 2400
Img "$src\vetta-panorama.jpg" 'vetta/panorama.webp' 2400 'crop=iw/2:ih:iw/4:0'
0..4 | ForEach-Object { Img "$cap\vetta-$_.png" "vetta/site-$_.webp" 1600 }

# 04 NOVA (smart bottle concept; Blender)
$md = "$docs\MotionDesign\NOVA"
New-Item -ItemType Directory -Force "$out\nova" | Out-Null
'atmos', 'base', 'cap', 'display', 'exploded', 'meet', 'profile', 'ring' | ForEach-Object { Copy-Item "$md\web\assets\img\$_.webp" "$out\nova" -Force }
Vid "$md\web\assets\video\film-1080.mp4" 'nova/film.mp4' 1600
Img "$md\render\web_hero\NOVA_Hero_poster_last.jpg" 'nova/cover.webp' 2400
0..2 | ForEach-Object { Img "$cap\nova-$_.png" "nova/site-$_.webp" 1600 }

Get-ChildItem $out -Recurse -File | Measure-Object Length -Sum | ForEach-Object { '{0} files, {1:N1} MB' -f $_.Count, ($_.Sum / 1MB) }
