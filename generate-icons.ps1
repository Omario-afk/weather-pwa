# PowerShell script to generate PWA icons
# Requires System.Drawing assembly

Add-Type -AssemblyName System.Drawing

function Create-Icon {
    param(
        [int]$Size
    )
    
    $bitmap = New-Object System.Drawing.Bitmap($Size, $Size)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    
    # Create gradient background
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        [System.Drawing.Point]::new(0, 0),
        [System.Drawing.Point]::new($Size, $Size),
        [System.Drawing.Color]::FromArgb(74, 144, 226),
        [System.Drawing.Color]::FromArgb(53, 122, 189)
    )
    $graphics.FillRectangle($brush, 0, 0, $Size, $Size)
    
    # Draw cloud shape
    $cloudBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $cloudSize = [int]($Size * 0.15)
    $x1 = [int]($Size * 0.4)
    $y1 = [int]($Size * 0.45)
    $x2 = [int]($Size * 0.55)
    $y2 = [int]($Size * 0.45)
    $x3 = [int]($Size * 0.475)
    $y3 = [int]($Size * 0.5)
    
    $graphics.FillEllipse($cloudBrush, $x1 - $cloudSize, $y1 - $cloudSize, $cloudSize * 2, $cloudSize * 2)
    $graphics.FillEllipse($cloudBrush, $x2 - $cloudSize, $y2 - $cloudSize, $cloudSize * 2, $cloudSize * 2)
    $graphics.FillEllipse($cloudBrush, $x3 - $cloudSize, $y3 - $cloudSize, $cloudSize * 1.6, $cloudSize * 1.6)
    
    # Draw "W" text
    $font = New-Object System.Drawing.Font("Arial", [int]($Size * 0.3), [System.Drawing.FontStyle]::Bold)
    $textBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $format = New-Object System.Drawing.StringFormat
    $format.Alignment = [System.Drawing.StringAlignment]::Center
    $format.LineAlignment = [System.Drawing.StringAlignment]::Center
    
    $graphics.DrawString("W", $font, $textBrush, [int]($Size / 2), [int]($Size * 0.7), $format)
    
    # Save the image
    $outputPath = "public\icon-${Size}x${Size}.png"
    $bitmap.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    
    $graphics.Dispose()
    $bitmap.Dispose()
    
    Write-Host "Generated: $outputPath"
}

Write-Host "Generating PWA icons..."
Create-Icon -Size 192
Create-Icon -Size 512
Write-Host "Icons generated successfully!"

