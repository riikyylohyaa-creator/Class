# Optimalkan foto dari foto/asli -> foto/ (maks 1600px, JPEG q82, EXIF orientasi diterapkan)
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]82)

foreach ($file in Get-ChildItem (Join-Path $root 'foto\asli') -File) {
  $im = [System.Drawing.Image]::FromFile($file.FullName)
  if ($im.PropertyIdList -contains 274) {
    $o = [int]$im.GetPropertyItem(274).Value[0]
    if ($o -eq 3) { $im.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
    elseif ($o -eq 6) { $im.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
    elseif ($o -eq 8) { $im.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
  }
  $iw = [double]$im.Width; $ih = [double]$im.Height
  $s = [Math]::Min(1.0, 1600.0 / [Math]::Max($iw, $ih))
  $w = [int][Math]::Round($iw * $s); $h = [int][Math]::Round($ih * $s)
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($im, 0, 0, $w, $h); $g.Dispose()
  $bmp.Save((Join-Path $root ("foto\" + $file.Name)), $codec, $ep)
  $bmp.Dispose(); $im.Dispose()
  "$($file.Name) -> ${w}x${h}"
}
